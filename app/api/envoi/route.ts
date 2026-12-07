import { revalidatePath } from "next/cache";
import { isAuthed } from "@/lib/auth";
import { addComment, commentExists, createIssue, getIssue, LinearError } from "@/lib/linear";
import { EMPTY_MESSAGE, isClientId, PROJECT_GONE, TASK_GONE, todayInParis, validateTask } from "@/lib/forms";

/**
 * Envoi rejoué depuis la file de l'appareil (service worker), quand le réseau revient.
 * Rejouer le même envoi ne crée jamais de doublon : l'identifiant choisi sur l'appareil devient
 * celui de Linear, et on regarde d'abord s'il y est déjà.
 *
 * Réponses : 200 { ok } envoyé (ou déjà là) · 401 reconnexion nécessaire · 422/409/410 { permanent, error }
 * refus définitif (l'appareil le garde et le montre) · 503 panne passagère (on réessaiera).
 */
export const dynamic = "force-dynamic";

type Body =
  | { kind: "task"; clientId: string; projectId: string; title: string; details?: string; dueDate?: string; day?: string }
  | { kind: "comment"; clientId: string; issueId: string; text: string };

const json = (status: number, body: object) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
const refused = (status: number, error: string) => json(status, { permanent: true, error });

export async function POST(req: Request) {
  if (!(await isAuthed())) return json(401, { error: "Reconnecte-toi pour envoyer." });
  const body = (await req.json().catch(() => null)) as Body | null;
  if (!body || !isClientId(body.clientId)) return refused(422, "Envoi illisible.");

  try {
    if (body.kind === "task") {
      const values = {
        projectId: String(body.projectId ?? ""),
        title: String(body.title ?? "").trim(),
        details: String(body.details ?? "").trim(),
        dueDate: String(body.dueDate ?? ""),
      };
      // L'échéance est jugée au jour où Annette a écrit la demande, pas au jour où le réseau revient.
      const day = /^\d{4}-\d{2}-\d{2}$/.test(body.day ?? "") && body.day! < todayInParis() ? body.day! : todayInParis();
      const errors = validateTask(values, day);
      const first = Object.values(errors)[0];
      if (first) return refused(422, first);
      if (await getIssue(body.clientId)) return json(200, { ok: true, id: body.clientId });
      try {
        const { id } = await createIssue({ ...values, dueDate: values.dueDate || null, id: body.clientId });
        revalidatePath("/");
        return json(200, { ok: true, id });
      } catch (e) {
        if (e instanceof LinearError && e.message === "Projet non autorisé") return refused(409, PROJECT_GONE);
        // La création a peut-être abouti malgré l'erreur (réponse perdue) : on vérifie avant de réessayer.
        if (await getIssue(body.clientId)) return json(200, { ok: true, id: body.clientId });
        throw e;
      }
    }

    if (body.kind === "comment") {
      const text = String(body.text ?? "").trim();
      if (!text) return refused(422, EMPTY_MESSAGE);
      if (await commentExists(body.clientId)) return json(200, { ok: true });
      try {
        await addComment(String(body.issueId ?? ""), text, body.clientId);
      } catch (e) {
        if (e instanceof LinearError && e.message === "Tâche introuvable") return refused(410, TASK_GONE);
        if (await commentExists(body.clientId)) return json(200, { ok: true });
        throw e;
      }
      revalidatePath(`/tache/${body.issueId}`);
      revalidatePath("/");
      return json(200, { ok: true });
    }

    return refused(422, "Envoi illisible.");
  } catch (e) {
    console.error("api/envoi", e);
    return json(503, { error: "Linear ne répond pas, on réessaiera." });
  }
}
