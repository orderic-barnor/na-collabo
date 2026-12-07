"use client";

/**
 * Filet de sécurité si la mise en page elle-même plante : la feuille de style peut manquer,
 * donc les couleurs du système sont reprises ici en ligne. Même voix que app/error.tsx.
 */
const ink = "#1d1b19";
const muted = "#5f5852";
const magenta = "#c2185b";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="fr">
      <body style={{ margin: 0, background: "#faf8f5", color: ink, font: "16px/1.5 system-ui, -apple-system, sans-serif" }}>
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "20px 16px 60px" }}>
          <h1 style={{ fontSize: "1.4rem", lineHeight: 1.3, margin: "0 0 6px" }}>Ça ne répond pas</h1>
          <p>
            La page n'a pas pu s'afficher. Ce n'est pas de ta faute, et rien de ce qui est déjà enregistré n'est
            perdu.
          </p>
          <p style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px 20px", margin: "20px 0 0" }}>
            <button
              type="button"
              onClick={reset}
              style={{
                minHeight: 44,
                padding: "10px 16px",
                font: "inherit",
                fontWeight: 600,
                color: "#fff",
                background: magenta,
                border: 0,
                borderRadius: 10,
                cursor: "pointer",
              }}
            >
              Réessayer
            </button>
            {/* Un vrai lien (pas le routeur) : il recharge toute l'app. */}
            <a href="/" style={{ display: "inline-block", padding: "10px 0", color: muted }}>
              ← Nos tâches
            </a>
          </p>
          <p style={{ color: muted, fontSize: "0.9375rem", marginTop: 12 }}>
            Si ça dure plus d'une heure, préviens Orderic par SMS ou WhatsApp : il pourra vérifier de son côté.
          </p>
        </main>
      </body>
    </html>
  );
}
