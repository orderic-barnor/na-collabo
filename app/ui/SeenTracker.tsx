"use client";

import { useRouter } from "next/navigation";
import { startTransition, useEffect, useRef, useState } from "react";
import { ensureBaseline, markAllSeen, markSeen, restoreBaseline } from "@/lib/seen";

/** Signal entre le bouton (dans « Ce qui a bougé », qui disparaît) et l'annonce (qui reste en place). */
const ALL_SEEN = "tout-vu";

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
        const previous = markAllSeen();
        window.dispatchEvent(new CustomEvent(ALL_SEEN, { detail: previous ?? null }));
        startTransition(() => router.refresh());
      }}
    >
      Tout marquer comme vu
    </button>
  );
}

/**
 * Après « Tout marquer comme vu » : une annonce qui reçoit le focus (le bouton vient de disparaître)
 * et 8 secondes pour se raviser, comme pour le brouillon.
 */
export function AllSeenNotice() {
  const router = useRouter();
  const [previous, setPrevious] = useState<{ value: string | undefined } | null>(null);
  const ref = useRef<HTMLParagraphElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onAllSeen = (e: Event) => {
      setPrevious({ value: (e as CustomEvent<string | null>).detail ?? undefined });
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setPrevious(null), 8000);
    };
    window.addEventListener(ALL_SEEN, onAllSeen);
    return () => {
      window.removeEventListener(ALL_SEEN, onAllSeen);
      clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (previous) ref.current?.focus();
  }, [previous]);

  if (!previous) return null;
  return (
    <p ref={ref} tabIndex={-1} className="draft-note all-seen" role="status">
      C'est noté, tout est marqué comme vu.{" "}
      <button
        type="button"
        className="link-button"
        onClick={() => {
          restoreBaseline(previous.value);
          setPrevious(null);
          clearTimeout(timer.current);
          startTransition(() => router.refresh());
        }}
      >
        Annuler
      </button>
    </p>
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
      if (document.visibilityState !== "visible" || !navigator.onLine || Date.now() - last < 60_000) return;
      last = Date.now();
      startTransition(() => router.refresh());
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [router]);
  return null;
}

/** À l'ouverture d'une tâche : amène la lecture au premier message nouveau (sauf lien vers une ancre précise). */
export function ScrollToNew({ id }: { id: string }) {
  useEffect(() => {
    if (window.location.hash) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
  }, [id]);
  return null;
}
