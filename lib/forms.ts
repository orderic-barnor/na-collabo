/** État renvoyé par les server actions aux formulaires (via useActionState). */
export type FormState<F extends string = string> = {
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
