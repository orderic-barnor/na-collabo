"use client";

import { useActionState, useRef } from "react";
import { commentAction } from "../../actions";
import { commentDraftKey, type CommentField, type FormState } from "@/lib/forms";
import { SubmitButton } from "../../ui/SubmitButton";
import { FieldError } from "../../ui/FieldError";
import { useDraft } from "../../ui/draft";

export function CommentForm({ issueId }: { issueId: string }) {
  const [state, action] = useActionState(commentAction, {} as FormState<CommentField>);
  const formRef = useRef<HTMLFormElement>(null);
  useDraft(formRef, commentDraftKey(issueId), ["text"]);
  const err = state.fieldErrors?.text;

  return (
    <form ref={formRef} action={action} noValidate>
      {state.error && (
        <div className="error" role="alert">
          {state.error}
        </div>
      )}
      <input type="hidden" name="issueId" value={issueId} />
      <label htmlFor="text">Écrire à Orderic</label>
      <p className="hint" id="text-hint">
        Une précision, une question ? Pour changer ou annuler cette tâche, écris-le ici : Orderic s'en occupe.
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
      </p>
    </form>
  );
}
