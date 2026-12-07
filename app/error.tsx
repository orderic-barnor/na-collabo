"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { startTransition, useEffect } from "react";

/** Toute panne (Linear injoignable, clé refusée…) arrive ici, en français, avec une issue. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter();
  const onHome = usePathname() === "/";
  useEffect(() => {
    console.error(error);
  }, [error]);
  // L'erreur vient du serveur : il faut redemander la page, pas seulement re-rendre côté client.
  const retry = () =>
    startTransition(() => {
      router.refresh();
      reset();
    });

  return (
    <>
      <h1>Ça ne répond pas</h1>
      <p>
        La liste d'Orderic ne répond pas pour l'instant. Ce n'est pas de ta faute, et rien de ce qui est déjà
        enregistré n'est perdu.
      </p>
      <p className="actions">
        <button className="btn" type="button" onClick={retry}>
          Réessayer
        </button>
        {/* Sur l'accueil, « ← Nos tâches » ramènerait à cette même page en panne. */}
        {!onHome && (
          <Link href="/" className="back">
            ← Nos tâches
          </Link>
        )}
      </p>
      <p className="meta">Si ça dure plus d'une heure, préviens Orderic par SMS ou WhatsApp : il pourra vérifier de son côté.</p>
    </>
  );
}
