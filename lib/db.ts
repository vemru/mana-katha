export type StoryStatus = "raw_saved" | "ai_ready" | "ai_failed";

export interface SavedStory {
  cardId: string;
  /** Original audio blobs, one per ~27s chapter, in order. Saved BEFORE any AI call. */
  chapters: Blob[];
  mimeType: string;
  createdAt: number;
  durationMs: number;
  /** True when the saved audio may be silent/too short (audio is still kept). */
  audioWarning?: "silent" | "too_short";
  status: StoryStatus;
  transcript: string | null;
  /** True when transcript came from the no-key mock, not a real AI call. */
  mockTranscript: boolean;
  error: string | null;
}

const DB_NAME = "mana-katha-prototype";
const STORE = "stories";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(STORE, { keyPath: "cardId" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function tx<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const req = run(t.objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    t.oncomplete = () => db.close();
  });
}

export function saveStory(story: SavedStory): Promise<IDBValidKey> {
  return tx("readwrite", (s) => s.put(story));
}

export function getStory(cardId: string): Promise<SavedStory | undefined> {
  return tx("readonly", (s) => s.get(cardId) as IDBRequest<SavedStory>);
}

export async function getAllStories(): Promise<SavedStory[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const req = db.transaction(STORE, "readonly").objectStore(STORE).getAll() as IDBRequest<SavedStory[]>;
    req.onsuccess = () => {
      db.close();
      resolve(req.result ?? []);
    };
    req.onerror = () => {
      db.close();
      reject(req.error);
    };
  });
}
