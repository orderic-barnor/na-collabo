import { cookies } from "next/headers";
import { requireAuth } from "@/lib/auth";
import { getIssues, getRecentComments, getSharedProjects } from "@/lib/linear";
import { computeActivity } from "@/lib/activity";
import { HomeView } from "./HomeView";

export const dynamic = "force-dynamic"; // toujours lu en direct depuis Linear

export default async function Home({ searchParams }: { searchParams: Promise<{ ok?: string }> }) {
  await requireAuth("/");
  const { ok } = await searchParams;
  const projects = await getSharedProjects();
  const ids = projects.map((p) => p.id);
  const [issues, comments] = await Promise.all([getIssues(ids), getRecentComments(ids)]);
  const { byIssue, events } = computeActivity(issues, comments, await cookies());

  return <HomeView projects={projects} issues={issues} activity={byIssue} events={events} ok={ok} asOf={new Date().toISOString()} />;
}
