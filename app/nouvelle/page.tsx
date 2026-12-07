import type { Metadata } from "next";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { getSharedProjects } from "@/lib/linear";
import { todayInParis } from "@/lib/forms";
import { NewTaskForm } from "./NewTaskForm";
import { KeptMark, OfflineBanner } from "../ui/Offline";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Confier une tâche · na collabo" };

export default async function NewTask({ searchParams }: { searchParams: Promise<{ projet?: string }> }) {
  await requireAuth("/nouvelle");
  const { projet } = await searchParams;
  const projects = await getSharedProjects();
  const defaultProjectId = projects.some((p) => p.id === projet) ? projet : undefined;

  return (
    <>
      <p>
        <Link href="/" className="back">
          ← Nos tâches
        </Link>
      </p>
      <h1>Confier une tâche</h1>
      <p className="lead">Orderic la recevra tout de suite dans sa liste.</p>
      <OfflineBanner />
      <KeptMark />
      <div className="panel">
        <NewTaskForm
          projects={projects.map(({ id, name }) => ({ id, name }))}
          today={todayInParis()}
          defaultProjectId={defaultProjectId}
        />
      </div>
    </>
  );
}
