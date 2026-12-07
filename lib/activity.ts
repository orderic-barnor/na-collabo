import type { Comment, Issue, RecentComment, StateType } from "./linear";
import { isOpen } from "./status";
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
  /** Une seule ligne par tâche : si Orderic a aussi changé le statut, on le dit en complément, avec son heure. */
  also?: { text: string; at: string };
  /** Moment le plus récent de la ligne (message ou statut), pour l'ordre de la liste. */
  sortAt: string;
};

export type Activity = {
  lastMessage?: Message;
  isNew: boolean;
  /** La nouvelle la plus récente, résumée pour la carte (« Orderic l'a commencée »). */
  news?: { text: string; short: string; at: string };
  /** Moment de la dernière action d'Orderic (message ou statut), pour trier. */
  latestAt?: string;
  /** Le dernier mot est à Annette et attend une réponse (tâche ouverte, ou relancée après sa clôture). */
  waitingSince?: string;
  /** Tâche close qu'Annette a relancée : elle sort du repli « terminées ou annulées ». */
  relaunched?: boolean;
  /** Le statut a changé depuis la dernière visite : sa cellule bascule une fois (signature du tableau). */
  statusChanged?: boolean;
};

/**
 * Le dernier message est-il une question d'Annette restée sans réponse ?
 * Sur une tâche close, seulement s'il a été écrit après la clôture (c'est une relance).
 */
export function awaitingReply(
  issue: Pick<Issue, "state" | "completedAt" | "canceledAt">,
  last: Message | undefined
): { since: string; relaunched: boolean } | undefined {
  if (!last?.fromMe) return undefined;
  if (isOpen(issue.state.type)) return { since: last.createdAt, relaunched: false };
  const closedAt = issue.completedAt ?? issue.canceledAt;
  return closedAt && last.createdAt > closedAt ? { since: last.createdAt, relaunched: true } : undefined;
}

/** Guillemets français avec espaces insécables : jamais de « » » seul en début de ligne. */
export const quote = (s: string) => `«\u00a0${s}\u00a0»`;

/** Titre raccourci au mot, pour qu'une ligne de nouvelle garde son guillemet fermant. */
export function clip(title: string, max = 42) {
  if (title.length <= max) return title;
  const cut = title.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(" ") > 20 ? cut.lastIndexOf(" ") : max).replace(/[,;:.\s]+$/, "") + "…";
}

const STATUS_EVENT: Partial<
  Record<StateType, { field: keyof Issue; text: (t: string) => string; note: string; short: string }>
> = {
  backlog: { field: "triagedAt", text: (t) => `Orderic a prévu ${quote(t)}`, note: "Orderic l'a prévue", short: "prévue" },
  unstarted: { field: "triagedAt", text: (t) => `Orderic a prévu ${quote(t)}`, note: "Orderic l'a prévue", short: "prévue" },
  started: { field: "startedAt", text: (t) => `Orderic a commencé ${quote(t)}`, note: "Orderic l'a commencée", short: "commencée" },
  completed: { field: "completedAt", text: (t) => `Orderic a terminé ${quote(t)}`, note: "Orderic l'a terminée", short: "terminée" },
  canceled: { field: "canceledAt", text: (t) => `${quote(t)} a été annulée`, note: "Elle a été annulée", short: "annulée" },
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

type CookieJar = { get(name: string): { value: string } | undefined };

/** Repère de lecture d'une tâche sur cet appareil (ms) : sa dernière ouverture, ou le repère général. */
export function readUntil(issueId: string, cookies: CookieJar): number {
  const seen = parseSeen(cookies.get(SEEN_COOKIE)?.value);
  const baselineRaw = Number(cookies.get(BASELINE_COOKIE)?.value);
  const baseline = Number.isFinite(baselineRaw) && baselineRaw > 0 ? baselineRaw * 1000 : Date.now() - CATCH_UP_MS;
  return Math.max(seen.get(seenKey(issueId)) ?? 0, baseline);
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

  // Messages récents (30 jours) + les 3 derniers de chaque tâche (quel que soit leur âge), sans doublon.
  const byIssueComments = new Map<string, Map<string, Comment>>();
  const add = (issueId: string, c: Comment) => {
    const m = byIssueComments.get(issueId) ?? new Map<string, Comment>();
    m.set(c.id, c);
    byIssueComments.set(issueId, m);
  };
  for (const c of comments) add(c.issueId, c);
  for (const issue of issues) for (const c of issue.latestComments ?? []) add(issue.id, c);

  const byIssue = new Map<string, Activity>();
  const events: Event[] = [];

  for (const issue of issues) {
    const msgs = [...(byIssueComments.get(issue.id)?.values() ?? [])]
      .map(toMessage)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const lastMessage = msgs.at(-1);
    const lastFromOrderic = msgs.filter((m) => !m.fromMe).at(-1);
    // Lu, d'après Linear lui-même : ce qui précède le dernier message d'Annette, elle l'a forcément vu
    // (sur n'importe quel appareil). Le cookie complète pour les tâches ouvertes sans y répondre.
    const lastMine = msgs.filter((m) => m.fromMe).at(-1);
    const seenAt = Math.max(seen.get(seenKey(issue.id)) ?? 0, baseline, lastMine ? Date.parse(lastMine.createdAt) : 0);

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
        sortAt: lastFromOrderic.createdAt,
      });
    }
    if (status && statusAt && Date.parse(statusAt) > seenAt) {
      candidates.push({
        issueId: issue.id,
        title: issue.title,
        at: statusAt,
        kind: "status",
        text: status.text(clip(issue.title)),
        author: "Orderic",
        sortAt: statusAt,
      });
    }
    const latestAt = [lastFromOrderic?.createdAt, statusAt ?? undefined].filter(Boolean).sort().at(-1);
    const newest = [...candidates].sort((a, b) => b.at.localeCompare(a.at))[0];
    // Une ligne par tâche dans « Ce qui a bougé » : le message d'abord (il appelle une lecture),
    // le changement de statut en complément.
    const message = candidates.find((c) => c.kind === "message");
    const statusEvent = candidates.find((c) => c.kind === "status");
    // Chaque élément garde sa propre heure : le message à l'heure du message, le statut à la sienne.
    if (message)
      events.push(
        statusEvent
          ? { ...message, also: { text: status!.short, at: statusEvent.at }, sortAt: newest.at }
          : message
      );
    else if (statusEvent) events.push(statusEvent);
    const news = newest
      ? newest.kind === "message"
        ? { text: `${newest.author} t'a répondu`, short: "réponse", at: newest.at }
        : { text: status!.note, short: status!.short, at: newest.at }
      : undefined;
    const waiting = awaitingReply(issue, lastMessage);
    byIssue.set(issue.id, {
      lastMessage,
      isNew: candidates.length > 0,
      latestAt,
      news,
      waitingSince: waiting?.since,
      relaunched: waiting?.relaunched,
      statusChanged: Boolean(statusEvent),
    });
  }

  events.sort((a, b) => b.sortAt.localeCompare(a.sortAt));
  return { byIssue, events };
}
