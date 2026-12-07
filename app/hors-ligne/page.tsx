import type { Metadata } from "next";

export const metadata: Metadata = { title: "Pas de réseau · Nos tâches" };

/**
 * Montrée par le service worker quand il n'y a pas de réseau et que la page demandée
 * n'a encore jamais été ouverte sur cet appareil. Statique : elle ne lit rien dans Linear.
 */
export default function Offline() {
  return (
    <>
      <h1>Pas de réseau</h1>
      <p className="lead">Cette page n'a pas encore été ouverte sur cet appareil : elle ne peut pas s'afficher sans réseau.</p>
      <p>Tes tâches et le formulaire pour en confier une restent disponibles. Ce que tu envoies partira tout seul dès que le réseau revient.</p>
      <p className="actions">
        {/* Un vrai lien (pas le routeur) : le service worker sert la dernière version gardée. */}
        <a className="btn" href="/">
          Voir nos tâches
        </a>
        <a className="back" href="/nouvelle">
          Confier une tâche
        </a>
      </p>
    </>
  );
}
