import "./globals.css";
import type { Metadata, Viewport } from "next";
import { ServiceWorkerSetup } from "./ui/Offline";
import { Barlow_Semi_Condensed, Schibsted_Grotesk } from "next/font/google";

/** Interface : une grotesque nette et lisible. Statuts, dates, en-têtes : une condensée en capitales, façon tableau d'affichage. */
const ui = Schibsted_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-ui", display: "swap" });
const board = Barlow_Semi_Condensed({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-board", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Nos tâches", template: "%s" },
  robots: { index: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0e1c36", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${ui.variable} ${board.variable}`}>
      <body>
        <main>{children}</main>
        <ServiceWorkerSetup />
      </body>
    </html>
  );
}
