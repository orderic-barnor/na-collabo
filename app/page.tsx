import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { getIssues, getSharedProjects } from "@/lib/linear";
import { isOpen } from "@/lib/status";
import { TaskCard } from "./ui/TaskCard";
import { logoutAction } from "./actions";
import { FlashCleanup } from "./ui/FlashCleanup";
import { NEW_TASK_DRAFT } from "@/lib/forms";

export const dynamic = "force-dynamic"; // toujours lu en direct depuis Linear

export default async function Home({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  await requireAuth("/");
  const { ok } = await searchParams;
  const projects = await getSharedProjects();
  const issues = await getIssues(projects.map((p) => p.id));
  // La notice ne s'affiche que pour une tâche réellement présente dans la liste.
  const created = ok ? issues.find((i) => i.id === ok) : undefined;

  return (
    <>
      <div className="top">
        <h1>Nos tâches</h1>
        <Link className="btn" href="/nouvelle">
          + Confier une tâche
        </Link>
      </div>
      <p className="lead">Ce que tu confies à Orderic, et où ça en est.</p>
      {ok && <FlashCleanup params={["ok"]} drafts={created ? [NEW_TASK_DRAFT] : []} />}
      {created && (
        <div className="notice" role="status">
          <Link href={`/tache/${created.id}`}>« {created.title} »</Link> est bien arrivée. Orderic la voit dans sa liste.
        </div>
      )}

      {projects.length === 0 && (
        <p className="meta">Orderic n'a encore partagé aucun projet avec toi. Dès qu'il le fera, il apparaîtra ici.</p>
      )}

      {projects.map((p) => {
        const mine = issues.filter((i) => i.project?.id === p.id);
        // Les échéances les plus proches (et les retards) d'abord, puis les tâches sans date, plus récentes en tête.
        const open = mine
          .filter((i) => isOpen(i.state.type))
          .sort((a, b) =>
            a.dueDate && b.dueDate
              ? a.dueDate.localeCompare(b.dueDate)
              : a.dueDate
                ? -1
                : b.dueDate
                  ? 1
                  : b.createdAt.localeCompare(a.createdAt)
          );
        const closed = mine.filter((i) => !isOpen(i.state.type));
        return (
          <section key={p.id}>
            <div className="section-head">
              <h2>{p.name}</h2>
              {projects.length > 1 && (
                <Link className="add-here" href={`/nouvelle?projet=${encodeURIComponent(p.id)}`}>
                  + Confier ici
                </Link>
              )}
            </div>
            {open.length === 0 && <p className="meta">Rien en cours dans ce projet.</p>}
            {open.map((t) => (
              <TaskCard key={t.id} t={t} />
            ))}
            {closed.length > 0 && (
              <details>
                <summary>
                  {closed.length === 1 ? "1 tâche terminée ou annulée" : `${closed.length} tâches terminées ou annulées`}
                </summary>
                {closed.map((t) => (
                  <TaskCard key={t.id} t={t} />
                ))}
              </details>
            )}
          </section>
        );
      })}

      <form action={logoutAction} className="logout">
        <button type="submit" className="link-button">
          Se déconnecter
        </button>
      </form>
    </>
  );
}
