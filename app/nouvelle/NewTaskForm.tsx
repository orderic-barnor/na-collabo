"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { createTaskAction } from "../actions";
import { NEW_TASK_DRAFT, PROJECT_GONE, todayInParis, validateTask, type FormState, type TaskField } from "@/lib/forms";
import { addToOutbox, isNetworkError, newClientId } from "@/lib/outbox";
import { SubmitButton } from "../ui/SubmitButton";
import { FieldError, errorProps } from "../ui/FieldError";
import { DraftNote, ShortcutHint, clearDraft, useDraft, useFocusFirstError, useSubmitShortcut } from "../ui/draft";

export function NewTaskForm({
  projects,
  today,
  defaultProjectId,
}: {
  projects: { id: string; name: string }[];
  today: string;
  defaultProjectId?: string;
}) {
  const router = useRouter();
  const [state, action] = useActionState(async (prev: FormState<TaskField>, fd: FormData): Promise<FormState<TaskField>> => {
    // L'identifiant de l'envoi est choisi ici : rejoué après une coupure, il ne crée pas de doublon.
    const clientId = newClientId();
    fd.set("clientId", clientId);
    // Sans réseau : la demande est vérifiée ici, gardée sur l'appareil, et partira toute seule.
    const keep = async (): Promise<FormState<TaskField>> => {
      const values = {
        projectId: String(fd.get("projectId") ?? ""),
        title: String(fd.get("title") ?? "").trim(),
        details: String(fd.get("details") ?? "").trim(),
        dueDate: String(fd.get("dueDate") ?? ""),
      };
      const day = todayInParis();
      const fieldErrors = validateTask(values, day);
      if (Object.keys(fieldErrors).length > 0) return { fieldErrors, values };
      const projectName = projects.find((p) => p.id === values.projectId)?.name ?? "";
      await addToOutbox({ kind: "task", clientId, createdAt: new Date().toISOString(), day, state: "pending", projectName, ...values });
      clearDraft(NEW_TASK_DRAFT);
      router.push(`/?attente=${clientId}`);
      return { queued: clientId };
    };
    if (!navigator.onLine) return keep();
    try {
      return await createTaskAction(prev, fd);
    } catch (err) {
      if (isNetworkError(err) || !navigator.onLine) return keep();
      throw err;
    }
  }, {} as FormState<TaskField>);
  const formRef = useRef<HTMLFormElement>(null);
  const draft = useDraft(formRef, NEW_TASK_DRAFT, ["projectId", "title", "details", "dueDate"]);
  useFocusFirstError(formRef, state);
  useSubmitShortcut(formRef);
  // Brouillon écrit pour un autre projet que celui du lien suivi (« + Confier ici ») : aucun projet
  // n'est coché, Annette choisit elle-même (l'envoi est refusé tant qu'elle ne l'a pas fait).
  const draftProject = projects.find((p) => p.id === draft.saved.projectId);
  const otherProject = draftProject && defaultProjectId && draftProject.id !== defaultProjectId ? draftProject : undefined;
  useEffect(() => {
    if (!otherProject) return;
    const el = formRef.current?.elements.namedItem("projectId") as HTMLSelectElement | RadioNodeList | null;
    if (el instanceof RadioNodeList) el.forEach((r) => ((r as HTMLInputElement).checked = false));
    else if (el) el.value = "";
  }, [otherProject]);
  // Projet retiré du partage pendant la saisie : on relit la liste (la saisie reste en place).
  useEffect(() => {
    if (state.error === PROJECT_GONE) router.refresh();
  }, [state, router]);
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
            Il était pour {"\u00ab\u00a0"}
            {otherProject.name}
            {"\u00a0\u00bb"} : choisis le projet ci-dessous avant d'envoyer.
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
