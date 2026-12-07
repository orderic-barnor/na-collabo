"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";

type Fields = Record<string, string>;
type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | RadioNodeList;

const control = (form: HTMLFormElement | null | undefined, name: string) =>
  form?.elements.namedItem(name) as Control | null | undefined;

/**
 * Brouillon local : ce qu'Annette tape est gardé sur son appareil.
 * Interruption, retour arrière, « Finir plus tard », session expirée : en revenant, tout est là,
 * et un bandeau le dit (« On a gardé ton brouillon · Effacer »). « Effacer » se rattrape
 * pendant quelques secondes. Le brouillon est oublié une fois l'envoi réussi (voir FlashCleanup).
 */
export function useDraft(formRef: RefObject<HTMLFormElement | null>, key: string, fields: string[]) {
  const [restored, setRestored] = useState(false);
  /** Ce que contenait le brouillon retrouvé (pour signaler, par exemple, un autre projet). */
  const [saved, setSaved] = useState<Fields>({});
  /** Copie gardée juste après « Effacer », le temps de pouvoir annuler. */
  const [erased, setErased] = useState<Fields | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const read = (): Fields => {
    const form = formRef.current;
    const data: Fields = {};
    for (const name of fields) {
      const v = control(form, name)?.value;
      if (v?.trim()) data[name] = v;
    }
    return data;
  };
  const persist = (data: Fields) => {
    try {
      if (Object.keys(data).length) localStorage.setItem(key, JSON.stringify(data));
      else localStorage.removeItem(key);
    } catch {}
  };

  // Restauration au montage (uniquement dans les champs encore vides).
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    let data: Fields = {};
    try {
      data = JSON.parse(localStorage.getItem(key) ?? "{}");
    } catch {}
    let any = false;
    for (const name of fields) {
      const el = control(form, name);
      if (el && !el.value && data[name]) {
        el.value = data[name];
        any = true;
      }
    }
    setSaved(data);
    setRestored(any);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // Sauvegarde à chaque frappe.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const save = () => persist(read());
    form.addEventListener("input", save);
    form.addEventListener("change", save);
    return () => {
      form.removeEventListener("input", save);
      form.removeEventListener("change", save);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => () => clearTimeout(timer.current), []);

  /** Vide les champs saisis (pas le projet choisi) et oublie le brouillon, avec 8 secondes pour se raviser. */
  const discard = () => {
    const form = formRef.current;
    const copy = read();
    for (const name of fields) {
      const el = control(form, name);
      if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
        if (el.type !== "hidden" && el.type !== "radio") el.value = "";
      }
    }
    clearDraft(key);
    setRestored(false);
    setErased(copy);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setErased(null), 8000);
    (form?.querySelector("textarea, input:not([type=hidden]):not([type=radio])") as HTMLElement | null)?.focus();
  };

  /** « Annuler » : le brouillon effacé revient tel quel. */
  const undo = () => {
    const form = formRef.current;
    if (!erased) return;
    for (const [name, value] of Object.entries(erased)) {
      const el = control(form, name);
      if (el) el.value = value;
    }
    persist(erased);
    setErased(null);
    setRestored(true);
    clearTimeout(timer.current);
  };

  return { restored, saved, discard, erased: erased !== null, undo };
}

export function clearDraft(key: string) {
  try {
    localStorage.removeItem(key);
  } catch {}
}

/** Bandeau discret : brouillon retrouvé (avec « Effacer »), ou brouillon effacé (avec « Annuler »). */
export function DraftNote({
  draft,
  children,
}: {
  draft: { restored: boolean; erased: boolean; discard: () => void; undo: () => void };
  children?: ReactNode;
}) {
  if (draft.erased) {
    return (
      <p className="draft-note" role="status">
        Brouillon effacé.{" "}
        <button type="button" className="link-button" onClick={draft.undo}>
          Annuler
        </button>
      </p>
    );
  }
  if (!draft.restored) return null;
  return (
    <p className="draft-note" role="status">
      On a gardé ton brouillon.{children ? <> {children}</> : null}{" "}
      <button type="button" className="link-button" onClick={draft.discard}>
        Effacer
      </button>
    </p>
  );
}

/** Après un envoi refusé : le curseur va sur le premier champ à corriger (et le lecteur d'écran lit l'erreur). */
export function useFocusFirstError(formRef: RefObject<HTMLFormElement | null>, state: unknown) {
  useEffect(() => {
    if (!state) return;
    (formRef.current?.querySelector('[aria-invalid="true"]') as HTMLElement | null)?.focus();
  }, [formRef, state]);
}

/** ⌘ + Entrée (Mac) ou Ctrl + Entrée : envoyer sans quitter le clavier. */
export function useSubmitShortcut(formRef: RefObject<HTMLFormElement | null>) {
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && !e.isComposing) {
        e.preventDefault();
        form.requestSubmit();
      }
    };
    form.addEventListener("keydown", onKey);
    return () => form.removeEventListener("keydown", onKey);
  }, [formRef]);
}

/**
 * Rappel du raccourci, dans la notation de l'appareil (⌘ sur Mac, Ctrl ailleurs), montré seulement
 * avec un clavier et une souris (voir .kbd-hint). Rien au premier rendu : le serveur ne connaît pas l'appareil.
 */
export function ShortcutHint() {
  const [key, setKey] = useState<string | null>(null);
  useEffect(() => setKey(/Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent) ? "⌘" : "Ctrl"), []);
  if (!key) return null;
  return <span className="kbd-hint meta">ou {`${key}\u00a0+\u00a0Entrée`}</span>;
}
