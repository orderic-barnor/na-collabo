"use client";

import { useEffect } from "react";
import { clearDraft } from "./draft";

/**
 * Après un envoi réussi : efface le brouillon correspondant et retire le paramètre
 * de confirmation de l'URL (la notice ne réapparaît pas au rechargement ni dans un favori).
 */
export function FlashCleanup({ params, drafts = [] }: { params: string[]; drafts?: string[] }) {
  useEffect(() => {
    drafts.forEach(clearDraft);
    const url = new URL(window.location.href);
    params.forEach((p) => url.searchParams.delete(p));
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
