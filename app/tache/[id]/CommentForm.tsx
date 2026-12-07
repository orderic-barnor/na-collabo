"use client";

import { useActionState, useRef } from "react";
import { commentAction } from "../../actions";
import { commentDraftKey, type CommentField, type FormState } from "@/lib/forms";
import { SubmitButton } from "../../ui/SubmitButton";
import { FieldError } from "../../ui/FieldError";
import { DraftNote, ShortcutHint, useDraft, useFocusFirstError, useSubmitShortcut } from "../../ui/draft";

export function CommentForm({ issueId, closedAs }: { issueId: string; closedAs?: string }) {
  const [state, action] = useActionState(commentAction, {} as FormState<CommentField>);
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
