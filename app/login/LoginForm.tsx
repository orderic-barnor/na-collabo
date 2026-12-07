"use client";

import { useActionState, useRef, useState } from "react";
import { loginAction } from "../actions";
import type { FormState, LoginField } from "@/lib/forms";
import { SubmitButton } from "../ui/SubmitButton";
import { FieldError, errorProps } from "../ui/FieldError";
import { useFocusFirstError } from "../ui/draft";

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState(loginAction, {} as FormState<LoginField>);
  const [visible, setVisible] = useState(false);
  const err = state.fieldErrors?.code;
  const formRef = useRef<HTMLFormElement>(null);
  useFocusFirstError(formRef, state);

  return (
    <form ref={formRef} action={action} noValidate>
      <input type="hidden" name="next" value={next} />
      <label htmlFor="code">Code d'accès</label>
      <div className="with-toggle">
        <input
          id="code"
          name="code"
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          defaultValue={state.values?.code}
          key={state.values?.code ?? "code"}
          required
          {...errorProps("code-error", err)}
        />
        <button
          type="button"
          className="toggle"
          aria-pressed={visible}
          aria-controls="code"
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? "Masquer" : "Afficher"}
        </button>
      </div>
      <FieldError id="code-error" message={err} />
      <p className="actions">
        <SubmitButton pendingLabel="Vérification…">Entrer</SubmitButton>
      </p>
    </form>
  );
}
