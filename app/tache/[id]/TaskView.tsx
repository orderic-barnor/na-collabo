import Link from "next/link";
import type { Comment, Issue } from "@/lib/linear";
import { commentDraftKey } from "@/lib/forms";
import { cleanDescription, toMessage } from "@/lib/messages";
import { STATUS, formatDate, formatDateTime, isLate } from "@/lib/status";
import { FlashCleanup } from "../../ui/FlashCleanup";
import { RichText } from "../../ui/RichText";
import { CommentForm } from "./CommentForm";

/** Affichage d'une tâche, sans chargement de données (réutilisable avec des données d'exemple). */
export function TaskView({ t, envoye }: { t: Issue & { comments: Comment[] }; envoye?: string }) {
  const s = STATUS[t.state.type];
  const late = isLate(t.dueDate, t.state.type);
  const description = cleanDescription(t.description);
  const messages = t.comments.map(toMessage);
  const last = messages.length - 1;

  return (
    <>
      <p>
        <Link href="/" className="back">
          ← Nos tâches
        </Link>
      </p>

      <h1>{t.title}</h1>
      <div className="status-line">
        <span className={`badge ${s.cls}`}>{s.label}</span>
        <span>{s.explain}</span>
      </div>
      <p className="meta">
        {t.project?.name}
        {t.dueDate && (
          <>
            {" · "}
            <span className={late ? "late" : ""}>
              {late ? `prévue pour le ${formatDate(t.dueDate)}, en retard` : `pour le ${formatDate(t.dueDate)}`}
            </span>
          </>
        )}
      </p>

      {description ? (
        <div className="desc">
          <RichText>{description}</RichText>
        </div>
      ) : (
        <p className="meta">Pas de détails pour cette tâche.</p>
      )}

      <h2>Échanges</h2>
      {messages.length === 0 && <p className="meta">Pas encore d'échange sur cette tâche.</p>}
      <ol className="thread">
        {messages.map((m, i) => (
          <li
            key={m.id}
            className={`message ${m.fromMe ? "from-me" : "from-them"}`}
            id={i === last ? "dernier-message" : undefined}
          >
            <p className="message-head">
              <strong>{m.author}</strong> · {formatDateTime(m.createdAt)}
            </p>
            <RichText>{m.text}</RichText>
          </li>
        ))}
      </ol>

      {envoye && (
        <>
          <div className="notice" role="status">
            Ton message est envoyé. Orderic le verra dans sa liste.
          </div>
          <FlashCleanup params={["envoye"]} drafts={[commentDraftKey(t.id)]} />
        </>
      )}

      <CommentForm issueId={t.id} />

      <p className="ref">Référence pour Orderic : {t.identifier}</p>
    </>
  );
}
