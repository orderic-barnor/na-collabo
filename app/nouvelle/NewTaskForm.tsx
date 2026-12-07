"use client";

import Link from "next/link";
import { useActionState, useRef } from "react";
import { createTaskAction } from "../actions";
import { NEW_TASK_DRAFT, type FormState, type TaskField } from "@/lib/forms";
import { SubmitButton } from "../ui/SubmitButton";
import { FieldError, errorProps } from "../ui/FieldError";
import { clearDraft, useDraft } from "../ui/draft";

export function NewTaskForm({
  projects,
  today,
  defaultProjectId,
}: {
  projects: { id: string; name: string }[];
  today: string;
  defaultProjectId?: string;
}) {
  const [state, action] = useActionState(createTaskAction, {} as FormState<TaskField>);
  const formRef = useRef<HTMLFormElement>(null);
  useDraft(formRef, NEW_TASK_DRAFT, ["projectId", "title", "details", "dueDate"]);

  const v = state.values ?? {};
  const e = state.fieldErrors ?? {};
  // Après une erreur, React réinitialise le formulaire : la clé force les champs
  // à reprendre les valeurs renvoyées par le serveur (le <form> lui-même reste en place).
  const k = JSON.stringify(v);
  const initialProject = v.projectId ?? defaultProjectId ?? (projects.length === 1 ? projects[0].id : "");

  return (
    <form ref={formRef} action={action} noValidate>
      <div key={k}>
      {state.error && (
        <div className="error" role="alert">
          {state.error}
        </div>
      )}

      <label htmlFor="projectId">Projet</label>
      <select
        id="projectId"
        name="projectId"
        required
        defaultValue={initialProject}
        {...errorProps("projectId-error", e.projectId)}
      >
        <option value="" disabled>
          Choisir…
        </option>
        {projects.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
      <FieldError id="projectId-error" message={e.projectId} />

      <label htmlFor="title">Quoi ?</label>
      <input
        id="title"
        name="title"
        required
        maxLength={200}
        defaultValue={v.title}
        placeholder="Ex : Affiche pour l'événement du 20"
        {...errorProps("title-error", e.title)}
      />
      <FieldError id="title-error" message={e.title} />

      <label htmlFor="details">
        Détails <span className="optional">(facultatif)</span>
      </label>
      <textarea
        id="details"
        name="details"
        defaultValue={v.details}
        placeholder="Ce qu'on a validé ensemble, liens, formats…"
      />

      <label htmlFor="dueDate">
        Pour quand ? <span className="optional">(facultatif)</span>
      </label>
      <input
        id="dueDate"
        name="dueDate"
        type="date"
        min={today}
        defaultValue={v.dueDate}
        {...errorProps("dueDate-error", e.dueDate)}
      />
      <FieldError id="dueDate-error" message={e.dueDate} />
      </div>

      <p className="actions">
        <SubmitButton pendingLabel="Envoi en cours…">Confier à Orderic</SubmitButton>
        <Link href="/" className="back" onClick={() => clearDraft(NEW_TASK_DRAFT)}>
          Annuler
        </Link>
      </p>
    </form>
  );
}
