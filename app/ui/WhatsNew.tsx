import Link from "next/link";
import { clip, quote, type Event } from "@/lib/activity";
import { formatDateTime } from "@/lib/status";
import { MarkAllSeenButton } from "./SeenTracker";

/** Trois lignes au plus : le bloc résume, la liste en dessous porte le détail (pastilles « Nouveau »). */
export const WHATS_NEW_MAX = 3;

/**
 * « Ce qui a bougé » : une ligne par tâche qu'Orderic a fait avancer depuis la dernière visite.
 * Quand il n'y a rien, une phrase dit où les nouvelles apparaîtront.
 */
export function WhatsNew({ events, restInCollapsed }: { events: Event[]; restInCollapsed?: boolean }) {
  if (events.length === 0) {
    return (
      <p className="meta whats-new-empty">
        Rien de neuf pour l'instant. Quand Orderic avance sur une tâche ou te répond, tu le verras ici, en haut.
      </p>
    );
  }
  const shown = events.slice(0, WHATS_NEW_MAX);
  const rest = events.length - shown.length;
  return (
    <section className="whats-new" aria-labelledby="whats-new-title">
      <h2 id="whats-new-title">Ce qui a bougé</h2>
      <ul>
        {shown.map((e) => (
          <li key={e.issueId}>
            {/* Le lien ne porte que la phrase (nom court au lecteur d'écran) ; sa zone couvre toute la ligne. */}
            <Link className="event-line stretched" href={`/tache/${e.issueId}`}>
              {e.kind === "message" ? (
                <>
                  <strong>{e.author} t'a répondu</strong> sur {quote(clip(e.title))}
                </>
              ) : (
                <strong>{e.text}</strong>
              )}
            </Link>
            {e.kind === "message" && <span className="event-quote">{quote(e.text)}</span>}
            <span className="event-time">
              {formatDateTime(e.at)}
              {e.also && ` · ${e.also.text} ${formatDateTime(e.also.at)}`}
            </span>
          </li>
        ))}
      </ul>
      <p className="whats-new-foot">
        {rest > 0 && (
          <span className="meta">
            {rest === 1 ? "Et 1 autre tâche" : `Et ${rest} autres tâches`}, {rest === 1 ? "marquée" : "marquées"} {quote("Nouveau")}{" "}
            {restInCollapsed ? "dans les tâches terminées ou annulées." : "plus bas."}
          </span>
        )}
        <MarkAllSeenButton />
      </p>
    </section>
  );
}
