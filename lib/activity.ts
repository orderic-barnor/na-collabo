import type { Issue, RecentComment, StateType } from "./linear";
import { toMessage, type Message } from "./messages";
import { BASELINE_COOKIE, CATCH_UP_MS, SEEN_COOKIE, parseSeen, seenKey } from "./seen";

/**
 * « La boîte aux lettres reçoit » : pour chaque tâche, qui a écrit en dernier, ce qu'Orderic
 * a fait depuis qu'Annette l'a vue, et la liste « Ce qui a bougé » en tête de l'accueil.
 */

export type Event = {
  issueId: string;
  title: string;
  at: string;
  kind: "message" | "status";
  /** Pour un message : un extrait en texte simple. Pour un statut : la phrase complète. */
  text: string;
  author: string;
  /** Une seule ligne par tâche : si Orderic a aussi changé le statut, on le dit en complément. */
  also?: string;
};

export type Activity = {
  lastMessage?: Message;
  isNew: boolean;
  /** La nouvelle la plus récente, résumée pour la carte (« Orderic l'a commencée »). */
  news?: { text: string; at: string };
  /** Moment de la dernière action d'Orderic (message ou statut), pour trier. */
  latestAt?: string;
};

/** Guillemets français avec espaces insécables : jamais de « » » seul en début de ligne. */
export const quote = (s: string) => `«\u00a0${s}\u00a0»`;

const STATUS_EVENT: Partial<
  Record<StateType, { field: keyof Issue; text: (t: string) => string; note: string }>
> = {
  backlog: { field: "triagedAt", text: (t) => `Orderic a prévu ${quote(t)}`, note: "Orderic l'a prévue" },
  unstarted: { field: "triagedAt", text: (t) => `Orderic a prévu ${quote(t)}`, note: "Orderic l'a prévue" },
  started: { field: "startedAt", text: (t) => `Orderic a commencé ${quote(t)}`, note: "Orderic l'a commencée" },
  completed: { field: "completedAt", text: (t) => `Orderic a terminé ${quote(t)}`, note: "Orderic l'a terminée" },
  canceled: { field: "canceledAt", text: (t) => `${quote(t)} a été annulée`, note: "Elle a été annulée" },
};

/** Extrait lisible d'un message markdown, pour une ligne d'aperçu. */
function excerpt(markdown: string, max = 60) {
  const plain = markdown
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1") // liens et images → leur texte
    .replace(/[*_`~>#]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return plain.length > max ? plain.slice(0, max - 1).trimEnd() + "…" : plain;
}

export function computeActivity(
  issues: Issue[],
  comments: RecentComment[],
  cookies: { get(name: string): { value: string } | undefined }
): { byIssue: Map<string, Activity>; events: Event[] } {
  const seen = parseSeen(cookies.get(SEEN_COOKIE)?.value);
  const baselineRaw = Number(cookies.get(BASELINE_COOKIE)?.value);
  // Appareil neuf (pas encore de repère) : on rattrape la dernière semaine, comme le fera le cookie.
  const baseline = Number.isFinite(baselineRaw) && baselineRaw > 0 ? baselineRaw * 1000 : Date.now() - CATCH_UP_MS;

  const byIssueComments = new Map<string, RecentComment[]>();
  for (const c of comments) {
    const list = byIssueComments.get(c.issueId) ?? [];
    list.push(c);
    byIssueComments.set(c.issueId, list);
  }

  const byIssue = new Map<string, Activity>();
  const events: Event[] = [];

  for (const issue of issues) {
    const seenAt = Math.max(seen.get(seenKey(issue.id)) ?? 0, baseline);
    const msgs = (byIssueComments.get(issue.id) ?? [])
      .map(toMessage)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const lastMessage = msgs.at(-1);
    const lastFromOrderic = msgs.filter((m) => !m.fromMe).at(-1);

    const status = STATUS_EVENT[issue.state.type];
    const statusAt = status ? (issue[status.field] as string | null | undefined) : undefined;

    const candidates: Event[] = [];
    if (lastFromOrderic && Date.parse(lastFromOrderic.createdAt) > seenAt) {
      candidates.push({
        issueId: issue.id,
        title: issue.title,
        at: lastFromOrderic.createdAt,
        kind: "message",
        text: excerpt(lastFromOrderic.text),
        author: lastFromOrderic.author,
      });
    }
    if (status && statusAt && Date.parse(statusAt) > seenAt) {
      candidates.push({
        issueId: issue.id,
        title: issue.title,
        at: statusAt,
        kind: "status",
        text: status.text(issue.title),
        author: "Orderic",
      });
    }
    const latestAt = [lastFromOrderic?.createdAt, statusAt ?? undefined].filter(Boolean).sort().at(-1);
    const newest = [...candidates].sort((a, b) => b.at.localeCompare(a.at))[0];
    // Une ligne par tâche dans « Ce qui a bougé » : le message d'abord (il appelle une lecture),
    // le changement de statut en complément.
    const message = candidates.find((c) => c.kind === "message");
    const statusEvent = candidates.find((c) => c.kind === "status");
    if (message) events.push(statusEvent ? { ...message, at: newest.at, also: status!.note } : message);
    else if (statusEvent) events.push(statusEvent);
    const news = newest
      ? { text: newest.kind === "message" ? `${newest.author} t'a répondu` : status!.note, at: newest.at }
      : undefined;
    byIssue.set(issue.id, { lastMessage, isNew: candidates.length > 0, latestAt, news });
  }

  events.sort((a, b) => b.at.localeCompare(a.at));
  return { byIssue, events };
}
