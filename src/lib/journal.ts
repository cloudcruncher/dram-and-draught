export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  name: string;
  type: 'whisky' | 'beer';
  /** "d:<id>" distillery, "b:<id>" brewery, or '' */
  placeRef: string;
  placeText: string;
  rating: number;
  flavours: string[];
  notes: string;
  photos: Blob[];
  created: number;
}

export interface ExportedEntry extends Omit<JournalEntry, 'photos'> {
  photos: string[]; // data URLs
}

const DB = 'dd-journal';
const STORE = 'entries';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(STORE, { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function run<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction(STORE, mode);
      const req = fn(tx.objectStore(STORE));
      tx.oncomplete = () => resolve(req.result);
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}

export async function listEntries(): Promise<JournalEntry[]> {
  const all = await run('readonly', (s) => s.getAll() as IDBRequest<JournalEntry[]>);
  return all.sort((a, b) => b.date.localeCompare(a.date) || b.created - a.created);
}

export async function saveEntry(e: JournalEntry): Promise<void> {
  await run('readwrite', (s) => s.put(e));
}

export async function deleteEntry(id: string): Promise<void> {
  await run('readwrite', (s) => s.delete(id));
}

export function newId(): string {
  return crypto.randomUUID ? crypto.randomUUID() : `e${Date.now()}${Math.random().toString(36).slice(2)}`;
}

/** Compress an image to max 1280px long edge, JPEG q0.8. */
export async function compressImage(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const w = Math.max(1, Math.round(bmp.width * scale));
  const h = Math.max(1, Math.round(bmp.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bmp, 0, 0, w, h);
  bmp.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Compression failed'))), 'image/jpeg', 0.8),
  );
}

function blobToDataUrl(b: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(b);
  });
}

export const MAX_IMPORT_BYTES = 20 * 1024 * 1024;
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;

async function dataUrlToBlob(u: string): Promise<Blob> {
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]*={0,2})$/.exec(u);
  if (!m) throw new Error('Bad photo data');
  if (m[2]!.length > Math.ceil((MAX_PHOTO_BYTES * 4) / 3) + 4) throw new Error('Photo too large');
  const bin = atob(m[2]!);
  if (bin.length > MAX_PHOTO_BYTES) throw new Error('Photo too large');
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: m[1]! });
}

export async function exportAll(): Promise<string> {
  const entries = await listEntries();
  const out: ExportedEntry[] = [];
  for (const e of entries) out.push({ ...e, photos: await Promise.all(e.photos.map(blobToDataUrl)) });
  return JSON.stringify({ app: 'dram-and-draught', version: 1, entries: out }, null, 2);
}

const str = (v: unknown, max = 5000): string => (typeof v === 'string' ? v.slice(0, max) : '');

/** Import entries from an export; returns number imported. Existing ids are overwritten. */
export async function importAll(text: string): Promise<number> {
  if (text.length > MAX_IMPORT_BYTES) throw new Error('File too large');
  const data = JSON.parse(text) as { entries?: unknown };
  if (!data || !Array.isArray(data.entries)) throw new Error('Not a Dram & Draught export');
  let n = 0;
  for (const raw of data.entries as Record<string, unknown>[]) {
    if (!raw || typeof raw !== 'object') continue;
    const photos: Blob[] = [];
    if (Array.isArray(raw.photos)) {
      for (const p of raw.photos.slice(0, 3)) {
        try {
          photos.push(await dataUrlToBlob(String(p)));
        } catch {
          /* skip bad photo */
        }
      }
    }
    const rating = Number(raw.rating);
    const entry: JournalEntry = {
      id: /^[\w-]{1,100}$/.test(str(raw.id, 101)) ? str(raw.id, 101) : newId(),
      date: /^\d{4}-\d{2}-\d{2}$/.test(str(raw.date, 10)) ? str(raw.date, 10) : new Date().toISOString().slice(0, 10),
      name: str(raw.name, 200).trim() || 'Untitled',
      type: raw.type === 'beer' ? 'beer' : 'whisky',
      placeRef: /^[db]:[\w-]{1,60}$/.test(str(raw.placeRef, 70)) ? str(raw.placeRef, 70) : '',
      placeText: str(raw.placeText, 200),
      rating: rating >= 1 && rating <= 5 ? Math.round(rating) : 3,
      flavours: Array.isArray(raw.flavours) ? raw.flavours.filter((f): f is string => typeof f === 'string').slice(0, 12).map((f) => f.slice(0, 40)) : [],
      notes: str(raw.notes),
      photos,
      created: typeof raw.created === 'number' ? raw.created : Date.now(),
    };
    await saveEntry(entry);
    n++;
  }
  return n;
}
