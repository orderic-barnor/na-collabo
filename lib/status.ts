import type { StateType } from "./linear";

/**
 * On traduit le *type* de statut Linear (stable) plutôt que son nom (personnalisable),
 * dans le vocabulaire de la boîte aux lettres : une demande est reçue, prévue, en cours…
 * Accord au féminin : c'est « la tâche » qui est reçue, prévue, terminée.
 */
export const STATUS: Record<StateType, { label: string; cls: string; explain: string }> = {
  triage: {
    label: "Reçue",
    cls: "received",
    explain: "Orderic l'a bien reçue et ne l'a pas encore planifiée.",
  },
  backlog: {
    label: "Prévue",
    cls: "planned",
    explain: "Orderic l'a prévue dans sa liste. Le travail n'a pas encore commencé.",
  },
  unstarted: {
    label: "Prévue",
    cls: "planned",
    explain: "Orderic l'a prévue dans sa liste. Le travail n'a pas encore commencé.",
  },
  started: { label: "En cours", cls: "doing", explain: "Orderic l'a commencée." },
  completed: { label: "Terminée", cls: "done", explain: "Orderic a terminé cette tâche." },
  canceled: { label: "Annulée", cls: "canceled", explain: "Cette tâche a été annulée." },
};

export function isOpen(t: StateType) {
  return t !== "completed" && t !== "canceled";
}

const TZ = "Europe/Paris";

/** « 1 décembre » → « 1er décembre » (règle typographique française). */
const premier = (s: string) => s.replace(/^1 /, "1er ");

/** AAAA-MM-JJ du jour (ou d'une date) à l'heure de Paris. */
function parisDay(d: Date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(d);
}

/** En retard = échéance passée sur une tâche encore ouverte. */
export function isLate(dueDate: string | null, state: StateType) {
  return Boolean(dueDate && isOpen(state) && dueDate < parisDay());
}

/** Échéance (« 2026-12-20 ») → « 20 décembre », avec l'année si ce n'est pas l'année en cours. */
export function formatDate(d: string | null) {
  if (!d) return null;
  // Une échéance Linear est une date sans heure : on la lit à midi UTC pour éviter tout décalage de jour.
  const date = new Date(`${d.slice(0, 10)}T12:00:00Z`);
  const sameYear = d.slice(0, 4) === parisDay().slice(0, 4);
  return premier(
    date.toLocaleDateString("fr-FR", {
      timeZone: TZ,
      day: "numeric",
      month: "long",
      ...(sameYear ? {} : { year: "numeric" }),
    })
  );
}

/** Horodatage d'un message → « aujourd'hui à 14 h 05 », « hier à 9 h 30 », « 4 décembre à 9 h 30 ». */
export function formatDateTime(iso: string) {
  const date = new Date(iso);
  const time = date
    .toLocaleTimeString("fr-FR", { timeZone: TZ, hour: "numeric", minute: "2-digit" })
    .replace(":", "\u00a0h\u00a0"); // « 14 h 05 » ne se coupe jamais en fin de ligne
  const day = parisDay(date);
  const today = parisDay();
  const yesterday = parisDay(new Date(Date.now() - 86_400_000));
  if (day === today) return `aujourd'hui\u00a0à\u00a0${time}`;
  if (day === yesterday) return `hier\u00a0à\u00a0${time}`;
  const sameYear = day.slice(0, 4) === today.slice(0, 4);
  const dayLabel = date.toLocaleDateString("fr-FR", {
    timeZone: TZ,
    day: "numeric",
    month: "long",
    ...(sameYear ? {} : { year: "numeric" }),
  });
  return `${premier(dayLabel)}\u00a0à\u00a0${time}`;
}

/** Échéance d'une carte ou d'une tâche : le souhait d'Annette, dit sans reproche quand il est passé. */
export function dueLabel(dueDate: string | null, state: StateType) {
  if (!dueDate) return null;
  const late = isLate(dueDate, state);
  return { late, text: late ? `Pour le ${formatDate(dueDate)}, c'est passé` : `Pour le ${formatDate(dueDate)}` };
}

/** Jour d'un horodatage → « aujourd'hui », « hier », « le 3 décembre ». */
export function formatDay(iso: string) {
  const date = new Date(iso);
  const day = parisDay(date);
  const today = parisDay();
  if (day === today) return "aujourd'hui";
  if (day === parisDay(new Date(Date.now() - 86_400_000))) return "hier";
  const sameYear = day.slice(0, 4) === today.slice(0, 4);
  return `le\u00a0${premier(
    date.toLocaleDateString("fr-FR", { timeZone: TZ, day: "numeric", month: "long", ...(sameYear ? {} : { year: "numeric" }) })
  )}`;
}

/** Depuis quand un message attend sa réponse : « depuis 5 heures », « depuis hier », « depuis 3 jours ». */
export function waitingFor(iso: string) {
  const hours = (Date.now() - Date.parse(iso)) / 3_600_000;
  if (hours < 1) return null;
  if (hours < 24) return `depuis ${Math.floor(hours)}\u00a0heure${hours >= 2 ? "s" : ""}`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "depuis hier" : `depuis ${days}\u00a0jours`;
}

/** Moment où la tâche est entrée dans son statut actuel (pour « depuis le 3 décembre »). */
export function statusSince(t: {
  state: { type: StateType };
  createdAt: string;
  triagedAt?: string | null;
  startedAt?: string | null;
  completedAt?: string | null;
  canceledAt?: string | null;
}) {
  switch (t.state.type) {
    case "started": return t.startedAt ?? null;
    case "completed": return t.completedAt ?? null;
    case "canceled": return t.canceledAt ?? null;
    case "backlog":
    case "unstarted": return t.triagedAt ?? null;
    default: return t.createdAt;
  }
}

/** Échéance courte pour la colonne « Pour le » : « 20 déc. », « 1er déc. », avec l'année si elle diffère. */
export function formatDateShort(d: string | null) {
  if (!d) return null;
  const date = new Date(`${d.slice(0, 10)}T12:00:00Z`);
  const sameYear = d.slice(0, 4) === parisDay().slice(0, 4);
  return premier(
    date.toLocaleDateString("fr-FR", { timeZone: TZ, day: "numeric", month: "short", ...(sameYear ? {} : { year: "2-digit" }) })
  );
}
