/* Nos tâches — service worker.
 * 1. Les pages déjà ouvertes et les fichiers de l'app restent lisibles sans réseau.
 * 2. Ce qu'Annette envoie sans réseau (file IndexedDB, voir lib/outbox.ts) part dès que le réseau revient.
 */
const VERSION = "v4";
const PAGES = `pages-${VERSION}`;
const STATIC = `static-${VERSION}`;
const OFFLINE_URL = "/hors-ligne";
const NAV_TIMEOUT_MS = 6000; // réseau très faible : au-delà, on montre la dernière version gardée

const DB_NAME = "nos-taches";
const STORE = "envois";
const CHANNEL = "envois";
const SYNC_TAG = "envois";

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(PAGES)
      .then((c) => c.add(new Request(OFFLINE_URL, { cache: "reload" })))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key !== PAGES && key !== STATIC) await caches.delete(key);
      await self.clients.claim();
    })()
  );
});

/* ---------- Lecture hors ligne ---------- */

const isStatic = (url) =>
  url.pathname.startsWith("/_next/static/") ||
  ["/icon.svg", "/icon1.png", "/apple-icon.png", "/icon-192.png", "/icon-512.png", "/manifest.webmanifest"].includes(url.pathname);

/** Pages gardées : accueil, nouvelle tâche, tâches. Jamais la connexion ni les routes d'envoi. */
const isKeptPage = (url) => url.pathname === "/" || url.pathname === "/nouvelle" || url.pathname.startsWith("/tache/");

/** Une page est rangée sous son seul chemin : « /?ok=… » ne doit pas rejouer l'annonce plus tard. */
const pageKey = (url) => new Request(new URL(url.pathname, url.origin).href);

/** Posée par les pages une fois leur contenu lu dans Linear (voir app/ui/Offline.tsx, KeptMark). */
const COMPLETE_MARK = "data-hors-ligne-ok";

async function keepPage(url, response) {
  if (!response.ok || response.redirected || response.type !== "basic") return;
  if (!(response.headers.get("content-type") || "").includes("text/html")) return;
  // La réponse part en 200 avant la lecture de Linear (écran de chargement) : sans la marque,
  // c'est une page en erreur, qui ne doit pas remplacer la bonne version gardée.
  const html = await response.text();
  if (!html.includes(COMPLETE_MARK)) return;
  const cache = await caches.open(PAGES);
  await cache.put(pageKey(url), new Response(html, { status: 200, headers: response.headers }));
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("timeout")), ms);
    promise.then(
      (v) => (clearTimeout(t), resolve(v)),
      (e) => (clearTimeout(t), reject(e))
    );
  });
}

async function navigate(event, url) {
  const network = fetch(event.request);
  if (isKeptPage(url) && !url.search) {
    event.waitUntil(network.then((r) => keepPage(url, r.clone())).catch(() => {}));
  }
  try {
    return await withTimeout(network, NAV_TIMEOUT_MS);
  } catch {
    const cache = await caches.open(PAGES);
    const kept = isKeptPage(url) ? await cache.match(pageKey(url)) : undefined;
    if (kept) return kept;
    // Réseau lent mais vivant : on attend finalement la réponse plutôt que d'afficher « hors ligne ».
    try {
      return await network;
    } catch {
      return (await cache.match(OFFLINE_URL)) || Response.error();
    }
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(STATIC);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok) cache.put(request, response.clone());
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;
  if (isStatic(url)) return event.respondWith(cacheFirst(request));
  if (request.mode === "navigate") return event.respondWith(navigate(event, url));
  // Le reste (données de navigation de Next) passe au réseau ; sans réseau, Next recharge la page
  // entière, que la règle « navigate » ci-dessus sert depuis la dernière version gardée.
});

/* ---------- Messages de l'app ---------- */

self.addEventListener("message", (event) => {
  const msg = event.data || {};
  if (msg.type === "flush") event.waitUntil(flush().catch(() => {}));
  if (msg.type === "warm" && Array.isArray(msg.urls)) event.waitUntil(warm(msg.urls));
  // Déconnexion : les pages gardées (qui montrent les tâches) quittent l'appareil.
  if (msg.type === "clear") event.waitUntil(caches.delete(PAGES).then(() => caches.open(PAGES)).then((c) => c.add(OFFLINE_URL)));
});

/** Garde d'avance les pages qu'Annette voudra peut-être ouvrir sans réseau (nouvelle tâche, tâches en cours). */
async function warm(urls) {
  for (const u of urls) {
    const url = new URL(u, self.location.origin);
    if (url.origin !== self.location.origin || !isKeptPage(url)) continue;
    try {
      const r = await fetch(url.href, { credentials: "same-origin" });
      if (!r.ok || r.redirected) continue;
      const html = await r.clone().text();
      if (!html.includes(COMPLETE_MARK)) continue;
      await keepPage(url, r);
      // Ses scripts et styles aussi : sans eux, la page gardée s'afficherait mais ses boutons ne répondraient pas.
      const assets = new Set(html.match(/\/_next\/static\/[^"'\s)\\]+/g) || []);
      const cache = await caches.open(STATIC);
      for (const a of assets) if (!(await cache.match(a))) await cacheFirst(new Request(a));
    } catch {
      return; // plus de réseau : on s'arrête là
    }
  }
}

/* ---------- File d'envoi ---------- */

function db() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: "clientId" });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function store(mode, fn) {
  const d = await db();
  return new Promise((resolve, reject) => {
    const tx = d.transaction(STORE, mode);
    const req = fn(tx.objectStore(STORE));
    tx.oncomplete = () => (d.close(), resolve(req.result));
    tx.onerror = () => (d.close(), reject(tx.error));
  });
}

function announce(data) {
  try {
    const bc = new BroadcastChannel(CHANNEL);
    bc.postMessage(data);
    bc.close();
  } catch {}
}

let flushing = null;

/** Envoie, dans l'ordre d'écriture, tout ce qui attend. Échoue s'il reste quelque chose à réessayer. */
function flush() {
  if (flushing) return flushing;
  flushing = (async () => {
    const items = ((await store("readonly", (s) => s.getAll())) || [])
      .filter((i) => i.state === "pending")
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    let sent = 0;
    let retry = false;
    for (const item of items) {
      const body =
        item.kind === "task"
          ? { kind: "task", clientId: item.clientId, projectId: item.projectId, title: item.title, details: item.details, dueDate: item.dueDate, day: item.day }
          : { kind: "comment", clientId: item.clientId, issueId: item.issueId, text: item.text };
      let res;
      try {
        res = await fetch("/api/envoi", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
          credentials: "same-origin",
        });
      } catch {
        retry = true; // toujours pas de réseau
        break;
      }
      if (res.ok) {
        await store("readwrite", (s) => s.delete(item.clientId));
        sent++;
        continue;
      }
      if (res.status === 401) {
        await store("readwrite", (s) => s.put({ ...item, needsLogin: true }));
        retry = true;
        break;
      }
      const data = await res.json().catch(() => ({}));
      if (data.permanent) {
        await store("readwrite", (s) => s.put({ ...item, state: "failed", error: data.error, needsLogin: false }));
      } else {
        retry = true; // Linear en panne : on réessaiera
        break;
      }
    }
    announce({ type: "flushed", sent });
    if (retry) throw new Error("À réessayer");
  })().finally(() => {
    flushing = null;
  });
  return flushing;
}

// Android / Chrome : le navigateur relance l'envoi au retour du réseau, même app fermée.
self.addEventListener("sync", (event) => {
  if (event.tag === SYNC_TAG) event.waitUntil(flush());
});
