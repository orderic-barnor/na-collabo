/**
 * File d'envoi sur l'appareil (IndexedDB) : ce qu'Annette envoie sans réseau y attend,
 * et le service worker (public/sw.js) l'envoie dès que le réseau revient.
 * Même base, même magasin que dans public/sw.js : les deux doivent rester d'accord.
 */
export const DB_NAME = "nos-taches";
export const STORE = "envois";
export const CHANNEL = "envois";
export const SYNC_TAG = "envois";

export type OutboxItem = {
  clientId: string;
  createdAt: string;
  /** Le jour (Paris) où l'envoi a été écrit. */
  day: string;
  /** pending : attend le réseau · failed : refusé pour de bon (le texte reste lisible pour le recopier). */
  state: "pending" | "failed";
  error?: string;
  /** La session a expiré : il faut se reconnecter pour que ça parte. */
  needsLogin?: boolean;
} & (
  | { kind: "task"; projectId: string; projectName: string; title: string; details: string; dueDate: string }
  | { kind: "comment"; issueId: string; issueTitle: string; text: string }
);

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: "clientId" });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(STORE, mode);
    const req = fn(tx.objectStore(STORE));
    tx.oncomplete = () => {
      db.close();
      resolve(req.result);
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
}

export async function listOutbox(): Promise<OutboxItem[]> {
  if (typeof indexedDB === "undefined") return [];
  const all = await run<OutboxItem[]>("readonly", (s) => s.getAll() as IDBRequest<OutboxItem[]>);
  return all.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function addToOutbox(item: OutboxItem) {
  await run("readwrite", (s) => s.put(item));
  changed();
  await requestFlush();
}

export async function removeFromOutbox(clientId: string) {
  await run("readwrite", (s) => s.delete(clientId));
  changed();
}

/** Prévient les autres onglets et composants que la file a bougé. */
function changed() {
  try {
    const bc = new BroadcastChannel(CHANNEL);
    bc.postMessage({ type: "changed" });
    bc.close();
  } catch {}
  window.dispatchEvent(new Event(CHANNEL));
}

/**
 * Demande au service worker d'envoyer ce qui attend, et (Android/Chrome) de s'en charger
 * même si l'app est fermée quand le réseau revient.
 */
export async function requestFlush() {
  if (!("serviceWorker" in navigator)) return;
  const reg = await navigator.serviceWorker.getRegistration();
  if (!reg) return;
  const sw = reg.active ?? reg.waiting ?? reg.installing;
  sw?.postMessage({ type: "flush" });
  try {
    await (reg as ServiceWorkerRegistration & { sync?: { register(tag: string): Promise<void> } }).sync?.register(SYNC_TAG);
  } catch {}
}

/** Une coupure réseau (et pas une erreur de l'app) : l'envoi peut être gardé pour plus tard. */
export const isNetworkError = (e: unknown) => e instanceof TypeError;

export const newClientId = () => crypto.randomUUID();
