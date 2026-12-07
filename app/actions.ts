"use server";

/**
 * Server actions = des endpoints HTTP publics déguisés en fonctions.
 * N'importe qui peut les appeler s'il connaît leur ID → chaque action revérifie l'auth.
 *
 * Elles renvoient un FormState (useActionState) plutôt que de rediriger en cas d'erreur :
 * la saisie d'Annette n'est jamais perdue.
 */
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { closeSession, isValidCode, openSession, requireAuth, safeNext } from "@/lib/auth";
import { addComment, createIssue, LinearError } from "@/lib/linear";
import {
  LINEAR_DOWN,
  PROJECT_GONE,
  todayInParis,
  type CommentField,
  type FormState,
  type LoginField,
  type TaskField,
} from "@/lib/forms";

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "");

export async function loginAction(_prev: FormState<LoginField>, formData: FormData): Promise<FormState<LoginField>> {
  const code = str(formData, "code");
  if (!code.trim()) {
    return { fieldErrors: { code: "Entre le code d'accès qu'Orderic t'a donné." } };
  }
  if (!isValidCode(code)) {
    return {
      fieldErrors: { code: "Ce code ne marche pas. Vérifie les majuscules et les espaces, ou redemande-le à Orderic." },
      values: { code },
    };
  }
  await openSession();
  redirect(safeNext(formData.get("next")));
}

export async function logoutAction() {
  await closeSession();
  redirect("/login");
}

export async function createTaskAction(_prev: FormState<TaskField>, formData: FormData): Promise<FormState<TaskField>> {
  await requireAuth("/nouvelle");
  const values = {
    projectId: str(formData, "projectId"),
    title: str(formData, "title").trim(),
    details: str(formData, "details").trim(),
    dueDate: str(formData, "dueDate"),
  };

  const fieldErrors: FormState<TaskField>["fieldErrors"] = {};
  if (!values.projectId) fieldErrors.projectId = "Choisis le projet concerné.";
  if (!values.title) fieldErrors.title = "Écris en quelques mots ce qu'il faut faire.";
  else if (values.title.length > 200) fieldErrors.title = "Le titre est trop long : 200 caractères au maximum.";
  if (values.dueDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.dueDate)) fieldErrors.dueDate = "Cette date n'est pas valide.";
    else if (values.dueDate < todayInParis()) fieldErrors.dueDate = "Cette date est déjà passée. Choisis aujourd'hui ou plus tard.";
  }
  if (Object.keys(fieldErrors).length > 0) return { fieldErrors, values };

  let id: string;
  try {
    ({ id } = await createIssue({ ...values, dueDate: values.dueDate || null }));
  } catch (e) {
    console.error("createTaskAction", e);
    const msg = e instanceof LinearError && e.message === "Projet non autorisé"
      ? PROJECT_GONE
      : LINEAR_DOWN;
    return { error: msg, values };
  }
  revalidatePath("/");
  redirect(`/?ok=${encodeURIComponent(id)}`);
}

export async function commentAction(_prev: FormState<CommentField>, formData: FormData): Promise<FormState<CommentField>> {
  const issueId = str(formData, "issueId");
  await requireAuth(`/tache/${issueId}`);
  const text = str(formData, "text").trim();
  if (!text) return { fieldErrors: { text: "Écris ton message avant de l'envoyer." }, values: { text } };

  try {
    await addComment(issueId, text);
  } catch (e) {
    console.error("commentAction", e);
    const gone = e instanceof LinearError && e.notFound;
    return {
      error: gone ? "Cette tâche n'est plus partagée avec toi : ton message n'a pas pu partir. Copie-le et envoie-le à Orderic par SMS ou WhatsApp : il pourra la repartager." : LINEAR_DOWN,
      values: { text },
    };
  }
  revalidatePath(`/tache/${issueId}`);
  redirect(`/tache/${encodeURIComponent(issueId)}?envoye=1#dernier-message`);
}
