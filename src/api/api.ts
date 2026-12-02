import {
  Album,
  AppSettings,
  DEFAULT_ABOUT,
  DEFAULT_SETTINGS,
  LinkGallery,
  MediaItem,
  MultiAlbum,
  PhotoCountsReport,
  PhotographerAbout,
  UploadedPhoto,
} from '../types/media.ts';
import {
  clearAllVaultData,
  deleteAlbum,
  deleteItem,
  deleteLinkGallery,
  deleteMultiAlbum,
  deletePhotoById,
  getAbout,
  getAllLinkGalleries,
  loadAllVaultData,
  saveAbout,
  saveAlbum,
  saveItem,
  saveLinkGallery,
  saveMultiAlbum,
  saveSettings,
} from '../db/storage.ts';
import { blobUrlCache, downloadBlob } from '../utils/format.ts';
import { generateFastThumbnail, optimizeCoverImage } from '../utils/image.ts';

export const SITE2_LS_PREFIX = 'site2_';
export const SITE2_BROADCAST_CHANNEL = 'site2_zeno_sync_channel';
const DEFAULT_SYNC_SITE_URL = 'https://sync.zenogallery.in';
let cachedPublicGalleryUrl = '';

export function setPublicGallerySettingsUrl(customUrl?: string): void {
  cachedPublicGalleryUrl = (customUrl ?? '').trim();
}

function isLegacyExternalHost(candidate: string): boolean {
  try {
    const u = new URL(candidate);
    const host = u.hostname.toLowerCase();
    return host === 'zenogallery.in' || host === 'www.zenogallery.in';
  } catch {
    return true;
  }
}

/**
 * Resolves the public share base URL for THIS isolated site2 project:
 * Priority: customUrl -> siteSettings.publicGalleryUrl -> VITE_PUBLIC_GALLERY_URL -> 'https://sync.zenogallery.in'.
 */
export function getPublicGalleryBaseUrl(customUrl?: string): string {
  const envUrl =
    ((import.meta as { env?: Record<string, string> }).env?.VITE_PUBLIC_GALLERY_URL ?? '').trim();
  const candidates = [customUrl?.trim() || '', cachedPublicGalleryUrl, envUrl];
  for (const raw of candidates) {
    if (!raw) continue;
    const normalized = raw.replace(/\/+$/, '');
    if (!isLegacyExternalHost(normalized)) {
      return normalized;
    }
  }
  return DEFAULT_SYNC_SITE_URL;
}

export function buildPublicSiteUrl(
  params?: Record<string, string>,
  customUrl?: string
): string {
  const url = new URL(`${getPublicGalleryBaseUrl(customUrl)}/`);
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      if (v) url.searchParams.set(k, v);
    }
  }
  return url.toString();
}

export function getPublicAlbumShareUrl(
  albumId: string,
  albums?: Album[],
  customUrl?: string
): string {
  const canonicalId = albums
    ? findCanonicalAlbum(albums, albumId)?.id ?? albumId
    : albumId;
  return `${getPublicGalleryBaseUrl(customUrl)}/#album-${encodeURIComponent(canonicalId)}`;
}

export const getAlbumShareUrl = getPublicAlbumShareUrl;

export function getPublicLinkGalleryShareUrl(slug: string, customUrl?: string): string {
  return `${getPublicGalleryBaseUrl(customUrl)}/#share-${encodeURIComponent(slug)}`;
}

export function buildR2ImageUrl(key: string): string {
  const cleanKey = key.replace(/^\/+/, '');
  return `/api/images?key=${cleanKey}`;
}

function resolveApiBase(): string {
  const configured =
    ((import.meta as { env?: Record<string, string> }).env?.VITE_API_BASE ?? '').trim();
  const base = (configured || (typeof window !== 'undefined' ? window.location.origin : '')).replace(
    /\/+$/,
    ''
  );
  if (base && isLegacyExternalHost(base)) {
    throw new Error('Blocked legacy zenogallery.in API access from site2 workspace');
  }
  return base;
}

let workerProbePromise: Promise<boolean> | null = null;
let workerActive = false;

export async function isWorkerBackendActive(): Promise<boolean> {
  if (workerProbePromise) return workerProbePromise;
  workerProbePromise = (async () => {
    try {
      const res = await fetch(`${resolveApiBase()}/api/health`, {
        method: 'GET',
        cache: 'no-store',
      });
      if (!res.ok) return false;
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) return false;
      const data = (await res.json()) as { ok?: boolean; worker?: string };
      workerActive = Boolean(data.ok && data.worker === 'zeno-gallery-site2');
      return workerActive;
    } catch {
      workerActive = false;
      return false;
    }
  })();
  return workerProbePromise;
}

export function getWorkerActiveSync(): boolean {
  return workerActive;
}

export function notifySite2Sync(reason: string): void {
  if (typeof BroadcastChannel === 'undefined') return;
  try {
    const ch = new BroadcastChannel(SITE2_BROADCAST_CHANNEL);
    ch.postMessage({ source: 'site2', reason, at: Date.now() });
    ch.close();
  } catch {
    // ignore
  }
}

export function subscribeSite2Sync(onUpdate: (reason: string) => void): () => void {
  if (typeof BroadcastChannel === 'undefined') return () => {};
  try {
    const ch = new BroadcastChannel(SITE2_BROADCAST_CHANNEL);
    ch.onmessage = (ev) => {
      const data = ev.data as { source?: string; reason?: string } | undefined;
      if (data?.source === 'site2') {
        onUpdate(data.reason || 'sync');
      }
    };
    return () => ch.close();
  } catch {
    return () => {};
  }
}

async function fetchJsonNoStore<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${resolveApiBase()}${path}`, {
    ...init,
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
  });
  if (!res.ok) {
    throw new Error(`API error ${res.status} on ${path}`);
  }
  return (await res.json()) as T;
}

/**
 * Resolves an album by canonical ID or any configured alias ID.
 */
export function findCanonicalAlbum(albums: Album[], targetId: string): Album | undefined {
  if (!targetId) return undefined;
  const clean = targetId.trim();
  const exact = albums.find((a) => a.id === clean);
  if (exact) return exact;
  return albums.find((a) =>
    (a.aliasIds ?? []).some((alias) => alias.trim().toLowerCase() === clean.toLowerCase())
  );
}

/**
 * Fetches lightweight startup metadata (no startup photo dump, no stale localStorage flash).
 */
export async function fetchInitialVaultState(): Promise<{
  usingWorker: boolean;
  items: MediaItem[];
  albums: Album[];
  multiAlbums: MultiAlbum[];
  linkGalleries: LinkGallery[];
  about: PhotographerAbout;
  settings: AppSettings;
}> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    const [local, linkGalleries, about] = await Promise.all([
      loadAllVaultData(),
      getAllLinkGalleries(),
      getAbout(),
    ]);
    setPublicGallerySettingsUrl(local.settings.publicGalleryUrl);
    return {
      usingWorker: false,
      items: local.items.map((it) => ({
        ...it,
        showOnMainSite: it.showOnMainSite !== false,
        realPhotoCount: it.photos?.length ?? it.realPhotoCount ?? 0,
        photosLoaded: true,
      })),
      albums: local.albums,
      multiAlbums: local.multiAlbums,
      linkGalleries,
      about,
      settings: local.settings,
    };
  }

  const [events, albums, linkGalleries, aboutRaw, settingsRaw, multiRaw] = await Promise.all([
    fetchJsonNoStore<MediaItem[]>('/api/db/events'),
    fetchJsonNoStore<Album[]>('/api/db/albums'),
    fetchJsonNoStore<LinkGallery[]>('/api/db/link-galleries'),
    fetchJsonNoStore<Partial<PhotographerAbout>>('/api/db/about'),
    fetchJsonNoStore<Partial<AppSettings>>('/api/db/settings'),
    fetchJsonNoStore<MultiAlbum[] | Record<string, unknown>>('/api/db/site-content?key=multi_albums'),
  ]);

  const mergedSettings = { ...DEFAULT_SETTINGS, ...settingsRaw };
  setPublicGallerySettingsUrl(mergedSettings.publicGalleryUrl);

  return {
    usingWorker: true,
    items: events.map((ev) => ({
      ...ev,
      tags: Array.isArray(ev.tags) ? ev.tags : [],
      albumIds: ev.albumId ? [ev.albumId] : [],
      showOnMainSite: ev.showOnMainSite !== false,
      photos: [],
      photosLoaded: false,
    })),
    albums: albums.map((a) => ({
      ...a,
      photos: [],
      photosLoaded: false,
      realPhotoCount: a.realPhotoCount ?? 0,
    })),
    multiAlbums: (Array.isArray(multiRaw) ? multiRaw : []).map((m) => ({
      ...m,
      events: (m.events ?? []).map((ev) => ({
        ...ev,
        photos: [],
        photosLoaded: false,
        realPhotoCount: ev.realPhotoCount ?? 0,
      })),
    })),
    linkGalleries,
    about: { ...DEFAULT_ABOUT, ...aboutRaw },
    settings: mergedSettings,
  };
}

export async function fetchSyncVersion(): Promise<number> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) return 0;
  try {
    const res = await fetchJsonNoStore<{ version?: number }>('/api/db/sync-version');
    return Number(res.version ?? 0);
  } catch {
    return 0;
  }
}

/**
 * Lazy-loads photos strictly for a single event from D1 (`GET /api/db/photos?eventId=...`).
 */
export async function fetchEventPhotosLazy(eventId: string): Promise<UploadedPhoto[]> {
  if (!eventId) return [];
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) return [];
  return fetchJsonNoStore<UploadedPhoto[]>(
    `/api/db/photos?eventId=${encodeURIComponent(eventId)}`
  );
}

/**
 * Fetches ONLY Total Photo Count & Event-wise counts for Admin "All Photos" tab (zero thumbnails).
 */
export async function fetchPhotoCountsReport(): Promise<PhotoCountsReport> {
  const hasWorker = await isWorkerBackendActive();
  if (hasWorker) {
    return fetchJsonNoStore<PhotoCountsReport>('/api/db/photos/counts');
  }
  const local = await loadAllVaultData();
  const events = local.items.map((it) => ({
    id: it.id,
    title: it.title,
    albumId: it.albumId ?? it.albumIds[0] ?? '',
    showOnMainSite: it.showOnMainSite !== false,
    realPhotoCount: it.photos?.length ?? it.realPhotoCount ?? 0,
  }));
  return {
    totalCount: events.reduce((s, e) => s + e.realPhotoCount, 0),
    events,
  };
}

/**
 * Optimizes Event Cover, Album Cover, Hero Poster, or Brand Logo in browser
 * and uploads directly to R2 (`site2/covers/...`).
 */
export async function uploadOptimizedCover(
  blob: Blob,
  fileName: string,
  maxEdge = 1600
): Promise<{
  optimizedBlob: Blob;
  mimeType: string;
  key?: string;
  url?: string;
}> {
  const { blob: optimizedBlob, mimeType } = await optimizeCoverImage(blob, maxEdge, 0.84);
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    return { optimizedBlob, mimeType };
  }
  const form = new FormData();
  form.append('folder', 'covers');
  form.append('fileName', fileName);
  form.append('file', optimizedBlob, fileName);
  const res = await fetch(`${resolveApiBase()}/api/upload`, {
    method: 'POST',
    body: form,
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Cover upload failed (${res.status})`);
  }
  const uploaded = (await res.json()) as { ok: boolean; key: string; url: string };
  return {
    optimizedBlob,
    mimeType,
    key: uploaded.key,
    url: uploaded.key ? buildR2ImageUrl(uploaded.key) : uploaded.url,
  };
}

async function uploadSingleBlobToR2(
  blob: Blob,
  folder: 'gallery' | 'covers',
  fileName: string
): Promise<{ key: string; url: string }> {
  const form = new FormData();
  form.append('folder', folder);
  form.append('fileName', fileName);
  form.append('file', blob, fileName);
  const res = await fetch(`${resolveApiBase()}/api/upload`, {
    method: 'POST',
    body: form,
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error(`Upload failed (${res.status})`);
  }
  const json = (await res.json()) as { key: string; url: string };
  return {
    key: json.key,
    url: json.key ? buildR2ImageUrl(json.key) : json.url,
  };
}

/**
 * Uploads raw gallery photos + fast thumbnails to R2 (`site2/gallery/...`) in concurrent batches,
 * then writes metadata in one D1 batch call (`POST /api/db/photos/batch`).
 */
export async function uploadPhotosToWorker(
  eventId: string,
  albumId: string,
  photos: UploadedPhoto[],
  onProgress?: (done: number, total: number) => void
): Promise<UploadedPhoto[]> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker || photos.length === 0) return photos;

  const concurrency = 6;
  let cursor = 0;
  let done = 0;
  const uploadedRecords: UploadedPhoto[] = new Array(photos.length);

  const worker = async () => {
    while (cursor < photos.length) {
      const idx = cursor++;
      const photo = photos[idx];
      if (!photo?.blob) continue;

      const thumbBlob = photo.thumbBlob ?? (await generateFastThumbnail(photo.blob, 360, 0.72));
      const [fullRes, thumbRes] = await Promise.all([
        uploadSingleBlobToR2(photo.blob, 'gallery', photo.fileName || `photo_${idx}.jpg`),
        thumbBlob
          ? uploadSingleBlobToR2(thumbBlob, 'gallery', `thumb_${photo.fileName || idx}.webp`)
          : Promise.resolve(undefined),
      ]);

      uploadedRecords[idx] = {
        ...photo,
        thumbBlob,
        eventId,
        albumId,
        r2Key: fullRes.key,
        url: fullRes.url,
        thumbKey: thumbRes?.key ?? '',
        thumbUrl: thumbRes?.url ?? '',
      };
      done += 1;
      onProgress?.(done, photos.length);
    }
  };

  await Promise.all(
    Array.from({ length: Math.min(concurrency, photos.length) }, () => worker())
  );

  const compactMetadata = uploadedRecords
    .filter(Boolean)
    .map(({ blob: _b, thumbBlob: _tb, ...meta }) => meta);

  if (compactMetadata.length > 0) {
    await fetchJsonNoStore('/api/db/photos/batch', {
      method: 'POST',
      body: JSON.stringify({ photos: compactMetadata }),
    });
  }
  notifySite2Sync('photos');
  return uploadedRecords.filter(Boolean);
}

export async function saveEventApi(item: MediaItem): Promise<void> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    await saveItem(item);
    notifySite2Sync('events');
    return;
  }
  await fetchJsonNoStore('/api/db/events', {
    method: 'POST',
    body: JSON.stringify({
      id: item.id,
      title: item.title,
      description: item.description,
      kind: item.kind,
      albumId: item.albumId ?? item.albumIds[0] ?? '',
      multiAlbumId: item.multiAlbumId ?? '',
      showOnMainSite: item.showOnMainSite !== false,
      coverKey: item.coverKey ?? '',
      coverUrl: item.coverUrl ?? '',
      eventDate: item.eventDate ?? '',
      location: item.location ?? '',
      tags: item.tags ?? [],
      favorite: item.favorite,
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }),
  });
  notifySite2Sync('events');
}

export async function deleteEventApi(id: string): Promise<void> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    await deleteItem(id);
    notifySite2Sync('events');
    return;
  }
  await fetchJsonNoStore(`/api/db/events/${encodeURIComponent(id)}`, { method: 'DELETE' });
  notifySite2Sync('events');
}

export async function deletePhotoApi(id: string): Promise<void> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    await deletePhotoById(id);
    notifySite2Sync('photos');
    return;
  }
  await fetchJsonNoStore(`/api/db/photos/${encodeURIComponent(id)}`, { method: 'DELETE' });
  notifySite2Sync('photos');
}

export async function saveAlbumApi(album: Album): Promise<void> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    await saveAlbum(album);
    notifySite2Sync('albums');
    return;
  }
  await fetchJsonNoStore('/api/db/albums', {
    method: 'POST',
    body: JSON.stringify({
      id: album.id,
      name: album.name,
      description: album.description,
      aliasIds: album.aliasIds ?? [],
      coverKey: album.coverKey ?? '',
      coverUrl: album.coverUrl ?? '',
      heroKey: album.heroKey ?? '',
      heroUrl: album.heroUrl ?? '',
      eventDate: album.eventDate ?? '',
      location: album.location ?? '',
      favorite: album.favorite,
      isDefault: Boolean(album.isDefault),
      createdAt: album.createdAt,
      updatedAt: album.updatedAt,
    }),
  });
  notifySite2Sync('albums');
}

export async function deleteAlbumApi(id: string): Promise<void> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    await deleteAlbum(id);
    notifySite2Sync('albums');
    return;
  }
  await fetchJsonNoStore(`/api/db/albums/${encodeURIComponent(id)}`, { method: 'DELETE' });
  notifySite2Sync('albums');
}

export async function saveLinkGalleryApi(gallery: LinkGallery): Promise<void> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    await saveLinkGallery(gallery);
    notifySite2Sync('link-galleries');
    return;
  }
  await fetchJsonNoStore('/api/db/link-galleries', {
    method: 'POST',
    body: JSON.stringify(gallery),
  });
  notifySite2Sync('link-galleries');
}

export async function deleteLinkGalleryApi(id: string): Promise<void> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    await deleteLinkGallery(id);
    notifySite2Sync('link-galleries');
    return;
  }
  await fetchJsonNoStore(`/api/db/link-galleries/${encodeURIComponent(id)}`, { method: 'DELETE' });
  notifySite2Sync('link-galleries');
}

export async function saveMultiAlbumApi(multi: MultiAlbum, allList: MultiAlbum[]): Promise<void> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    await saveMultiAlbum(multi);
    notifySite2Sync('multi');
    return;
  }
  const stripped = allList.map(({ posterBlob: _p, events, ...rest }) => ({
    ...rest,
    events: (events ?? []).map(({ posterBlob: _ep, photos: _ph, ...evRest }) => evRest),
  }));
  await fetchJsonNoStore('/api/db/site-content', {
    method: 'POST',
    body: JSON.stringify({ key: 'multi_albums', value: stripped }),
  });
  notifySite2Sync('multi');
}

export async function deleteMultiAlbumApi(
  multi: MultiAlbum,
  nextList: MultiAlbum[]
): Promise<void> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    await deleteMultiAlbum(
      multi.id,
      (multi.events ?? []).map((e) => e.id)
    );
    notifySite2Sync('multi');
    return;
  }
  const stripped = nextList.map(({ posterBlob: _p, events, ...rest }) => ({
    ...rest,
    events: (events ?? []).map(({ posterBlob: _ep, photos: _ph, ...evRest }) => evRest),
  }));
  await fetchJsonNoStore('/api/db/site-content', {
    method: 'POST',
    body: JSON.stringify({ key: 'multi_albums', value: stripped }),
  });
  notifySite2Sync('multi');
}

export async function saveAboutApi(about: PhotographerAbout): Promise<void> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    await saveAbout(about);
    notifySite2Sync('about');
    return;
  }
  await fetchJsonNoStore('/api/db/site-content', {
    method: 'POST',
    body: JSON.stringify({ key: 'about', value: about }),
  });
  notifySite2Sync('about');
}

export async function saveSettingsApi(settings: AppSettings): Promise<void> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    await saveSettings(settings);
    notifySite2Sync('settings');
    return;
  }
  await fetchJsonNoStore('/api/db/site-content', {
    method: 'POST',
    body: JSON.stringify({ key: 'settings', value: settings }),
  });
  notifySite2Sync('settings');
}

export async function clearAllApi(
  items: MediaItem[],
  albums: Album[],
  linkGalleries: LinkGallery[]
): Promise<void> {
  const hasWorker = await isWorkerBackendActive();
  if (!hasWorker) {
    await clearAllVaultData();
    notifySite2Sync('clear');
    return;
  }
  await Promise.all([
    ...items.map((it) => deleteEventApi(it.id)),
    ...albums.map((alb) => deleteAlbumApi(alb.id)),
    ...linkGalleries.map((lg) => deleteLinkGalleryApi(lg.id)),
  ]);
  notifySite2Sync('clear');
}

export function resolvePhotoThumbSrc(photo: UploadedPhoto): string {
  if (photo.thumbBlob) {
    return blobUrlCache.getUrl(`th_${photo.id}`, photo.thumbBlob) ?? '';
  }
  if (photo.thumbUrl) return photo.thumbUrl;
  if (photo.blob) {
    return blobUrlCache.getUrl(`up_${photo.id}`, photo.blob) ?? '';
  }
  return photo.url || '';
}

export function resolvePhotoFullSrc(photo: UploadedPhoto): string {
  if (photo.blob) {
    return blobUrlCache.getUrl(`up_${photo.id}`, photo.blob) ?? '';
  }
  return photo.url || photo.thumbUrl || '';
}

export function downloadOriginalPhoto(photo: UploadedPhoto): void {
  if (photo.r2Key) {
    const a = document.createElement('a');
    a.href = `/api/download?key=${encodeURIComponent(photo.r2Key)}&name=${encodeURIComponent(
      photo.fileName || 'photo.jpg'
    )}`;
    a.download = photo.fileName || 'photo.jpg';
    document.body.appendChild(a);
    a.click();
    a.remove();
    return;
  }
  if (photo.blob) {
    downloadBlob(photo.blob, photo.fileName || 'photo.jpg');
    return;
  }
  if (photo.url) {
    window.open(photo.url, '_blank', 'noopener');
  }
}
