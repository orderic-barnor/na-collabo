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
  started: { label: "En cours", cls: "doing", explain: "Orderic y travaille en ce moment." },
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
    .replace(":", " h ");
  const day = parisDay(date);
  const today = parisDay();
  const yesterday = parisDay(new Date(Date.now() - 86_400_000));
  if (day === today) return `aujourd'hui à ${time}`;
  if (day === yesterday) return `hier à ${time}`;
  const sameYear = day.slice(0, 4) === today.slice(0, 4);
  const dayLabel = date.toLocaleDateString("fr-FR", {
    timeZone: TZ,
    day: "numeric",
    month: "long",
    ...(sameYear ? {} : { year: "numeric" }),
  });
  return `${premier(dayLabel)} à ${time}`;
}
