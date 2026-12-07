import Link from "next/link";
import type { Comment, Issue } from "@/lib/linear";
import { commentDraftKey } from "@/lib/forms";
import { cleanDescription, descriptionIsMine, toMessage } from "@/lib/messages";
import {
  STATUS,
  dueLabel,
  formatDateTime,
  formatDay,
  isOpen,
  statusSince,
  waitingFor,
} from "@/lib/status";
import { FlashCleanup } from "../../ui/FlashCleanup";
import { RichText } from "../../ui/RichText";
import { CommentForm } from "./CommentForm";
import { MarkSeen, RefreshOnReturn, ScrollToNew } from "../../ui/SeenTracker";
import { awaitingReply } from "@/lib/activity";
import { KeptMark, OfflineBanner, PendingComments } from "../../ui/Offline";

/** Affichage d'une tâche, sans chargement de données (réutilisable avec des données d'exemple). */
export function TaskView({
  t,
  envoye,
  readUntil,
  asOf,
}: {
  t: Issue & { comments: Comment[] };
  envoye?: string;
  /** Repère de lecture (ms) : les messages d'Orderic arrivés après sont précédés de « Nouveau ». */
  readUntil?: number;
  /** Moment où la page a été lue dans Linear (dit sans réseau, quand c'est la version gardée qui s'affiche). */
  asOf?: string;
}) {
  const s = STATUS[t.state.type];
  const due = dueLabel(t.dueDate, t.state.type);
  const since = statusSince(t);
  const description = cleanDescription(t.description);
  const mine = t.viaRequester ?? descriptionIsMine(t.description);
  const messages = t.comments.map(toMessage);
  const last = messages.length - 1;
  // Le dernier mot est à Annette et la tâche est ouverte : on dit depuis quand elle attend.
  const lastMsg = messages[last];
  const awaiting = awaitingReply(t, lastMsg);
  const waiting = awaiting ? waitingFor(awaiting.since) : null;
  // Où reprendre la lecture : premier message d'Orderic postérieur au repère et au dernier mot d'Annette.
  let lastMineIdx = -1;
  messages.forEach((m, i) => m.fromMe && (lastMineIdx = i));
  const firstNew =
    readUntil === undefined
      ? -1
      : messages.findIndex(
          (m, i) =>
            i > lastMineIdx && !m.fromMe && Date.parse(m.createdAt) > readUntil,
        );

  return (
    <>
      <MarkSeen issueId={t.id} />
      <OfflineBanner asOf={asOf} />
      <KeptMark />
      <RefreshOnReturn />
      <p>
        <Link href="/" className="back">
          ← Nos tâches
        </Link>
      </p>

      <h1>{t.title}</h1>
      <div className="status-line">
        <span className={`badge ${s.cls}`}>{s.label}</span>
        <span>
          {s.explain}
          {since && t.state.type !== "triage" && (
            <span className="meta"> Depuis {formatDay(since)}.</span>
          )}
        </span>
      </div>
      <p className="meta">
        {t.project?.name} · {mine === false ? "ajoutée par Orderic" : "confiée"}{" "}
        {formatDay(t.createdAt)}
        {due && (
          <>
            {" · "}
            <span className={due.late ? "late" : ""}>
              {due.text.charAt(0).toLowerCase() + due.text.slice(1)}
            </span>
          </>
        )}
      </p>

      <section className="panel" aria-labelledby="echanges">
        <h2 id="echanges">Échanges</h2>
        <ol className="thread">
          {/* La demande elle-même ouvre le fil : c'est la première lettre. */}
          {description ? (
            <li className={`message ${mine ? "from-me" : "from-them"}`}>
              <p className="message-head">
                {mine ? (
                  <>
                    <strong>Toi</strong>
                    <span className="to"> → Orderic</span> · la demande,{" "}
                    {formatDateTime(t.createdAt)}
                  </>
                ) : (
                  <>
                    <strong>Orderic</strong> · la note de départ,{" "}
                    {formatDateTime(t.createdAt)}
                  </>
                )}
              </p>
              <RichText>{description}</RichText>
            </li>
          ) : (
            <li className="thread-note meta">
              {mine
                ? `Demande sans détails, confiée ${formatDay(t.createdAt)}.`
                : `Ajoutée par Orderic ${formatDay(t.createdAt)}, sans détails.`}
            </li>
          )}
          {messages.map((m, i) => [
            i === firstNew && (
              <li key="nouveau" id="nouveau" className="thread-new">
                <span>Nouveau depuis ta dernière visite</span>
              </li>
            ),
            <li
              key={m.id}
              className={`message ${m.fromMe ? "from-me" : "from-them"}`}
              id={i === last ? "dernier-message" : undefined}
            >
              <p className="message-head">
                <strong>{m.author}</strong>
                <span className="to">
                  {m.fromMe ? " → Orderic" : " → toi"}
                </span>{" "}
                · {formatDateTime(m.createdAt)}
              </p>
              <RichText>{m.text}</RichText>
            </li>,
          ])}
          <PendingComments issueId={t.id} />
        </ol>
        {firstNew >= 0 && !envoye && <ScrollToNew id="nouveau" />}
        {waiting && !envoye && (
          <p className="meta waiting">
            {awaiting?.relaunched
              ? "Ta relance n'a pas encore de réponse d'Orderic"
              : "Pas encore de réponse d'Orderic"}
            , {waiting}.
          </p>
        )}

        {envoye && (
          <>
            <div className="notice" role="status">
              Ton message est envoyé. Orderic le verra dans sa liste.
            </div>
            <FlashCleanup
              params={["envoye"]}
              drafts={[commentDraftKey(t.id)]}
            />
          </>
        )}

        <CommentForm
          issueId={t.id}
          issueTitle={t.title}
          closedAs={isOpen(t.state.type) ? undefined : s.label.toLowerCase()}
        />
      </section>

      <p className="ref">
        Si tu en parles à Orderic, c'est la tâche {t.identifier}.
      </p>
      <p>
        <Link href="/" className="back">
          ← Revenir à nos tâches
        </Link>
      </p>
    </>
  );
}
