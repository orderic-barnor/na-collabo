"use client";

import { useActionState, useRef } from "react";
import { commentAction } from "../../actions";
import { EMPTY_MESSAGE, commentDraftKey, todayInParis, type CommentField, type FormState } from "@/lib/forms";
import { addToOutbox, isNetworkError, newClientId } from "@/lib/outbox";
import { SubmitButton } from "../../ui/SubmitButton";
import { FieldError } from "../../ui/FieldError";
import { DraftNote, ShortcutHint, clearDraft, useDraft, useFocusFirstError, useSubmitShortcut } from "../../ui/draft";

export function CommentForm({ issueId, issueTitle, closedAs }: { issueId: string; issueTitle: string; closedAs?: string }) {
  const [state, action] = useActionState(async (prev: FormState<CommentField>, fd: FormData): Promise<FormState<CommentField>> => {
    const clientId = newClientId();
    fd.set("clientId", clientId);
    // Sans réseau : le message est gardé sur l'appareil et s'affiche « en attente » dans le fil.
    const keep = async (): Promise<FormState<CommentField>> => {
      const text = String(fd.get("text") ?? "").trim();
      if (!text) return { fieldErrors: { text: EMPTY_MESSAGE }, values: { text } };
      await addToOutbox({ kind: "comment", clientId, createdAt: new Date().toISOString(), day: todayInParis(), state: "pending", issueId, issueTitle, text });
      clearDraft(commentDraftKey(issueId));
      return { queued: clientId };
    };
    if (!navigator.onLine) return keep();
    try {
      return await commentAction(prev, fd);
    } catch (err) {
      if (isNetworkError(err) || !navigator.onLine) return keep();
      throw err;
    }
  }, {} as FormState<CommentField>);
  const formRef = useRef<HTMLFormElement>(null);
  const draft = useDraft(formRef, commentDraftKey(issueId), ["text"]);
  useFocusFirstError(formRef, state);
  useSubmitShortcut(formRef);
  const err = state.fieldErrors?.text;

  return (
    <form ref={formRef} action={action} noValidate>
      {state.error && (
        <div className="error" role="alert">
          {state.error}
        </div>
      )}
      {state.queued && (
        <div className="notice" role="status">
          Ton message est gardé sur cet appareil. Il partira tout seul vers Orderic dès que le réseau revient.
        </div>
      )}
      <input type="hidden" name="issueId" value={issueId} />
      <DraftNote draft={draft} />
      <label htmlFor="text">Écrire à Orderic</label>
      <p className="hint" id="text-hint">
        {closedAs
          ? `Cette tâche est ${closedAs}. Pour la relancer ou y revenir, écris-le ici : Orderic s'en occupe.`
          : "Une précision, une question ? Pour changer ou annuler cette tâche, écris-le ici : Orderic s'en occupe."}
      </p>
      <textarea
        id="text"
        name="text"
        required
        key={state.values?.text ?? "text"}
        defaultValue={state.values?.text}
        aria-describedby={err ? "text-hint text-error" : "text-hint"}
        aria-invalid={err ? true : undefined}
      />
      <FieldError id="text-error" message={err} />
      <p className="actions">
        <SubmitButton pendingLabel="Envoi en cours…">Envoyer à Orderic</SubmitButton>
        <ShortcutHint />
      </p>
    </form>
  );
}
