"use client";

import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { createTaskAction } from "../actions";
import { NEW_TASK_DRAFT, type FormState, type TaskField } from "@/lib/forms";
import { SubmitButton } from "../ui/SubmitButton";
import { FieldError, errorProps } from "../ui/FieldError";
import { DraftNote, ShortcutHint, useDraft, useFocusFirstError, useSubmitShortcut } from "../ui/draft";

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
  const draft = useDraft(formRef, NEW_TASK_DRAFT, ["projectId", "title", "details", "dueDate"]);
  useFocusFirstError(formRef, state);
  useSubmitShortcut(formRef);
  // Brouillon écrit pour un autre projet que celui choisi en arrivant (« + Confier ici ») : on le dit.
  const [movedBack, setMovedBack] = useState(false);
  const draftProject = projects.find((p) => p.id === draft.saved.projectId);
  const otherProject =
    !movedBack && draftProject && defaultProjectId && draftProject.id !== defaultProjectId ? draftProject : undefined;
  const moveBack = () => {
    const el = formRef.current?.elements.namedItem("projectId") as HTMLSelectElement | RadioNodeList | null;
    if (el && draftProject) el.value = draftProject.id;
    formRef.current?.dispatchEvent(new Event("change"));
    setMovedBack(true);
  };
  // Jusqu'à 4 projets, ils sont tous visibles d'un coup d'œil ; au-delà, une liste déroulante.
  const asRadios = projects.length <= 4;

  const v = state.values ?? {};
  const e = state.fieldErrors ?? {};
  // Après une erreur, React réinitialise le formulaire : la clé force les champs
  // à reprendre les valeurs renvoyées par le serveur (le <form> lui-même reste en place).
  const k = JSON.stringify(v);
  const initialProject = v.projectId ?? defaultProjectId ?? (projects.length === 1 ? projects[0].id : "");

  return (
    <form ref={formRef} action={action} noValidate>
      <DraftNote draft={draft}>
        {otherProject && (
          <>
            Il était pour {"\u00ab\u00a0"}{otherProject.name}{"\u00a0\u00bb"}.{" "}
            <button type="button" className="link-button" onClick={moveBack}>
              Le remettre dans ce projet
            </button>
          </>
        )}
      </DraftNote>
      <div key={k}>
      {state.error && (
        <div className="error" role="alert">
          {state.error}
        </div>
      )}

      {asRadios ? (
        <fieldset className="choices" aria-describedby={e.projectId ? "projectId-error" : undefined}>
          <legend>Projet</legend>
          {projects.map((p) => (
            <label key={p.id} className="choice">
              <input
                type="radio"
                name="projectId"
                value={p.id}
                required
                defaultChecked={p.id === initialProject}
                aria-invalid={e.projectId ? true : undefined}
              />
              <span>{p.name}</span>
            </label>
          ))}
        </fieldset>
      ) : (
        <>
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
        </>
      )}
      <FieldError id="projectId-error" message={e.projectId} />

      <label htmlFor="title">Quoi ?</label>
      <p className="hint" id="title-hint">
        En quelques mots, par exemple : affiche pour l'événement du 20.
      </p>
      <input
        id="title"
        name="title"
        required
        maxLength={200}
        defaultValue={v.title}
        aria-describedby={e.title ? "title-hint title-error" : "title-hint"}
        aria-invalid={e.title ? true : undefined}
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
        <ShortcutHint />
        {/* Le brouillon reste sur l'appareil : il sera là au retour, avec de quoi l'effacer. */}
        <Link href="/" className="back">
          Finir plus tard
        </Link>
      </p>
    </form>
  );
}
