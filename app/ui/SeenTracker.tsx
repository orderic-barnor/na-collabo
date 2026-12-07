"use client";

import { useRouter } from "next/navigation";
import { startTransition, useEffect } from "react";
import { ensureBaseline, markAllSeen, markSeen } from "@/lib/seen";

/** Posé sur une page de tâche : la tâche est « vue », sa pastille « Nouveau » disparaît. */
export function MarkSeen({ issueId }: { issueId: string }) {
  useEffect(() => markSeen(issueId), [issueId]);
  return null;
}

/** Posé sur l'accueil : fixe le repère de première visite s'il n'existe pas encore. */
export function Baseline() {
  useEffect(() => ensureBaseline(), []);
  return null;
}

/** « Tout marquer comme vu » : vide « Ce qui a bougé » et les pastilles sans ouvrir chaque tâche. */
export function MarkAllSeenButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      className="link-button"
      onClick={() => {
        markAllSeen();
        startTransition(() => router.refresh());
      }}
    >
      Tout marquer comme vu
    </button>
  );
}

/**
 * Un onglet laissé ouvert sur l'ordinateur se remet à jour quand Annette y revient
 * (au plus une fois par minute, pour ne pas solliciter Linear à chaque changement d'onglet).
 */
export function RefreshOnReturn() {
  const router = useRouter();
  useEffect(() => {
    let last = Date.now();
    const onVisible = () => {
      if (document.visibilityState !== "visible" || Date.now() - last < 60_000) return;
      last = Date.now();
      startTransition(() => router.refresh());
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [router]);
  return null;
}
