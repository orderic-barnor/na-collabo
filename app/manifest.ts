import type { MetadataRoute } from "next";

/** Permet à Annette d'ajouter l'app à l'écran d'accueil de son téléphone. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Nos tâches",
    description: "Les tâches confiées à Orderic, et où elles en sont. Marche aussi sans réseau.",
    short_name: "Nos tâches",
    lang: "fr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0e1c36",
    theme_color: "#0e1c36",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
