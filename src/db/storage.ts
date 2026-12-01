import {
  Album,
  AppSettings,
  DEFAULT_ABOUT,
  DEFAULT_SETTINGS,
  LinkGallery,
  MediaItem,
  MultiAlbum,
  MultiAlbumEvent,
  PhotographerAbout,
  StorageStats,
  UploadedPhoto,
} from '../types/media.ts';

const DB_NAME = 'site2_zeno_vault_db';
const DB_VERSION = 3;

const STORE_ITEMS = 'items';
const STORE_ALBUMS = 'albums';
const STORE_MULTI_ALBUMS = 'multiAlbums';
const STORE_LINK_GALLERIES = 'linkGalleries';
const STORE_SETTINGS = 'settings';
const STORE_PHOTOS = 'photos';

interface StoredPhotoRecord extends UploadedPhoto {
  ownerKey: string;
}

export function itemOwnerKey(itemId: string): string {
  return `item:${itemId}`;
}

export function albumOwnerKey(albumId: string): string {
  return `album:${albumId}`;
}

export function eventOwnerKey(multiAlbumId: string, eventId: string): string {
  return `event:${multiAlbumId}:${eventId}`;
}

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_ITEMS)) {
        const items = db.createObjectStore(STORE_ITEMS, { keyPath: 'id' });
        items.createIndex('kind', 'kind', { unique: false });
        items.createIndex('createdAt', 'createdAt', { unique: false });
      }
      if (!db.objectStoreNames.contains(STORE_ALBUMS)) {
        db.createObjectStore(STORE_ALBUMS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_MULTI_ALBUMS)) {
        db.createObjectStore(STORE_MULTI_ALBUMS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_LINK_GALLERIES)) {
        db.createObjectStore(STORE_LINK_GALLERIES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_SETTINGS)) {
        db.createObjectStore(STORE_SETTINGS, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORE_PHOTOS)) {
        const photos = db.createObjectStore(STORE_PHOTOS, { keyPath: 'id' });
        photos.createIndex('ownerKey', 'ownerKey', { unique: false });
      }
    };
    req.onsuccess = () => {
      const db = req.result;
      db.onversionchange = () => {
        db.close();
        dbPromise = null;
      };
      db.onclose = () => {
        dbPromise = null;
      };
      resolve(db);
    };
    req.onerror = () => {
      dbPromise = null;
      reject(req.error ?? new Error('Failed to open IndexedDB'));
    };
  });
  return dbPromise;
}

function txPromise<T>(
  storeName: string,
  mode: IDBTransactionMode,
  fn: (store: IDBObjectStore) => IDBRequest<T>
): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const tx = db.transaction(storeName, mode);
        const store = tx.objectStore(storeName);
        const req = fn(store);
        let result: T;
        req.onsuccess = () => {
          result = req.result;
        };
        tx.oncomplete = () => resolve(result);
        tx.onerror = () =>
          reject(tx.error ?? new Error(`IndexedDB transaction failed on ${storeName}`));
        tx.onabort = () =>
          reject(tx.error ?? new Error(`IndexedDB transaction aborted on ${storeName}`));
      })
  );
}

function mergePhotos(
  ownerKey: string,
  legacyPhotos: UploadedPhoto[] | undefined,
  byOwner: Map<string, UploadedPhoto[]>
): UploadedPhoto[] {
  const stored = byOwner.get(ownerKey);
  if (!legacyPhotos || legacyPhotos.length === 0) {
    return stored ? [...stored] : [];
  }
  if (!stored || stored.length === 0) {
    return [...legacyPhotos];
  }
  const seen = new Set(stored.map((p) => p.id));
  const merged = [...stored];
  for (const p of legacyPhotos) {
    if (!seen.has(p.id)) merged.push(p);
  }
  return merged.sort((a, b) => a.createdAt - b.createdAt);
}

function stripItemPhotos(item: MediaItem): MediaItem {
  if (!item.photos || item.photos.length === 0) return item;
  const { photos: _ignored, ...rest } = item;
  return rest;
}

function stripAlbumPhotos(album: Album): Album {
  if (!album.photos || album.photos.length === 0) return album;
  const { photos: _ignored, ...rest } = album;
  return rest;
}

function stripMultiPhotos(multi: MultiAlbum): MultiAlbum {
  if (!multi.events?.some((ev) => ev.photos && ev.photos.length > 0)) return multi;
  return {
    ...multi,
    events: multi.events.map(({ photos: _ignored, ...evRest }) => evRest),
  };
}

/**
 * Loads items, albums, multi-albums, photos, and settings in one readonly transaction.
 * Merges legacy inline DB-v1 photos transparently with the dedicated photos store.
 */
export async function loadAllVaultData(): Promise<{
  items: MediaItem[];
  albums: Album[];
  multiAlbums: MultiAlbum[];
  settings: AppSettings;
}> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(
      [STORE_ITEMS, STORE_ALBUMS, STORE_MULTI_ALBUMS, STORE_PHOTOS, STORE_SETTINGS],
      'readonly'
    );
    const itemsReq = tx.objectStore(STORE_ITEMS).getAll();
    const albumsReq = tx.objectStore(STORE_ALBUMS).getAll();
    const multiReq = tx.objectStore(STORE_MULTI_ALBUMS).getAll();
    const photosReq = tx.objectStore(STORE_PHOTOS).getAll();
    const settingsReq = tx.objectStore(STORE_SETTINGS).get('app');

    tx.oncomplete = () => {
      const byOwner = new Map<string, UploadedPhoto[]>();
      const rawPhotos = (photosReq.result as StoredPhotoRecord[] | undefined) ?? [];
      for (const rec of rawPhotos) {
        const { ownerKey, ...photo } = rec;
        const list = byOwner.get(ownerKey);
        if (list) list.push(photo);
        else byOwner.set(ownerKey, [photo]);
      }
      for (const list of byOwner.values()) {
        list.sort((a, b) => a.createdAt - b.createdAt);
      }

      const items = ((itemsReq.result as MediaItem[] | undefined) ?? [])
        .map((it) => ({
          ...it,
          photos: mergePhotos(itemOwnerKey(it.id), it.photos, byOwner),
        }))
        .sort((a, b) => b.createdAt - a.createdAt);

      const albums = ((albumsReq.result as Album[] | undefined) ?? [])
        .map((alb) => ({
          ...alb,
          photos: mergePhotos(albumOwnerKey(alb.id), alb.photos, byOwner),
        }))
        .sort((a, b) => b.updatedAt - a.updatedAt);

      const multiAlbums = ((multiReq.result as MultiAlbum[] | undefined) ?? [])
        .map((m) => ({
          ...m,
          events: (m.events ?? []).map((ev) => ({
            ...ev,
            photos: mergePhotos(eventOwnerKey(m.id, ev.id), ev.photos, byOwner),
          })),
        }))
        .sort((a, b) => b.updatedAt - a.updatedAt);

      const settingsRow = settingsReq.result as { key: string; value: AppSettings } | undefined;
      const settings = settingsRow
        ? { ...DEFAULT_SETTINGS, ...settingsRow.value }
        : { ...DEFAULT_SETTINGS };

      resolve({ items, albums, multiAlbums, settings });
    };

    tx.onerror = () => reject(tx.error ?? new Error('Failed to load vault data'));
    tx.onabort = () => reject(tx.error ?? new Error('Load transaction aborted'));
  });
}

export async function getAllItems(): Promise<MediaItem[]> {
  return (await loadAllVaultData()).items;
}

export async function saveItem(item: MediaItem): Promise<void> {
  await txPromise(STORE_ITEMS, 'readwrite', (s) => s.put(stripItemPhotos(item)));
}

export async function deleteItem(id: string): Promise<void> {
  await Promise.all([
    txPromise(STORE_ITEMS, 'readwrite', (s) => s.delete(id)),
    deletePhotosByOwner(itemOwnerKey(id)),
  ]);
}

export async function getAllAlbums(): Promise<Album[]> {
  return (await loadAllVaultData()).albums;
}

export async function saveAlbum(album: Album): Promise<void> {
  await txPromise(STORE_ALBUMS, 'readwrite', (s) => s.put(stripAlbumPhotos(album)));
}

export async function deleteAlbum(id: string): Promise<void> {
  await Promise.all([
    txPromise(STORE_ALBUMS, 'readwrite', (s) => s.delete(id)),
    deletePhotosByOwner(albumOwnerKey(id)),
  ]);
}

export async function getAllMultiAlbums(): Promise<MultiAlbum[]> {
  return (await loadAllVaultData()).multiAlbums;
}

export async function saveMultiAlbum(multiAlbum: MultiAlbum): Promise<void> {
  await txPromise(STORE_MULTI_ALBUMS, 'readwrite', (s) => s.put(stripMultiPhotos(multiAlbum)));
}

export async function deleteMultiAlbum(id: string, eventIds: string[] = []): Promise<void> {
  await Promise.all([
    txPromise(STORE_MULTI_ALBUMS, 'readwrite', (s) => s.delete(id)),
    ...eventIds.map((evId) => deletePhotosByOwner(eventOwnerKey(id, evId))),
  ]);
}

/**
 * Writes photos in chunked single-transaction batches to keep large uploads fast and non-blocking.
 */
export async function savePhotoBatch(
  ownerKey: string,
  photos: UploadedPhoto[],
  onProgress?: (savedCount: number) => void
): Promise<void> {
  if (photos.length === 0) return;
  const db = await openDb();
  const CHUNK_SIZE = 20;
  let saved = 0;

  for (let start = 0; start < photos.length; start += CHUNK_SIZE) {
    const chunk = photos.slice(start, start + CHUNK_SIZE);
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_PHOTOS, 'readwrite');
      const store = tx.objectStore(STORE_PHOTOS);
      for (const photo of chunk) {
        const record: StoredPhotoRecord = { ...photo, ownerKey };
        store.put(record);
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error ?? new Error('Failed to save photo batch'));
      tx.onabort = () => reject(tx.error ?? new Error('Photo batch aborted'));
    });
    saved += chunk.length;
    onProgress?.(saved);
    if (start + CHUNK_SIZE < photos.length) {
      await new Promise((r) => setTimeout(r, 0));
    }
  }
}

export async function updatePhotoThumbs(
  updates: { id: string; thumbBlob: Blob }[]
): Promise<void> {
  if (updates.length === 0) return;
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_PHOTOS, 'readwrite');
    const store = tx.objectStore(STORE_PHOTOS);
    for (const { id, thumbBlob } of updates) {
      const getReq = store.get(id);
      getReq.onsuccess = () => {
        const existing = getReq.result as StoredPhotoRecord | undefined;
        if (existing) {
          store.put({ ...existing, thumbBlob });
        }
      };
    }
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to update thumbnails'));
    tx.onabort = () => reject(tx.error ?? new Error('Thumbnail update aborted'));
  });
}

export async function deletePhotoById(id: string): Promise<void> {
  await txPromise(STORE_PHOTOS, 'readwrite', (s) => s.delete(id));
}

export async function deletePhotosByOwner(ownerKey: string): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_PHOTOS, 'readwrite');
    const index = tx.objectStore(STORE_PHOTOS).index('ownerKey');
    const cursorReq = index.openKeyCursor(IDBKeyRange.only(ownerKey));
    cursorReq.onsuccess = () => {
      const cursor = cursorReq.result;
      if (cursor) {
        tx.objectStore(STORE_PHOTOS).delete(cursor.primaryKey);
        cursor.continue();
      }
    };
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to delete owner photos'));
    tx.onabort = () => reject(tx.error ?? new Error('Delete owner photos aborted'));
  });
}

export async function getPhotosByOwner(ownerKey: string): Promise<UploadedPhoto[]> {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_PHOTOS, 'readonly');
    const index = tx.objectStore(STORE_PHOTOS).index('ownerKey');
    const req = index.getAll(IDBKeyRange.only(ownerKey));
    req.onsuccess = () => {
      const list = ((req.result as StoredPhotoRecord[] | undefined) ?? [])
        .map(({ ownerKey: _owner, ...photo }) => photo)
        .sort((a, b) => a.createdAt - b.createdAt);
      resolve(list);
    };
    req.onerror = () => reject(req.error ?? new Error('Failed to load owner photos'));
  });
}

export async function getAllLinkGalleries(): Promise<LinkGallery[]> {
  const rows = await txPromise<LinkGallery[]>(STORE_LINK_GALLERIES, 'readonly', (s) =>
    s.getAll()
  );
  return (rows ?? []).sort((a, b) => b.updatedAt - a.updatedAt);
}

export async function saveLinkGallery(gallery: LinkGallery): Promise<void> {
  await txPromise(STORE_LINK_GALLERIES, 'readwrite', (s) => s.put(gallery));
}

export async function deleteLinkGallery(id: string): Promise<void> {
  await txPromise(STORE_LINK_GALLERIES, 'readwrite', (s) => s.delete(id));
}

export async function getAbout(): Promise<PhotographerAbout> {
  const row = await txPromise<{ key: string; value: PhotographerAbout } | undefined>(
    STORE_SETTINGS,
    'readonly',
    (s) => s.get('about')
  );
  return row ? { ...DEFAULT_ABOUT, ...row.value } : { ...DEFAULT_ABOUT };
}

export async function saveAbout(about: PhotographerAbout): Promise<void> {
  await txPromise(STORE_SETTINGS, 'readwrite', (s) =>
    s.put({ key: 'about', value: about })
  );
}

export async function getSettings(): Promise<AppSettings> {
  const row = await txPromise<{ key: string; value: AppSettings } | undefined>(
    STORE_SETTINGS,
    'readonly',
    (s) => s.get('app')
  );
  return row ? { ...DEFAULT_SETTINGS, ...row.value } : { ...DEFAULT_SETTINGS };
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  await txPromise(STORE_SETTINGS, 'readwrite', (s) =>
    s.put({ key: 'app', value: settings })
  );
}

export async function clearAllVaultData(): Promise<void> {
  const db = await openDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(
      [STORE_ITEMS, STORE_ALBUMS, STORE_MULTI_ALBUMS, STORE_LINK_GALLERIES, STORE_PHOTOS],
      'readwrite'
    );
    tx.objectStore(STORE_ITEMS).clear();
    tx.objectStore(STORE_ALBUMS).clear();
    tx.objectStore(STORE_MULTI_ALBUMS).clear();
    tx.objectStore(STORE_LINK_GALLERIES).clear();
    tx.objectStore(STORE_PHOTOS).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error ?? new Error('Failed to clear data'));
  });
}

export function computeStats(
  items: MediaItem[],
  albums: Album[],
  multiAlbums: MultiAlbum[]
): StorageStats {
  const itemBytes = items.reduce(
    (sum, item) =>
      sum +
      (item.blob?.size ?? item.fileSize ?? 0) +
      (item.photos ?? []).reduce((ps, p) => ps + p.size, 0),
    0
  );
  const albumBytes = albums.reduce(
    (sum, a) =>
      sum +
      (a.posterBlob?.size ?? 0) +
      (a.photos ?? []).reduce((ps, p) => ps + p.size, 0),
    0
  );
  const multiBytes = multiAlbums.reduce(
    (sum, m) =>
      sum +
      (m.posterBlob?.size ?? 0) +
      (m.events ?? []).reduce(
        (es, ev) =>
          es +
          (ev.posterBlob?.size ?? 0) +
          (ev.photos ?? []).reduce((ps, p) => ps + p.size, 0),
        0
      ),
    0
  );
  const totalBytes = itemBytes + albumBytes + multiBytes;
  const favoriteCount =
    items.filter((i) => i.favorite).length +
    albums.filter((a) => a.favorite).length +
    multiAlbums.filter((m) => m.favorite).length +
    multiAlbums.reduce((c, m) => c + (m.events ?? []).filter((e) => e.favorite).length, 0);
  return {
    itemCount: items.length,
    albumCount: albums.length,
    multiAlbumCount: multiAlbums.length,
    favoriteCount,
    totalBytes,
  };
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(reader.error ?? new Error('Failed to encode file'));
    reader.readAsDataURL(blob);
  });
}

function dataUrlToBlob(dataUrl: string, fallbackMime: string): Blob {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header?.match(/data:([^;]+)/);
  const mime = mimeMatch?.[1] || fallbackMime || 'application/octet-stream';
  const binary = atob(base64 ?? '');
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

interface SerializedPhoto extends Omit<UploadedPhoto, 'blob' | 'thumbBlob'> {
  blobDataUrl: string;
}

interface SerializedItem extends Omit<MediaItem, 'blob' | 'photos'> {
  blobDataUrl?: string;
  photos?: SerializedPhoto[];
}

interface SerializedAlbum extends Omit<Album, 'posterBlob' | 'photos'> {
  posterDataUrl?: string;
  photos?: SerializedPhoto[];
}

interface SerializedMultiAlbumEvent extends Omit<MultiAlbumEvent, 'posterBlob' | 'photos'> {
  posterDataUrl?: string;
  photos?: SerializedPhoto[];
}

interface SerializedMultiAlbum extends Omit<MultiAlbum, 'posterBlob' | 'events'> {
  posterDataUrl?: string;
  events?: SerializedMultiAlbumEvent[];
}

export interface VaultBackupPayload {
  version: 1;
  exportedAt: number;
  items: SerializedItem[];
  albums: SerializedAlbum[];
  multiAlbums: SerializedMultiAlbum[];
  settings: AppSettings;
}

async function serializePhotos(photos?: UploadedPhoto[]): Promise<SerializedPhoto[] | undefined> {
  if (!photos || photos.length === 0) return undefined;
  return Promise.all(
    photos.map(async ({ blob, thumbBlob: _thumb, ...rest }) => ({
      ...rest,
      blobDataUrl: blob ? await blobToBase64(blob) : rest.url || '',
    }))
  );
}

function restorePhotos(photos?: SerializedPhoto[]): UploadedPhoto[] | undefined {
  if (!photos || photos.length === 0) return undefined;
  return photos.map(({ blobDataUrl, ...rest }) => ({
    ...rest,
    blob: dataUrlToBlob(blobDataUrl, rest.mimeType || 'image/jpeg'),
  }));
}

export async function exportVaultBackup(
  items: MediaItem[],
  albums: Album[],
  multiAlbums: MultiAlbum[],
  settings: AppSettings
): Promise<string> {
  const serializedItems: SerializedItem[] = await Promise.all(
    items.map(async ({ blob, photos, ...rest }) => ({
      ...rest,
      blobDataUrl: blob ? await blobToBase64(blob) : undefined,
      photos: await serializePhotos(photos),
    }))
  );
  const serializedAlbums: SerializedAlbum[] = await Promise.all(
    albums.map(async ({ posterBlob, photos, ...rest }) => ({
      ...rest,
      posterDataUrl: posterBlob ? await blobToBase64(posterBlob) : undefined,
      photos: await serializePhotos(photos),
    }))
  );
  const serializedMulti: SerializedMultiAlbum[] = await Promise.all(
    multiAlbums.map(async ({ posterBlob, events, ...rest }) => {
      const posterDataUrl = posterBlob ? await blobToBase64(posterBlob) : undefined;
      const serializedEvents: SerializedMultiAlbumEvent[] | undefined = events
        ? await Promise.all(
            events.map(async ({ posterBlob: evBlob, photos: evPhotos, ...evRest }) => ({
              ...evRest,
              posterDataUrl: evBlob ? await blobToBase64(evBlob) : undefined,
              photos: await serializePhotos(evPhotos),
            }))
          )
        : undefined;
      return { ...rest, posterDataUrl, events: serializedEvents };
    })
  );
  const payload: VaultBackupPayload = {
    version: 1,
    exportedAt: Date.now(),
    items: serializedItems,
    albums: serializedAlbums,
    multiAlbums: serializedMulti,
    settings,
  };
  return JSON.stringify(payload, null, 2);
}

export async function importVaultBackup(rawJson: string): Promise<{
  items: number;
  albums: number;
  multiAlbums: number;
}> {
  const parsed = JSON.parse(rawJson) as Partial<VaultBackupPayload>;
  if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.items)) {
    throw new Error('Invalid backup file format.');
  }
  const albums = Array.isArray(parsed.albums) ? parsed.albums : [];
  const multiAlbums = Array.isArray(parsed.multiAlbums) ? parsed.multiAlbums : [];

  for (const rawItem of parsed.items) {
    const { blobDataUrl, photos, ...rest } = rawItem;
    const restored = restorePhotos(photos) ?? [];
    const item: MediaItem = {
      ...rest,
      blob: blobDataUrl ? dataUrlToBlob(blobDataUrl, rest.mimeType) : undefined,
    };
    await saveItem(item);
    if (restored.length > 0) {
      await savePhotoBatch(itemOwnerKey(item.id), restored);
    }
  }
  for (const rawAlb of albums) {
    const { posterDataUrl, photos, ...rest } = rawAlb;
    const restored = restorePhotos(photos) ?? [];
    const album: Album = {
      ...rest,
      posterBlob: posterDataUrl
        ? dataUrlToBlob(posterDataUrl, rest.posterMimeType || 'image/jpeg')
        : undefined,
    };
    await saveAlbum(album);
    if (restored.length > 0) {
      await savePhotoBatch(albumOwnerKey(album.id), restored);
    }
  }
  for (const rawMulti of multiAlbums) {
    const { posterDataUrl, events, ...rest } = rawMulti;
    const restoredEvents: MultiAlbumEvent[] | undefined = events
      ? events.map(({ posterDataUrl: evUrl, photos: _evPhotos, ...evRest }) => ({
          ...evRest,
          posterBlob: evUrl
            ? dataUrlToBlob(evUrl, evRest.posterMimeType || 'image/jpeg')
            : undefined,
        }))
      : undefined;
    const multi: MultiAlbum = {
      ...rest,
      posterBlob: posterDataUrl
        ? dataUrlToBlob(posterDataUrl, rest.posterMimeType || 'image/jpeg')
        : undefined,
      events: restoredEvents,
    };
    await saveMultiAlbum(multi);
    if (events) {
      for (const rawEv of events) {
        const restored = restorePhotos(rawEv.photos) ?? [];
        if (restored.length > 0) {
          await savePhotoBatch(eventOwnerKey(multi.id, rawEv.id), restored);
        }
      }
    }
  }
  if (parsed.settings) {
    await saveSettings({ ...DEFAULT_SETTINGS, ...parsed.settings });
  }
  return {
    items: parsed.items.length,
    albums: albums.length,
    multiAlbums: multiAlbums.length,
  };
}
