"use client";

/** Filet de sécurité si la mise en page elle-même plante (la feuille de style peut manquer). */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="fr">
      <body style={{ fontFamily: "system-ui, sans-serif", maxWidth: 640, margin: "0 auto", padding: "20px 16px" }}>
        <h1>Ça ne répond pas</h1>
        <p>Quelque chose s'est mal passé. Rien de ce qui est déjà enregistré n'est perdu.</p>
        <p>
          <button type="button" onClick={reset} style={{ font: "inherit", padding: "10px 16px" }}>
            Réessayer
          </button>
        </p>
      </body>
    </html>
  );
}
