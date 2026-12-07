"use client";

import { useFormStatus } from "react-dom";

/**
 * Bouton d'envoi qui se bloque pendant l'envoi : un double toucher ne crée pas deux tâches,
 * et Annette voit que quelque chose se passe.
 */
export function SubmitButton({
  children,
  pendingLabel,
  className = "btn",
}: {
  children: React.ReactNode;
  pendingLabel: string;
  className?: string;
}) {
  const { pending } = useFormStatus();
  return (
    <button className={className} type="submit" disabled={pending} aria-disabled={pending}>
      {pending ? pendingLabel : children}
    </button>
  );
}
