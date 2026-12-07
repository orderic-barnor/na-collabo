"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { startTransition, useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { CHANNEL, listOutbox, removeFromOutbox, requestFlush, type OutboxItem } from "@/lib/outbox";
import { formatDateTime } from "@/lib/status";

// Copie de lib/activity (qui dépend du client Linear, réservé au serveur).
const quote = (s: string) => `«\u00a0${s}\u00a0»`;

/* ---------- Réseau ---------- */

const subscribeOnline = (cb: () => void) => {
  window.addEventListener("online", cb);
  window.addEventListener("offline", cb);
  return () => {
    window.removeEventListener("online", cb);
    window.removeEventListener("offline", cb);
  };
};
/** Vrai tant que l'appareil a du réseau (côté serveur : on suppose que oui). */
export function useOnline() {
  return useSyncExternalStore(subscribeOnline, () => navigator.onLine, () => true);
}

/**
 * Posé une fois dans la mise en page : installe le service worker (version de production seulement)
 * et relance l'envoi de la file à l'ouverture, au retour du réseau et au retour sur l'app.
 */
export function ServiceWorkerSetup() {
  useEffect(() => {
    if (!("serviceWorker" in navigator) || process.env.NODE_ENV !== "production") return;
    navigator.serviceWorker.register("/sw.js").then(() => requestFlush()).catch(() => {});
    const flush = () => navigator.onLine && document.visibilityState === "visible" && requestFlush();
    window.addEventListener("online", flush);
    document.addEventListener("visibilitychange", flush);
    return () => {
      window.removeEventListener("online", flush);
      document.removeEventListener("visibilitychange", flush);
    };
  }, []);
  return null;
}

/**
 * Garde d'avance des pages pour les ouvrir sans réseau (au plus une fois toutes les 30 minutes),
 * par exemple le formulaire « Confier une tâche » et les tâches en cours.
 */
export function KeepForOffline({ urls }: { urls: string[] }) {
  const key = urls.join("|");
  useEffect(() => {
    if (!navigator.onLine || !navigator.serviceWorker?.controller) return;
    const stamp = "gardees-hors-ligne";
    let cancelled = false;
    // Après l'affichage, pour ne rien ralentir.
    const t = setTimeout(async () => {
      try {
        const last = JSON.parse(localStorage.getItem(stamp) ?? "{}");
        // Pages gardées effacées (mise à jour de l'app) : on les reprend sans attendre.
        const kept = await caches.match(urls[0], { ignoreSearch: true });
        if (cancelled || (kept && last.key === key && Date.now() - last.at < 30 * 60_000)) return;
        localStorage.setItem(stamp, JSON.stringify({ key, at: Date.now() }));
      } catch {}
      navigator.serviceWorker.controller?.postMessage({ type: "warm", urls });
    }, 3000);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return null;
}

/** Marque d'une page complète : le service worker ne garde que les pages qui la portent. */
export function KeptMark() {
  return <span hidden data-hors-ligne-ok="" />;
}

/** Déconnexion : les pages gardées sur l'appareil (qui montrent les tâches) sont effacées. */
export function forgetKeptPages() {
  navigator.serviceWorker?.controller?.postMessage({ type: "clear" });
}

/** Sans réseau : on dit ce qu'on voit (la dernière version gardée) et ce qui se passera pour les envois. */
export function OfflineBanner({ asOf }: { asOf?: string }) {
  const online = useOnline();
  if (online) return null;
  return (
    <p className="offline" role="status">
      <strong>Pas de réseau.</strong>{" "}
      {asOf ? <>Tu vois les tâches telles qu'elles étaient {formatDateTime(asOf)}. </> : null}
      Tu peux quand même confier une tâche ou écrire à Orderic : ça partira tout seul dès que le réseau revient.
    </p>
  );
}

/* ---------- File d'envoi ---------- */

/** Ce qui attend sur l'appareil, tenu à jour (cet onglet, les autres onglets, le service worker). */
export function useOutbox() {
  const router = useRouter();
  const [items, setItems] = useState<OutboxItem[] | null>(null);
  const reload = useCallback(() => {
    listOutbox().then(setItems, () => setItems([]));
  }, []);
  useEffect(() => {
    reload();
    window.addEventListener(CHANNEL, reload);
    let bc: BroadcastChannel | undefined;
    try {
      bc = new BroadcastChannel(CHANNEL);
      bc.onmessage = (e) => {
        reload();
        // Quelque chose vient de partir : la liste réelle le montre maintenant.
        if (e.data?.type === "flushed" && e.data.sent > 0) startTransition(() => router.refresh());
      };
    } catch {}
    return () => {
      window.removeEventListener(CHANNEL, reload);
      bc?.close();
    };
  }, [reload, router]);
  return items;
}

function PendingLine({ item }: { item: OutboxItem }) {
  const online = useOnline();
  if (item.state === "failed") {
    return (
      <span className="outbox-follow">
        <span className="outbox-error">{item.error ?? "Ça n'a pas pu partir."}</span>{" "}
        <button type="button" className="link-button" onClick={() => removeFromOutbox(item.clientId)}>
          Retirer
        </button>
      </span>
    );
  }
  if (item.needsLogin) {
    return (
      <span className="outbox-follow">
        Ta connexion a expiré.{" "}
        <Link href="/login" className="add-here">
          Te reconnecter pour l'envoyer
        </Link>
      </span>
    );
  }
  return (
    <span className="outbox-follow">
      {item.kind === "task" ? "Gardée" : "Gardé"} sur cet appareil depuis {formatDateTime(item.createdAt)}
      {online ? " · envoi en cours…" : " · partira dès que le réseau revient"}
    </span>
  );
}

/**
 * Accueil : tout ce qui attend d'être envoyé (tâches confiées et messages écrits sans réseau),
 * au-dessus des projets, avec une annonce pour l'envoi qui vient d'être gardé.
 */
export function Outbox() {
  const items = useOutbox();
  const [just, setJust] = useState<string | null>(null);
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("attente");
    if (!id) return;
    setJust(id);
    history.replaceState(history.state, "", window.location.pathname);
  }, []);
  if (!items?.length) return null;
  const justItem = items.find((i) => i.clientId === just);
  return (
    <section className="panel outbox" aria-labelledby="outbox-title">
      <h2 id="outbox-title">À envoyer</h2>
      {justItem?.kind === "task" && (
        <p className="notice" role="status">
          {quote(justItem.title)} est gardée sur cet appareil. Elle partira toute seule vers Orderic dès que le réseau revient.
        </p>
      )}
      <ul>
        {items.map((i) => (
          <li key={i.clientId} className="outbox-item">
            <span className="outbox-what">
              {i.kind === "task" ? (
                <>
                  <strong>{i.title}</strong>
                  <span className="meta"> · {i.projectName}</span>
                </>
              ) : (
                <>
                  <strong>Ton message</strong> sur {quote(i.issueTitle)}
                </>
              )}
            </span>
            <span className={`badge ${i.state === "failed" ? "failed" : "queued"}`}>
              {i.state === "failed" ? "Refusé" : "En attente"}
            </span>
            <PendingLine item={i} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Tâche : les messages écrits sans réseau, à la suite du fil, marqués « en attente ». */
export function PendingComments({ issueId }: { issueId: string }) {
  const items = useOutbox()?.filter((i): i is Extract<OutboxItem, { kind: "comment" }> => i.kind === "comment" && i.issueId === issueId);
  if (!items?.length) return null;
  return (
    <>
      {items.map((m) => (
        <li key={m.clientId} className="message from-me pending">
          <p className="message-head">
            <strong>Toi</strong>
            <span className="to"> → Orderic</span> ·{" "}
            <span className={`badge ${m.state === "failed" ? "failed" : "queued"}`}>{m.state === "failed" ? "Refusé" : "En attente"}</span>
          </p>
          <p className="pending-text">{m.text}</p>
          <p className="meta">
            <PendingLine item={m} />
          </p>
        </li>
      ))}
    </>
  );
}
