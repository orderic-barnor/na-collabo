import "./globals.css";
import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { ServiceWorkerSetup } from "./ui/Offline";
import { Barlow_Semi_Condensed, Inter, Space_Grotesk } from "next/font/google";

/**
 * Identité na collabo (BRAND.md) : Space Grotesk pour les titres et le nom, Inter pour le texte.
 * Statuts, dates, en-têtes de colonnes : une condensée en capitales, façon tableau d'affichage.
 */
const ui = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-ui", display: "swap" });
const title = Space_Grotesk({ subsets: ["latin"], weight: ["700"], variable: "--font-title", display: "swap" });
const board = Barlow_Semi_Condensed({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-board", display: "swap" });

export const metadata: Metadata = {
  title: { default: "na collabo", template: "%s" },
  applicationName: "na collabo",
  robots: { index: false },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0E1A3A", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${ui.variable} ${title.variable} ${board.variable}`}>
      <body>
        <header className="brand">
          {/* Sans réseau, le routeur recharge la page et le service worker sert la dernière version gardée. */}
          <Link href="/" aria-label="na collabo, retour à nos tâches">
            <img src="/icon.svg" alt="" width={36} height={36} />
            <span className="brand-name">
              na collabo<span className="brand-dot">.</span>
            </span>
          </Link>
        </header>
        <main>{children}</main>
        <ServiceWorkerSetup />
      </body>
    </html>
  );
}
