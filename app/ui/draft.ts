"use client";

import { useEffect, type RefObject } from "react";

/**
 * Brouillon local : ce qu'Annette tape est gardé sur son appareil.
 * Interruption, retour arrière, session expirée : en revenant, tout est là.
 * Le brouillon est effacé une fois l'envoi réussi (voir FlashCleanup).
 */
export function useDraft(formRef: RefObject<HTMLFormElement | null>, key: string, fields: string[], enabled = true) {
  // Restauration au montage (uniquement dans les champs encore vides).
  useEffect(() => {
    const form = formRef.current;
    if (!form || !enabled) return;
    let saved: Record<string, string> = {};
    try {
      saved = JSON.parse(localStorage.getItem(key) ?? "{}");
    } catch {}
    for (const name of fields) {
      const el = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
      if (el && !el.value && saved[name]) el.value = saved[name];
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Sauvegarde à chaque frappe.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const save = () => {
      const data: Record<string, string> = {};
      for (const name of fields) {
        const el = form.elements.namedItem(name) as HTMLInputElement | null;
        if (el?.value) data[name] = el.value;
      }
      try {
        if (Object.keys(data).length) localStorage.setItem(key, JSON.stringify(data));
        else localStorage.removeItem(key);
      } catch {}
    };
    form.addEventListener("input", save);
    form.addEventListener("change", save);
    return () => {
      form.removeEventListener("input", save);
      form.removeEventListener("change", save);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
}

export function clearDraft(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {}
}
