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

/** Ordre dans un projet : ce qui a bougé d'abord, puis les échéances proches, puis le reste. */
function byPriority(activity: Map<string, Activity>) {
  return (a: Issue, b: Issue) => {
    const na = activity.get(a.id)?.isNew ? 1 : 0;
    const nb = activity.get(b.id)?.isNew ? 1 : 0;
    if (na !== nb) return nb - na;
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
}: {
  projects: Project[];
  issues: Issue[];
  activity: Map<string, Activity>;
  events: Event[];
  ok?: string;
}) {
  // La notice ne s'affiche que pour une tâche réellement présente dans la liste.
  const created = ok ? issues.find((i) => i.id === ok) : undefined;
  // Les tâches déjà racontées dans « Ce qui a bougé » : leur carte ne répète pas la phrase.
  const summarized = new Set(events.slice(0, WHATS_NEW_MAX).map((e) => e.issueId));
  const card = (t: Issue) => (
    <TaskCard key={t.id} t={t} activity={activity.get(t.id)} inSummary={summarized.has(t.id)} justSent={t.id === ok} />
  );

  return (
    <>
      <Baseline />
      <RefreshOnReturn />
      <div className="top">
        <h1>Nos tâches</h1>
        {/* Sur téléphone, ce bouton descend dans une barre en bas, à portée du pouce (voir .thumb-bar). */}
        <div className="thumb-bar">
          <Link className="btn" href="/nouvelle">
            + Confier une tâche
          </Link>
        </div>
      </div>
      <p className="lead">Ce que tu confies à Orderic, et où ça en est.</p>
      {issues.length > 0 && <StatusHelp />}
      {/* `ok` n'arrive qu'après une création réussie : le brouillon peut partir dans tous les cas. */}
      {ok && <FlashCleanup params={["ok"]} drafts={[NEW_TASK_DRAFT]} />}
      {ok && (
        <div className="notice" role="status">
          {created ? (
            <>
              <Link href={`/tache/${created.id}`}>{quote(created.title)}</Link> est bien arrivée. Orderic la voit dans sa liste.
            </>
          ) : (
            "Ta demande est bien partie. Elle apparaîtra dans la liste d'ici quelques instants."
          )}
        </div>
      )}

      <AllSeenNotice />
      <WhatsNew events={events} />

      {projects.length === 0 && (
        <p className="meta">Orderic n'a encore partagé aucun projet avec toi. Dès qu'il le fera, il apparaîtra ici.</p>
      )}

      {projects.map((p) => {
        const mine = issues.filter((i) => i.project?.id === p.id);
        // Une tâche close qu'Annette a relancée redevient active : elle sort du repli.
        const active = (i: Issue) => isOpen(i.state.type) || activity.get(i.id)?.relaunched;
        const open = mine.filter(active).sort(byPriority(activity));
        const closed = mine.filter((i) => !active(i));
        const closedNew = closed.filter((i) => activity.get(i.id)?.isNew).length;
        return (
          <section key={p.id}>
            <div className="section-head">
              <h2>{p.name}</h2>
              {projects.length > 1 && open.length > 0 && (
                <Link className="add-here" href={`/nouvelle?projet=${encodeURIComponent(p.id)}`}>
                  + Confier ici
                </Link>
              )}
            </div>
            {open.length === 0 && (
              <p className="empty-project">
                <span className="meta">Rien en cours ici pour l'instant.</span>{" "}
                <Link className="add-here" href={`/nouvelle?projet=${encodeURIComponent(p.id)}`}>
                  Confier une tâche dans ce projet
                </Link>
              </p>
            )}
            {open.map(card)}
            {closed.length > 0 && (
              <details>
                <summary>
                  {closed.length === 1 ? "1 tâche terminée ou annulée" : `${closed.length} tâches terminées ou annulées`}
                  {closedNew > 0 && <span className="badge new">{closedNew === 1 ? "1 nouveauté" : `${closedNew} nouveautés`}</span>}
                </summary>
                {closed.map(card)}
              </details>
            )}
          </section>
        );
      })}

      <LogoutButton />
    </>
  );
}
