/**
 * Ce qu'Annette a déjà vu, retenu sur son appareil dans un petit cookie lisible par le serveur
 * (les pastilles « Nouveau » s'affichent donc sans clignotement).
 *
 *  - `depuis` : repère. Sur un appareil neuf, il part de 7 jours en arrière (ce qui a bougé cette
 *              semaine reste visible) ; « Tout marquer comme vu » le ramène à maintenant.
 *  - `vu`     : pour chaque tâche ouverte, le moment où elle l'a été.
 *              Format compact « clé:secondes,clé:secondes », la clé = 10 premiers caractères de l'ID.
 */
export const SEEN_COOKIE = "vu";
export const BASELINE_COOKIE = "depuis";
const MAX_ENTRIES = 150; // ≈ 3 Ko, sous la limite de 4 Ko d'un cookie
const MAX_AGE = 60 * 60 * 24 * 400; // la durée maximale qu'autorisent les navigateurs

export const seenKey = (issueId: string) => issueId.replace(/-/g, "").slice(0, 10);

export function parseSeen(raw: string | undefined): Map<string, number> {
  const map = new Map<string, number>();
  for (const part of (raw ?? "").split(",")) {
    const [k, v] = part.split(":");
    const n = Number(v);
    if (k && Number.isFinite(n)) map.set(k, n * 1000);
  }
  return map;
}

export function serializeSeen(map: Map<string, number>): string {
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_ENTRIES)
    .map(([k, ms]) => `${k}:${Math.floor(ms / 1000)}`)
    .join(",");
}

/* ---------- Côté navigateur ---------- */

function readCookie(name: string): string | undefined {
  return document.cookie
    .split("; ")
    .find((c) => c.startsWith(name + "="))
    ?.slice(name.length + 1);
}

function writeCookie(name: string, value: string) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${name}=${value}; Path=/; Max-Age=${MAX_AGE}; SameSite=Lax${secure}`;
}

/** Rattrapage d'un appareil neuf : les nouvelles de la dernière semaine. */
export const CATCH_UP_MS = 7 * 86_400_000;

/** Première visite sur cet appareil : seules les nouvelles des 7 derniers jours sont « Nouveau ». */
export function ensureBaseline() {
  if (!readCookie(BASELINE_COOKIE)) writeCookie(BASELINE_COOKIE, String(Math.floor((Date.now() - CATCH_UP_MS) / 1000)));
}

/** « Tout marquer comme vu » : plus rien d'antérieur à maintenant n'est « Nouveau ». Renvoie l'ancien repère. */
export function markAllSeen(): string | undefined {
  const previous = readCookie(BASELINE_COOKIE);
  writeCookie(BASELINE_COOKIE, String(Math.floor(Date.now() / 1000)));
  return previous;
}

/** Annule « Tout marquer comme vu » : l'ancien repère revient. */
export function restoreBaseline(previous: string | undefined) {
  writeCookie(BASELINE_COOKIE, previous ?? String(Math.floor((Date.now() - CATCH_UP_MS) / 1000)));
}

/** Annette a ouvert cette tâche : sa pastille « Nouveau » disparaît. */
export function markSeen(issueId: string) {
  ensureBaseline();
  const map = parseSeen(readCookie(SEEN_COOKIE));
  map.set(seenKey(issueId), Date.now());
  writeCookie(SEEN_COOKIE, serializeSeen(map));
}
