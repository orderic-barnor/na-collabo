import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createHmac, timingSafeEqual } from "crypto";

/**
 * Auth minimaliste par code d'accès.
 * Le cookie contient une signature HMAC(SESSION_SECRET, ACCESS_CODE) :
 *  - impossible à fabriquer sans connaître le secret,
 *  - changer ACCESS_CODE déconnecte tout le monde (révocation gratuite).
 */
const COOKIE = "session";

function sessionToken() {
  return createHmac("sha256", process.env.SESSION_SECRET!).update(process.env.ACCESS_CODE!).digest("hex");
}

export function isValidCode(code: string) {
  const a = Buffer.from(code.trim());
  const b = Buffer.from(process.env.ACCESS_CODE!);
  // timingSafeEqual : la comparaison prend le même temps que le code soit bon ou non
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function openSession() {
  (await cookies()).set(COOKIE, sessionToken(), {
    httpOnly: true, // inaccessible au JavaScript de la page
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 90, // 90 jours
  });
}

export async function closeSession() {
  (await cookies()).delete(COOKIE);
}

/** N'accepte qu'un chemin interne ("/tache/x"), jamais "//site.com" ni une URL externe. */
export function safeNext(next: unknown): string {
  const s = typeof next === "string" ? next : "";
  return s.startsWith("/") && !s.startsWith("//") && !s.startsWith("/\\") ? s : "/";
}

/** Vrai si la personne est connectée (sans rediriger). */
export async function isAuthed() {
  return (await cookies()).get(COOKIE)?.value === sessionToken();
}

/**
 * À appeler en tête de CHAQUE page et CHAQUE server action.
 * `from` = la page où revenir après connexion (le brouillon en cours y est conservé).
 */
export async function requireAuth(from = "/") {
  const value = (await cookies()).get(COOKIE)?.value;
  if (value !== sessionToken()) {
    const next = safeNext(from);
    redirect(next === "/" ? "/login" : `/login?next=${encodeURIComponent(next)}`);
  }
}
