/** État renvoyé par les server actions aux formulaires (via useActionState). */
export type FormState<F extends string = string> = {
  /** Envoi gardé sur l'appareil (pas de réseau) : il partira tout seul. Vaut l'identifiant de l'envoi. */
  queued?: string;
  /** Message général (panne Linear, etc.). */
  error?: string;
  /** Erreurs par champ, affichées sous le champ concerné. */
  fieldErrors?: Partial<Record<F, string>>;
  /** Valeurs saisies, renvoyées pour ne jamais rien effacer en cas d'erreur. */
  values?: Partial<Record<F, string>>;
};

export type LoginField = "code";
export type TaskField = "projectId" | "title" | "details" | "dueDate";
export type CommentField = "text";

/** Date du jour au format AAAA-MM-JJ, à l'heure de Paris (le serveur Vercel tourne en UTC). */
export function todayInParis(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(new Date());
}

/** Message lisible par Annette, quelle que soit la panne technique derrière. */
export const LINEAR_DOWN =
  "La liste d'Orderic ne répond pas pour l'instant. Rien n'est perdu : réessaie dans un moment.";

/** Projet retiré du partage pendant la saisie : la liste des projets doit être relue. */
export const PROJECT_GONE = "Ce projet n'est plus partagé avec toi. Choisis-en un autre.";

/** Clés des brouillons gardés sur l'appareil (localStorage). */
export const NEW_TASK_DRAFT = "brouillon:nouvelle";
export const commentDraftKey = (issueId: string) => `brouillon:message:${issueId}`;

/** Identifiant d'envoi créé sur l'appareil (UUID v4), repris tel quel comme identifiant Linear. */
export const isClientId = (v: unknown): v is string =>
  typeof v === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(v);

export type TaskValues = { projectId: string; title: string; details: string; dueDate: string };

/**
 * Mêmes règles sur le serveur et sur l'appareil (envoi hors ligne).
 * `today` : le jour où Annette a écrit la demande (une tâche gardée hors ligne ne devient pas « en retard » en attendant le réseau).
 */
export function validateTask(values: TaskValues, today: string): Partial<Record<TaskField, string>> {
  const fieldErrors: Partial<Record<TaskField, string>> = {};
  if (!values.projectId) fieldErrors.projectId = "Choisis le projet concerné.";
  if (!values.title) fieldErrors.title = "Écris en quelques mots ce qu'il faut faire.";
  else if (values.title.length > 200) fieldErrors.title = "Le titre est trop long : 200 caractères au maximum.";
  if (values.dueDate) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.dueDate)) fieldErrors.dueDate = "Cette date n'est pas valide.";
    else if (values.dueDate < today) fieldErrors.dueDate = "Cette date est déjà passée. Choisis aujourd'hui ou plus tard.";
  }
  return fieldErrors;
}

export const EMPTY_MESSAGE = "Écris ton message avant de l'envoyer.";
export const TASK_GONE =
  "Cette tâche n'est plus partagée avec toi : ton message n'a pas pu partir. Copie-le et envoie-le à Orderic par SMS ou WhatsApp : il pourra la repartager.";
