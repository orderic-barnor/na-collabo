import Link from "next/link";
import type { Issue, Project } from "@/lib/linear";
import { quote, type Activity, type Event } from "@/lib/activity";
import { isOpen } from "@/lib/status";
import { NEW_TASK_DRAFT } from "@/lib/forms";
import { TaskCard } from "./ui/TaskCard";
import { WHATS_NEW_MAX, WhatsNew } from "./ui/WhatsNew";
import { FlashCleanup } from "./ui/FlashCleanup";
import { AllSeenNotice, Baseline, RefreshOnReturn } from "./ui/SeenTracker";
import { LogoutButton } from "./ui/LogoutButton";
import { StatusHelp } from "./ui/StatusHelp";
import { KeepForOffline, KeptMark, OfflineBanner, Outbox } from "./ui/Offline";

const LONG_WAIT_MS = 2 * 86_400_000;

/**
 * Ordre dans un projet : la tâche qu'Annette vient de confier, puis ce qui a bougé, puis ce qui attend
 * sa réponse depuis plus de 2 jours, puis les échéances proches, puis le reste.
 */
function byPriority(activity: Map<string, Activity>, justSent?: string) {
  const rank = (i: Issue) => {
    const a = activity.get(i.id);
    if (i.id === justSent) return 3;
    if (a?.isNew) return 2;
    if (
      a?.waitingSince &&
      Date.now() - Date.parse(a.waitingSince) > LONG_WAIT_MS
    )
      return 1;
    return 0;
  };
  return (a: Issue, b: Issue) => {
    const ra = rank(a);
    const rb = rank(b);
    if (ra !== rb) return rb - ra;
    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
    if (a.dueDate) return -1;
    if (b.dueDate) return 1;
    return b.createdAt.localeCompare(a.createdAt);
  };
}

/** Affichage de l'accueil, sans chargement de données (réutilisable avec des données d'exemple). */
export function HomeView({
  projects,
  issues,
  activity,
  events,
  ok,
  asOf,
}: {
  projects: Project[];
  issues: Issue[];
  activity: Map<string, Activity>;
  events: Event[];
  ok?: string;
  /** Moment où la liste a été lue dans Linear (dit sans réseau, quand c'est la version gardée qui s'affiche). */
  asOf?: string;
}) {
  // La notice ne s'affiche que pour une tâche réellement présente dans la liste.
  const created = ok ? issues.find((i) => i.id === ok) : undefined;
  // Les tâches déjà racontées dans « Ce qui a bougé » : leur carte ne répète pas la phrase.
  const summarized = new Set(
    events.slice(0, WHATS_NEW_MAX).map((e) => e.issueId),
  );
  // Les projets où il se passe quelque chose d'abord ; un projet sans tâche en cours passe en dernier.
  const liveness = (p: Project) => {
    const mine = issues.filter((i) => i.project?.id === p.id);
    const active = mine.filter(
      (i) => isOpen(i.state.type) || activity.get(i.id)?.relaunched,
    );
    return active.length === 0
      ? -1
      : mine.filter((i) => activity.get(i.id)?.isNew || i.id === ok).length *
          1000 +
          active.length;
  };
  const sortedProjects = [...projects].sort(
    (a, b) => liveness(b) - liveness(a),
  );
  // « Et n autres tâches… » : sont-elles toutes rangées dans le repli des tâches closes ?
  const restInCollapsed = events.slice(WHATS_NEW_MAX).every((e) => {
    const i = issues.find((x) => x.id === e.issueId);
    return i && !isOpen(i.state.type) && !activity.get(i.id)?.relaunched;
  });
  const card = (t: Issue) => (
    <TaskCard
      key={t.id}
      t={t}
      activity={activity.get(t.id)}
      inSummary={summarized.has(t.id)}
      justSent={t.id === ok}
    />
  );

  return (
    <>
      <Baseline />
      <RefreshOnReturn />
      <KeptMark />
      {/* Sans réseau, Annette peut encore confier une tâche et ouvrir ses tâches en cours. */}
      <KeepForOffline
        urls={["/nouvelle", ...issues.filter((i) => isOpen(i.state.type)).map((i) => `/tache/${i.id}`)]}
      />
      <div className="top">
        <h1>Nos tâches</h1>
        {/* Sur téléphone, ce bouton descend dans une barre en bas, à portée du pouce (voir .thumb-bar). */}
        <div className="thumb-bar">
          <Link className="btn" href="/nouvelle">
            + Confier une tâche
          </Link>
        </div>
      </div>
      <p className="lead">Ce qu'on fait ensemble, et où ça en est.</p>
      {/* `ok` n'arrive qu'après une création réussie : le brouillon peut partir dans tous les cas. */}
      {ok && <FlashCleanup params={["ok"]} drafts={[NEW_TASK_DRAFT]} />}
      {ok && (
        <div className="notice" role="status">
          {created ? (
            <>
              <Link href={`/tache/${created.id}`}>{quote(created.title)}</Link>{" "}
              est bien arrivée. Orderic la voit dans sa liste.
            </>
          ) : (
            "Ta demande est bien partie. Elle apparaîtra dans la liste d'ici quelques instants."
          )}
        </div>
      )}

      <OfflineBanner asOf={asOf} />
      <Outbox />
      <AllSeenNotice />
      <WhatsNew events={events} restInCollapsed={restInCollapsed} />

      {projects.length === 0 && (
        <p className="meta">
          Orderic n'a encore partagé aucun projet avec toi. Dès qu'il le fera,
          il apparaîtra ici.
        </p>
      )}

      {sortedProjects.map((p) => {
        const mine = issues.filter((i) => i.project?.id === p.id);
        // Une tâche close qu'Annette a relancée redevient active : elle sort du repli.
        const active = (i: Issue) =>
          isOpen(i.state.type) || activity.get(i.id)?.relaunched;
        const open = mine.filter(active).sort(byPriority(activity, ok));
        const closed = mine.filter((i) => !active(i));
        const closedNew = closed.filter(
          (i) => activity.get(i.id)?.isNew,
        ).length;
        return (
          <section
            key={p.id}
            className="panel board"
            aria-labelledby={`projet-${p.id}`}
          >
            <div className="section-head">
              <h2 id={`projet-${p.id}`}>{p.name}</h2>
              {projects.length > 1 && open.length > 0 && (
                <Link
                  className="add-here"
                  href={`/nouvelle?projet=${encodeURIComponent(p.id)}`}
                >
                  + Confier ici
                </Link>
              )}
            </div>
            {open.length === 0 && (
              <p className="empty-project">
                <span className="meta">Rien en cours ici pour l'instant.</span>{" "}
                <Link
                  className="add-here"
                  href={`/nouvelle?projet=${encodeURIComponent(p.id)}`}
                >
                  Confier une tâche dans ce projet
                </Link>
              </p>
            )}
            {open.length > 0 && (
              // En-têtes visuels seulement : le lecteur d'écran entend déjà statut et échéance après chaque titre.
              <div className="board-cols" aria-hidden="true">
                <span>Tâche</span>
                <span>Pour le</span>
                <span>Statut</span>
              </div>
            )}
            {open.map(card)}
            {closed.length > 0 && (
              <details open={closedNew > 0}>
                <summary>
                  {closed.length === 1
                    ? "1 tâche terminée ou annulée"
                    : `${closed.length} tâches terminées ou annulées`}
                  {closedNew > 0 && (
                    <span className="badge new">
                      {closedNew === 1
                        ? "1 nouveauté"
                        : `${closedNew} nouveautés`}
                    </span>
                  )}
                </summary>
                {closed.map(card)}
              </details>
            )}
          </section>
        );
      })}

      {issues.length > 0 && <StatusHelp />}

      <LogoutButton />
    </>
  );
}
