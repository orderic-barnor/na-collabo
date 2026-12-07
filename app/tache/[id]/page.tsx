import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { readUntil } from "@/lib/activity";
import { isAuthed, requireAuth } from "@/lib/auth";
import { getIssue } from "@/lib/linear";
import { TaskView } from "./TaskView";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ envoye?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  // Jamais de titre de tâche dans la page de quelqu'un qui n'est pas connecté.
  const t = (await isAuthed()) ? await getIssue(id).catch(() => null) : null;
  return { title: t ? `${t.title} · na collabo` : "Tâche · na collabo" };
}

export default async function TaskPage({ params, searchParams }: Props) {
  const { id } = await params;
  await requireAuth(`/tache/${id}`);
  const { envoye } = await searchParams;
  const t = await getIssue(id);
  if (!t) notFound(); // inexistant OU hors des projets partagés : même réponse

  return <TaskView t={t} envoye={envoye} readUntil={readUntil(t.id, await cookies())} asOf={new Date().toISOString()} />;
}
