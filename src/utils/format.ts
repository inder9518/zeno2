import { Album, MediaItem, MediaKind, MultiAlbum } from '../types/media.ts';

export function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let val = bytes;
  let idx = 0;
  while (val >= 1024 && idx < units.length - 1) {
    val /= 1024;
    idx++;
  }
  return `${val < 10 && idx > 0 ? val.toFixed(1) : Math.round(val)} ${units[idx]}`;
}

export function formatDateTime(ts: number): string {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(ts));
}

export function formatShortDate(ts: number): string {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(ts));
}

export interface KindMeta {
  label: string;
  icon: string;
  plural: string;
}

export const KIND_META: Record<MediaKind, KindMeta> = {
  gallery: { label: 'Gallery', plural: 'Gallery', icon: 'photo_library' },
  photo: { label: 'Photo', plural: 'Photos', icon: 'photo_camera' },
  audio: { label: 'Voice note', plural: 'Audio', icon: 'mic' },
  file: { label: 'Attachment', plural: 'Files', icon: 'attach_file' },
  event: { label: 'Event', plural: 'Events', icon: 'calendar_month' },
  note: { label: 'Note', plural: 'Notes', icon: 'edit_note' },
};

export class BlobUrlManager {
  private map = new Map<string, { blob: Blob; url: string }>();

  getUrl(id: string, blob?: Blob): string | undefined {
    if (!blob) return undefined;
    const existing = this.map.get(id);
    if (existing && existing.blob === blob) {
      return existing.url;
    }
    if (existing) {
      URL.revokeObjectURL(existing.url);
    }
    const url = URL.createObjectURL(blob);
    this.map.set(id, { blob, url });
    return url;
  }

  revokeAll(): void {
    for (const entry of this.map.values()) {
      URL.revokeObjectURL(entry.url);
    }
    this.map.clear();
  }
}

export const blobUrlCache = new BlobUrlManager();

export function matchesItemQuery(item: MediaItem, rawQuery: string, albums: Album[]): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const albumNames = item.albumIds
    .map((id) => albums.find((a) => a.id === id)?.name ?? '')
    .join(' ');
  const haystack = [
    item.title,
    item.description,
    item.fileName ?? '',
    item.kind,
    KIND_META[item.kind].label,
    item.location ?? '',
    item.eventDate ?? '',
    item.tags.join(' '),
    albumNames,
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(q);
}

export function matchesAlbumQuery(album: Album, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  return `${album.name} ${album.description} ${album.location ?? ''} ${album.eventDate ?? ''}`
    .toLowerCase()
    .includes(q);
}

export function matchesMultiAlbumQuery(
  multi: MultiAlbum,
  rawQuery: string,
  albums: Album[]
): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const linkedNames = multi.albumIds
    .map((id) => albums.find((a) => a.id === id)?.name ?? '')
    .join(' ');
  const eventText = (multi.events ?? [])
    .map((e) => `${e.name} ${e.description} ${e.location ?? ''} ${e.eventDate ?? ''}`)
    .join(' ');
  return `${multi.name} ${multi.description} ${multi.location ?? ''} ${multi.eventDate ?? ''} ${linkedNames} ${eventText}`
    .toLowerCase()
    .includes(q);
}

export function sortItems(
  items: MediaItem[],
  sortBy: 'newest' | 'oldest' | 'title'
): MediaItem[] {
  const copy = [...items];
  switch (sortBy) {
    case 'oldest':
      return copy.sort((a, b) => a.createdAt - b.createdAt);
    case 'title':
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case 'newest':
    default:
      return copy.sort((a, b) => b.createdAt - a.createdAt);
  }
}

export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildShareUrl(params?: Record<string, string>): string {
  const url = new URL(window.location.origin + window.location.pathname);
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      if (v) url.searchParams.set(k, v);
    }
  }
  return url.toString();
}

function fallbackCopyText(text: string): boolean {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

export async function shareLink(
  title: string,
  text: string,
  url: string
): Promise<'shared' | 'copied'> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
    }
  }

  const copyPayload = text ? `${title}\n${text}\n${url}` : url;
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      return 'copied';
    } catch {
      // fall through to execCommand fallback
    }
  }

  if (fallbackCopyText(url) || fallbackCopyText(copyPayload)) {
    return 'copied';
  }

  throw new Error('Clipboard unavailable');
}

export async function shareItems(
  title: string,
  text: string,
  items: MediaItem[]
): Promise<'shared' | 'copied' | 'downloaded'> {
  const files: File[] = [];
  for (const item of items) {
    if (item.blob && item.fileName) {
      files.push(new File([item.blob], item.fileName, { type: item.mimeType || item.blob.type }));
    }
  }

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      if (files.length > 0 && navigator.canShare && navigator.canShare({ files })) {
        await navigator.share({ title, text, files });
        return 'shared';
      }
      await navigator.share({ title, text });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
    }
  }

  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(`${title}\n\n${text}`);
    return 'copied';
  }

  const blob = new Blob([`${title}\n\n${text}`], { type: 'text/plain;charset=utf-8' });
  downloadBlob(blob, `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'share'}.txt`);
  return 'downloaded';
}
