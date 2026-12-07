import Link from "next/link";
import type { Issue } from "@/lib/linear";
import type { Activity } from "@/lib/activity";
import { STATUS, dueLabel, formatDateShort, formatDateTime, waitingFor } from "@/lib/status";

/**
 * Une tâche, comme une ligne du tableau des départs : titre · pour le · statut, puis une ligne de suivi.
 * Le lien ne porte que le titre (nom court au lecteur d'écran) mais sa zone couvre toute la ligne.
 *  - `inSummary` : la nouvelle est déjà racontée dans « Ce qui a bougé » ; la ligne ne la répète pas.
 *  - `justSent` : la tâche qu'Annette vient de confier.
 */
export function TaskCard({
  t,
  activity,
  inSummary,
  justSent,
}: {
  t: Issue;
  activity?: Activity;
  inSummary?: boolean;
  justSent?: boolean;
}) {
  const s = STATUS[t.state.type];
  const due = dueLabel(t.dueDate, t.state.type);
  const last = activity?.lastMessage;
  const news = activity?.news;
  const waiting = activity?.waitingSince ? waitingFor(activity.waitingSince) : null;
  const marked = activity?.isNew || justSent;

  // Ligne de suivi : la plus utile d'abord.
  let follow: React.ReactNode = null;
  if (justSent) {
    follow = (
      <>
        <span className="badge new">Envoyée</span> à l'instant
      </>
    );
  } else if (news) {
    follow = (
      <>
        {/* Le statut qui vient de changer porte déjà son cadre jaune : pas de deuxième signal. */}
        {!activity?.statusChanged && <span className="badge new">Nouveau</span>}
        {activity?.statusChanged && "Nouveau :"}
        {inSummary ? ` ${news.short} · ` : ` ${news.text} · `}
        <span className="nowrap">{formatDateTime(news.at)}</span>
      </>
    );
  } else if (waiting) {
    follow = `${activity?.relaunched ? "Ta relance" : "Ton message"} attend sa réponse · ${waiting}`;
  } else if (last) {
    follow = (
      <>
        {last.fromMe ? "Ton dernier message · " : `${last.author} t'a répondu · `}
        <span className="nowrap">{formatDateTime(last.createdAt)}</span>
      </>
    );
  }
  const notes = [due?.late ? "C'est passé" : null, t.viaRequester === false ? "Ajoutée par Orderic" : null].filter(Boolean);

  return (
    <article className={marked ? "task is-new" : "task"}>
      <Link className="task-title stretched" href={`/tache/${t.id}`} aria-describedby={`${t.id}-infos`}>
        {t.title}
      </Link>
      <span className={due?.late ? "task-due late" : "task-due"} aria-hidden="true">
        {formatDateShort(t.dueDate) ?? "—"}
      </span>
      <span className="task-status" aria-hidden="true">
        <span className={`badge ${s.cls}${activity?.statusChanged ? " flip" : ""}`}>{s.label}</span>
      </span>
      {(follow || notes.length > 0) && (
        <span className="task-follow meta">
          {notes.length > 0 && <span className="task-notes">{notes.join(" · ")}</span>}
          {follow && <span>{follow}</span>}
        </span>
      )}
      {/* Lu par le lecteur d'écran après le titre : statut, échéance, nouvelle ou attente. */}
      <span id={`${t.id}-infos`} className="visually-hidden">
        {s.label}
        {due ? `, ${due.text}` : ""}
        {justSent ? ", envoyée à l'instant" : news ? `, nouveau : ${news.text}` : waiting ? `, ton message attend sa réponse ${waiting}` : ""}
      </span>
    </article>
  );
}
