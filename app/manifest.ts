import type { MetadataRoute } from "next";

/** Permet à Annette d'ajouter l'app à l'écran d'accueil de son téléphone. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nos tâches",
    short_name: "Nos tâches",
    lang: "fr",
    start_url: "/",
    display: "standalone",
    background_color: "#0e1c36",
    theme_color: "#0e1c36",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
