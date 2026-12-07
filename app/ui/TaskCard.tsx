import Link from "next/link";
import type { Issue } from "@/lib/linear";
import type { Activity } from "@/lib/activity";
import { STATUS, dueLabel, formatDateTime, waitingFor } from "@/lib/status";

/**
 * Une tâche dans la liste. Le lien ne porte que le titre (nom court au lecteur d'écran),
 * mais sa zone cliquable couvre toute la carte.
 *  - `inSummary` : la nouvelle est déjà racontée dans « Ce qui a bougé » ; la carte ne la répète pas.
 *  - `justSent` : la tâche qu'Annette vient de confier, repérable dans la liste.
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

  return (
    <article className={marked ? "card is-new" : "card"}>
      <div className="row">
        <Link className="card-title stretched" href={`/tache/${t.id}`} aria-describedby={`${t.id}-infos`}>
          {t.title}
        </Link>
        <span className={`badge ${s.cls}`}>{s.label}</span>
      </div>
      {/* Lu par le lecteur d'écran après le titre : statut, échéance, nouvelle ou attente. */}
      <span id={`${t.id}-infos`} className="visually-hidden">
        {s.label}
        {due ? `, ${due.text}` : ""}
        {justSent ? ", envoyée à l'instant" : news ? `, nouveau : ${news.text}` : waiting ? `, ton message attend sa réponse ${waiting}` : ""}
      </span>
      {(due || t.viaRequester === false) && (
        <div className="meta">
          {due && <span className={due.late ? "late" : undefined}>{due.text}</span>}
          {due && t.viaRequester === false && " · "}
          {t.viaRequester === false && "Ajoutée par Orderic"}
        </div>
      )}
      {justSent ? (
        <div className="meta last-message">
          <span className="badge new">Envoyée</span> à l'instant
        </div>
      ) : news ? (
        <div className="meta last-message">
          <span className="badge new">Nouveau</span>
          {inSummary ? ` ${news.short} · ` : ` ${news.text} · `}
          <span className="nowrap">{formatDateTime(news.at)}</span>
        </div>
      ) : (
        last && (
          <div className="meta last-message">
            {last.fromMe
              ? waiting
                ? `${activity?.relaunched ? "Ta relance" : "Ton message"} attend sa réponse · ${waiting}`
                : "Ton dernier message · "
              : `${last.author} t'a répondu · `}
            {!waiting && <span className="nowrap">{formatDateTime(last.createdAt)}</span>}
          </div>
        )
      )}
    </article>
  );
}
