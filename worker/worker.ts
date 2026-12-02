import { D1Database, R2Bucket, WorkerEnv, WorkerExecutionContext } from './types.ts';

const SITE_PREFIX = 'site2/';
let schemaInitialized = false;

interface EventRow {
  id: string;
  title: string;
  description: string;
  kind: string;
  album_id: string;
  multi_album_id: string;
  show_on_main_site: number;
  cover_key: string;
  cover_url: string;
  event_date: string;
  location: string;
  tags: string;
  favorite: number;
  created_at: number;
  updated_at: number;
  realPhotoCount?: number;
}

interface PhotoRow {
  id: string;
  event_id: string;
  album_id: string;
  r2_key: string;
  thumb_key: string;
  url: string;
  thumb_url: string;
  file_name: string;
  mime_type: string;
  size: number;
  timestamp: number;
  created_at: number;
}

interface AlbumRow {
  id: string;
  name: string;
  description: string;
  alias_ids: string;
  cover_key: string;
  cover_url: string;
  hero_key: string;
  hero_url: string;
  event_date: string;
  location: string;
  favorite: number;
  is_default: number;
  created_at: number;
  updated_at: number;
  realPhotoCount?: number;
}

interface LinkGalleryRow {
  id: string;
  name: string;
  description: string;
  slug: string;
  cover_key: string;
  cover_url: string;
  event_ids: string;
  event_date: string;
  location: string;
  favorite: number;
  created_at: number;
  updated_at: number;
}

function getEdgeCache(): Cache | undefined {
  const storage = caches as unknown as { default?: Cache };
  return storage?.default;
}

const NOINDEX_HEADER = 'noindex, nofollow, noarchive, nosnippet, noimageindex';
const BLOCKED_SEARCH_HOST = 'sync.zenogallery.in';
const NOINDEX_META_TAGS =
  '<meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex, notranslate" />' +
  '<meta name="googlebot" content="noindex, nofollow, noarchive, nosnippet, noimageindex" />' +
  '<meta name="bingbot" content="noindex, nofollow, noarchive, nosnippet" />';

function isBlockedSearchHost(hostname: string): boolean {
  return hostname.toLowerCase() === BLOCKED_SEARCH_HOST;
}

async function applyHostRobotsPolicy(url: URL, res: Response): Promise<Response> {
  if (!isBlockedSearchHost(url.hostname)) {
    return res;
  }
  const contentType = res.headers.get('content-type') || '';
  const headers = new Headers(res.headers);
  headers.set('X-Robots-Tag', NOINDEX_HEADER);

  if (contentType.includes('text/html')) {
    const html = await res.text();
    const patched = html.includes('<head>')
      ? html.replace('<head>', `<head>\n    ${NOINDEX_META_TAGS}`)
      : html;
    return new Response(patched, {
      status: res.status,
      statusText: res.statusText,
      headers,
    });
  }

  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers,
  });
}

function corsHeaders(extra: Record<string, string> = {}): HeadersInit {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Folder, X-Filename',
    ...extra,
  };
}

function jsonResponse(
  data: unknown,
  status = 200,
  cacheControl = 'no-store'
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: corsHeaders({
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
    }),
  });
}

function parseJsonArray(raw: string | undefined | null): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

function parseJsonObject<T>(raw: string | undefined | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/**
 * Enforces strict R2 prefix isolation (`site2/`) so zenogallery.in objects in
 * `gallery/` or `covers/` can never be read, overwritten, or deleted by this worker.
 */
function assertSite2Key(rawKey: string): string {
  const normalized = decodeURIComponent(rawKey).replace(/^\/+/, '');
  if (!normalized.startsWith(SITE_PREFIX) || normalized.includes('..')) {
    throw new Error('Forbidden R2 key outside site2/ namespace');
  }
  return normalized;
}

async function safeDeleteR2Key(bucket: R2Bucket, rawKey?: string | null): Promise<void> {
  if (!rawKey) return;
  try {
    const safeKey = assertSite2Key(rawKey);
    await bucket.delete(safeKey);
  } catch {
    // Ignore keys outside site2/ to guarantee zenogallery.in objects are untouched.
  }
}

async function ensureSite2Schema(db: D1Database): Promise<void> {
  if (schemaInitialized) return;
  const statements = [
    `CREATE TABLE IF NOT EXISTS site2_events (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      kind TEXT NOT NULL DEFAULT 'gallery',
      album_id TEXT NOT NULL DEFAULT '',
      multi_album_id TEXT NOT NULL DEFAULT '',
      show_on_main_site INTEGER NOT NULL DEFAULT 1,
      cover_key TEXT NOT NULL DEFAULT '',
      cover_url TEXT NOT NULL DEFAULT '',
      event_date TEXT NOT NULL DEFAULT '',
      location TEXT NOT NULL DEFAULT '',
      tags TEXT NOT NULL DEFAULT '[]',
      favorite INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS site2_photos (
      id TEXT PRIMARY KEY,
      event_id TEXT NOT NULL,
      album_id TEXT NOT NULL DEFAULT '',
      r2_key TEXT NOT NULL,
      thumb_key TEXT NOT NULL DEFAULT '',
      url TEXT NOT NULL,
      thumb_url TEXT NOT NULL DEFAULT '',
      file_name TEXT NOT NULL DEFAULT '',
      mime_type TEXT NOT NULL DEFAULT 'image/jpeg',
      size INTEGER NOT NULL DEFAULT 0,
      timestamp INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    )`,
    `CREATE INDEX IF NOT EXISTS idx_site2_photos_event ON site2_photos(event_id)`,
    `CREATE INDEX IF NOT EXISTS idx_site2_photos_timestamp ON site2_photos(timestamp DESC)`,
    `CREATE TABLE IF NOT EXISTS site2_albums (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      alias_ids TEXT NOT NULL DEFAULT '[]',
      cover_key TEXT NOT NULL DEFAULT '',
      cover_url TEXT NOT NULL DEFAULT '',
      hero_key TEXT NOT NULL DEFAULT '',
      hero_url TEXT NOT NULL DEFAULT '',
      event_date TEXT NOT NULL DEFAULT '',
      location TEXT NOT NULL DEFAULT '',
      favorite INTEGER NOT NULL DEFAULT 0,
      is_default INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS site2_link_galleries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      slug TEXT NOT NULL DEFAULT '',
      cover_key TEXT NOT NULL DEFAULT '',
      cover_url TEXT NOT NULL DEFAULT '',
      event_ids TEXT NOT NULL DEFAULT '[]',
      event_date TEXT NOT NULL DEFAULT '',
      location TEXT NOT NULL DEFAULT '',
      favorite INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS site2_site_content (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    )`,
  ];
  await db.batch(statements.map((sql) => db.prepare(sql)));
  schemaInitialized = true;
}

const STATIC_DB_CACHE_PATHS = [
  '/api/db/events',
  '/api/db/events?mainOnly=1',
  '/api/db/albums',
  '/api/db/link-galleries',
  '/api/db/about',
  '/api/db/settings',
  '/api/db/site-content',
  '/api/db/site-content?key=multi_albums',
  '/api/db/photos/counts',
];

async function bumpSyncVersion(db: D1Database): Promise<number> {
  const version = Date.now();
  await db
    .prepare(
      'INSERT OR REPLACE INTO site2_site_content (key, value, updated_at) VALUES (?, ?, ?)'
    )
    .bind('sync_meta', JSON.stringify({ version }), version)
    .run();
  return version;
}

function purgeDbEdgeCache(
  db: D1Database,
  origin: string,
  ctx: WorkerExecutionContext,
  extraPaths: string[] = []
): void {
  ctx.waitUntil(bumpSyncVersion(db).catch(() => undefined));
  const cache = getEdgeCache();
  if (!cache) return;
  const allPaths = Array.from(new Set([...STATIC_DB_CACHE_PATHS, ...extraPaths]));
  ctx.waitUntil(
    Promise.all(allPaths.map((p) => cache.delete(new Request(`${origin}${p}`))))
  );
}

async function cachedDbGet(
  request: Request,
  ctx: WorkerExecutionContext,
  producer: () => Promise<unknown>
): Promise<Response> {
  const cache = getEdgeCache();
  const cacheKey = new Request(request.url, { method: 'GET' });
  if (cache) {
    const hit = await cache.match(cacheKey);
    if (hit) return hit;
  }
  const payload = await producer();
  const res = jsonResponse(payload, 200, 'public, s-maxage=5, max-age=0, must-revalidate');
  if (cache) {
    ctx.waitUntil(cache.put(cacheKey, res.clone()));
  }
  return res;
}

function mapEventRow(row: EventRow) {
  return {
    id: row.id,
    title: row.title,
    description: row.description ?? '',
    kind: row.kind || 'gallery',
    albumId: row.album_id ?? '',
    multiAlbumId: row.multi_album_id ?? '',
    showOnMainSite: row.show_on_main_site !== 0,
    coverKey: row.cover_key ?? '',
    coverUrl: row.cover_url ?? '',
    eventDate: row.event_date ?? '',
    location: row.location ?? '',
    tags: parseJsonArray(row.tags),
    favorite: row.favorite === 1,
    createdAt: Number(row.created_at) || 0,
    updatedAt: Number(row.updated_at) || 0,
    realPhotoCount: Number(row.realPhotoCount ?? 0),
  };
}

function mapPhotoRow(row: PhotoRow) {
  return {
    id: row.id,
    eventId: row.event_id,
    albumId: row.album_id ?? '',
    r2Key: row.r2_key,
    thumbKey: row.thumb_key ?? '',
    url: row.url,
    thumbUrl: row.thumb_url ?? '',
    fileName: row.file_name ?? '',
    mimeType: row.mime_type || 'image/jpeg',
    size: Number(row.size) || 0,
    timestamp: Number(row.timestamp) || 0,
    createdAt: Number(row.created_at) || 0,
  };
}

function mapAlbumRow(row: AlbumRow) {
  return {
    id: row.id,
    name: row.name,
    description: row.description ?? '',
    aliasIds: parseJsonArray(row.alias_ids),
    coverKey: row.cover_key ?? '',
    coverUrl: row.cover_url ?? '',
    heroKey: row.hero_key ?? '',
    heroUrl: row.hero_url ?? '',
    eventDate: row.event_date ?? '',
    location: row.location ?? '',
    favorite: row.favorite === 1,
    isDefault: row.is_default === 1,
    createdAt: Number(row.created_at) || 0,
    updatedAt: Number(row.updated_at) || 0,
    realPhotoCount: Number(row.realPhotoCount ?? 0),
  };
}

function mapLinkGalleryRow(row: LinkGalleryRow) {
  return {
    id: row.id,
    name: row.name,
    description: row.description ?? '',
    slug: row.slug ?? '',
    coverKey: row.cover_key ?? '',
    coverUrl: row.cover_url ?? '',
    eventIds: parseJsonArray(row.event_ids),
    eventDate: row.event_date ?? '',
    location: row.location ?? '',
    favorite: row.favorite === 1,
    createdAt: Number(row.created_at) || 0,
    updatedAt: Number(row.updated_at) || 0,
  };
}

function sanitizeFileName(rawName: string): string {
  const base = rawName.split(/[\\/]/).pop() || 'upload.jpg';
  return base.replace(/[^a-zA-Z0-9._-]+/g, '_').slice(0, 80) || 'upload.jpg';
}

export default {
  async fetch(
    request: Request,
    env: WorkerEnv,
    ctx: WorkerExecutionContext
  ): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    const url = new URL(request.url);
    const { pathname } = url;

    const res = await (async (): Promise<Response> => {
      try {
        if (pathname === '/robots.txt' && request.method === 'GET') {
          const blocked = isBlockedSearchHost(url.hostname);
          const body = blocked
            ? [
                'User-agent: *',
                'Disallow: /',
                '',
                'User-agent: Googlebot',
                'Disallow: /',
                '',
                'User-agent: Googlebot-Image',
                'Disallow: /',
                '',
                'User-agent: Bingbot',
                'Disallow: /',
              ].join('\n')
            : ['User-agent: *', 'Allow: /'].join('\n');
          return new Response(body, {
            status: 200,
            headers: {
              'Content-Type': 'text/plain; charset=utf-8',
              'Cache-Control': 'no-cache, no-store, must-revalidate',
            },
          });
        }

      if (pathname === '/api/health') {
        await ensureSite2Schema(env.DB);
        return jsonResponse({
          ok: true,
          worker: 'zeno-gallery-site2',
          sitePrefix: 'site2',
          database: 'zeno-db',
          bucket: 'gallery-photos',
        });
      }

      if (pathname.startsWith('/api/db/')) {
        await ensureSite2Schema(env.DB);
      }

      if (pathname === '/api/db/sync-version' && request.method === 'GET') {
        const row = await env.DB.prepare(
          'SELECT updated_at AS version FROM site2_site_content WHERE key = ?'
        )
          .bind('sync_meta')
          .first<{ version: number }>();
        return jsonResponse({ version: Number(row?.version ?? 0) }, 200, 'no-store');
      }

      // ---- EVENTS (site2_events) ----
      if (pathname === '/api/db/events' && request.method === 'GET') {
        const albumId = url.searchParams.get('albumId') || '';
        const mainOnly = url.searchParams.get('mainOnly') === '1';

        return cachedDbGet(request, ctx, async () => {
          let sql = `
            SELECT e.*, COALESCE(pc.cnt, 0) AS realPhotoCount
            FROM site2_events e
            LEFT JOIN (
              SELECT event_id, COUNT(*) AS cnt FROM site2_photos GROUP BY event_id
            ) pc ON pc.event_id = e.id
          `;
          const params: unknown[] = [];
          const where: string[] = [];
          if (albumId) {
            where.push('e.album_id = ?');
            params.push(albumId);
          }
          if (mainOnly) {
            where.push('e.show_on_main_site = 1');
          }
          if (where.length > 0) {
            sql += ` WHERE ${where.join(' AND ')}`;
          }
          sql += ' ORDER BY e.created_at DESC';

          const stmt = env.DB.prepare(sql);
          const result = await (params.length > 0 ? stmt.bind(...params) : stmt).all<EventRow>();
          return (result.results ?? []).map(mapEventRow);
        });
      }

      if (pathname === '/api/db/events' && request.method === 'POST') {
        const body = (await request.json()) as Record<string, unknown>;
        const id = String(body.id || crypto.randomUUID());
        const now = Date.now();
        const createdAt = Number(body.createdAt) || now;
        const updatedAt = Number(body.updatedAt) || now;
        const albumId = String(body.albumId ?? '');
        const tags = Array.isArray(body.tags) ? JSON.stringify(body.tags) : '[]';

        await env.DB.prepare(
          `INSERT OR REPLACE INTO site2_events
           (id, title, description, kind, album_id, multi_album_id, show_on_main_site,
            cover_key, cover_url, event_date, location, tags, favorite, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            id,
            String(body.title ?? 'Untitled Event'),
            String(body.description ?? ''),
            String(body.kind ?? 'gallery'),
            albumId,
            String(body.multiAlbumId ?? ''),
            body.showOnMainSite === false ? 0 : 1,
            String(body.coverKey ?? ''),
            String(body.coverUrl ?? ''),
            String(body.eventDate ?? ''),
            String(body.location ?? ''),
            tags,
            body.favorite ? 1 : 0,
            createdAt,
            updatedAt
          )
          .run();

        purgeDbEdgeCache(env.DB, url.origin, ctx, albumId ? [`/api/db/events?albumId=${encodeURIComponent(albumId)}`] : []);
        return jsonResponse({ ok: true, id });
      }

      if (pathname.startsWith('/api/db/events/') && request.method === 'DELETE') {
        const id = decodeURIComponent(pathname.slice('/api/db/events/'.length));
        const existingEvent = await env.DB.prepare(
          'SELECT album_id, cover_key FROM site2_events WHERE id = ?'
        )
          .bind(id)
          .first<{ album_id: string; cover_key: string }>();

        const photoRows = await env.DB.prepare(
          'SELECT r2_key, thumb_key FROM site2_photos WHERE event_id = ?'
        )
          .bind(id)
          .all<{ r2_key: string; thumb_key: string }>();

        const keysToDelete = new Set<string>();
        if (existingEvent?.cover_key) keysToDelete.add(existingEvent.cover_key);
        for (const p of photoRows.results ?? []) {
          if (p.r2_key) keysToDelete.add(p.r2_key);
          if (p.thumb_key) keysToDelete.add(p.thumb_key);
        }

        await env.DB.batch([
          env.DB.prepare('DELETE FROM site2_photos WHERE event_id = ?').bind(id),
          env.DB.prepare('DELETE FROM site2_events WHERE id = ?').bind(id),
        ]);

        ctx.waitUntil(
          Promise.all(Array.from(keysToDelete).map((k) => safeDeleteR2Key(env.R2_BUCKET, k)))
        );

        const extra = [`/api/db/photos?eventId=${encodeURIComponent(id)}`];
        if (existingEvent?.album_id) {
          extra.push(`/api/db/events?albumId=${encodeURIComponent(existingEvent.album_id)}`);
        }
        purgeDbEdgeCache(env.DB, url.origin, ctx, extra);
        return jsonResponse({ ok: true, id });
      }

      // ---- PHOTOS (site2_photos — strict per-event lazy load + count-only endpoint) ----
      if (pathname === '/api/db/photos/counts' && request.method === 'GET') {
        return cachedDbGet(request, ctx, async () => {
          const rows = await env.DB.prepare(
            `SELECT e.id, e.title, e.album_id, e.show_on_main_site, COALESCE(COUNT(p.id), 0) AS realPhotoCount
             FROM site2_events e
             LEFT JOIN site2_photos p ON p.event_id = e.id
             GROUP BY e.id
             ORDER BY e.created_at DESC`
          ).all<{
            id: string;
            title: string;
            album_id: string;
            show_on_main_site: number;
            realPhotoCount: number;
          }>();
          const events = (rows.results ?? []).map((r) => ({
            id: r.id,
            title: r.title,
            albumId: r.album_id ?? '',
            showOnMainSite: r.show_on_main_site !== 0,
            realPhotoCount: Number(r.realPhotoCount ?? 0),
          }));
          const totalCount = events.reduce((sum, ev) => sum + ev.realPhotoCount, 0);
          return { totalCount, events };
        });
      }

      if (pathname === '/api/db/photos' && request.method === 'GET') {
        const eventId = url.searchParams.get('eventId') || '';
        if (!eventId) {
          return jsonResponse({ error: 'eventId query param is required' }, 400);
        }
        const limitParam = Number(url.searchParams.get('limit') || 0);
        const offsetParam = Number(url.searchParams.get('offset') || 0);

        return cachedDbGet(request, ctx, async () => {
          if (limitParam > 0) {
            const rows = await env.DB.prepare(
              'SELECT * FROM site2_photos WHERE event_id = ? ORDER BY timestamp DESC, created_at DESC LIMIT ? OFFSET ?'
            )
              .bind(eventId, Math.min(limitParam, 200), Math.max(0, offsetParam))
              .all<PhotoRow>();
            return (rows.results ?? []).map(mapPhotoRow);
          }
          const rows = await env.DB.prepare(
            'SELECT * FROM site2_photos WHERE event_id = ? ORDER BY timestamp DESC, created_at DESC'
          )
            .bind(eventId)
            .all<PhotoRow>();
          return (rows.results ?? []).map(mapPhotoRow);
        });
      }

      if (
        (pathname === '/api/db/photos' || pathname === '/api/db/photos/batch') &&
        request.method === 'POST'
      ) {
        const body = (await request.json()) as
          | Record<string, unknown>
          | { photos?: Record<string, unknown>[] };
        const records = Array.isArray((body as { photos?: Record<string, unknown>[] }).photos)
          ? (body as { photos: Record<string, unknown>[] }).photos
          : [body as Record<string, unknown>];

        if (records.length === 0) {
          return jsonResponse({ ok: true, inserted: 0 });
        }

        const now = Date.now();
        const eventIds = new Set<string>();
        const stmts = records.map((rec) => {
          const id = String(rec.id || crypto.randomUUID());
          const eventId = String(rec.eventId || '');
          const r2Key = assertSite2Key(String(rec.r2Key || ''));
          const thumbKeyRaw = String(rec.thumbKey || '');
          const thumbKey = thumbKeyRaw ? assertSite2Key(thumbKeyRaw) : '';
          eventIds.add(eventId);
          return env.DB.prepare(
            `INSERT OR REPLACE INTO site2_photos
             (id, event_id, album_id, r2_key, thumb_key, url, thumb_url, file_name, mime_type, size, timestamp, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          ).bind(
            id,
            eventId,
            String(rec.albumId ?? ''),
            r2Key,
            thumbKey,
            String(rec.url || `/api/images?key=${r2Key}`),
            String(rec.thumbUrl || (thumbKey ? `/api/images?key=${thumbKey}` : '')),
            String(rec.fileName ?? ''),
            String(rec.mimeType ?? 'image/jpeg'),
            Number(rec.size) || 0,
            Number(rec.timestamp) || Number(rec.createdAt) || now,
            Number(rec.createdAt) || now
          );
        });

        // D1 batch chunking (safe up to 80 per batch)
        for (let i = 0; i < stmts.length; i += 80) {
          await env.DB.batch(stmts.slice(i, i + 80));
        }

        purgeDbEdgeCache(
          env.DB,
          url.origin,
          ctx,
          Array.from(eventIds).map((ev) => `/api/db/photos?eventId=${encodeURIComponent(ev)}`)
        );
        return jsonResponse({ ok: true, inserted: records.length });
      }

      if (pathname.startsWith('/api/db/photos/') && request.method === 'DELETE') {
        const id = decodeURIComponent(pathname.slice('/api/db/photos/'.length));
        const existing = await env.DB.prepare(
          'SELECT event_id, r2_key, thumb_key FROM site2_photos WHERE id = ?'
        )
          .bind(id)
          .first<{ event_id: string; r2_key: string; thumb_key: string }>();

        await env.DB.prepare('DELETE FROM site2_photos WHERE id = ?').bind(id).run();
        if (existing) {
          ctx.waitUntil(
            Promise.all([
              safeDeleteR2Key(env.R2_BUCKET, existing.r2_key),
              safeDeleteR2Key(env.R2_BUCKET, existing.thumb_key),
            ])
          );
          purgeDbEdgeCache(env.DB, url.origin, ctx, [
            `/api/db/photos?eventId=${encodeURIComponent(existing.event_id)}`,
          ]);
        } else {
          purgeDbEdgeCache(env.DB, url.origin, ctx);
        }
        return jsonResponse({ ok: true, id });
      }

      // ---- ALBUMS (site2_albums — canonical ID + aliasIds + realPhotoCount) ----
      if (pathname === '/api/db/albums' && request.method === 'GET') {
        return cachedDbGet(request, ctx, async () => {
          const rows = await env.DB.prepare(
            `SELECT a.*, COALESCE(pc.cnt, 0) AS realPhotoCount
             FROM site2_albums a
             LEFT JOIN (
               SELECT event_id, COUNT(*) AS cnt FROM site2_photos GROUP BY event_id
             ) pc ON pc.event_id = ('album:' || a.id)
             ORDER BY a.updated_at DESC, a.created_at DESC`
          ).all<AlbumRow>();
          return (rows.results ?? []).map(mapAlbumRow);
        });
      }

      if (pathname === '/api/db/albums' && request.method === 'POST') {
        const body = (await request.json()) as Record<string, unknown>;
        const id = String(body.id || crypto.randomUUID());
        const now = Date.now();
        const aliasIds = Array.isArray(body.aliasIds)
          ? JSON.stringify(body.aliasIds.map(String).filter(Boolean))
          : '[]';

        await env.DB.prepare(
          `INSERT OR REPLACE INTO site2_albums
           (id, name, description, alias_ids, cover_key, cover_url, hero_key, hero_url,
            event_date, location, favorite, is_default, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            id,
            String(body.name ?? 'Untitled Album'),
            String(body.description ?? ''),
            aliasIds,
            String(body.coverKey ?? ''),
            String(body.coverUrl ?? ''),
            String(body.heroKey ?? ''),
            String(body.heroUrl ?? ''),
            String(body.eventDate ?? ''),
            String(body.location ?? ''),
            body.favorite ? 1 : 0,
            body.isDefault ? 1 : 0,
            Number(body.createdAt) || now,
            Number(body.updatedAt) || now
          )
          .run();

        purgeDbEdgeCache(env.DB, url.origin, ctx);
        return jsonResponse({ ok: true, id });
      }

      if (pathname.startsWith('/api/db/albums/') && request.method === 'DELETE') {
        const id = decodeURIComponent(pathname.slice('/api/db/albums/'.length));
        const ownerKey = `album:${id}`;
        const existing = await env.DB.prepare(
          'SELECT cover_key, hero_key FROM site2_albums WHERE id = ?'
        )
          .bind(id)
          .first<{ cover_key: string; hero_key: string }>();

        const albumPhotoRows = await env.DB.prepare(
          'SELECT r2_key, thumb_key FROM site2_photos WHERE event_id = ?'
        )
          .bind(ownerKey)
          .all<{ r2_key: string; thumb_key: string }>();

        const keysToDelete = new Set<string>();
        if (existing?.cover_key) keysToDelete.add(existing.cover_key);
        if (existing?.hero_key) keysToDelete.add(existing.hero_key);
        for (const p of albumPhotoRows.results ?? []) {
          if (p.r2_key) keysToDelete.add(p.r2_key);
          if (p.thumb_key) keysToDelete.add(p.thumb_key);
        }

        await env.DB.batch([
          env.DB.prepare('DELETE FROM site2_photos WHERE event_id = ?').bind(ownerKey),
          env.DB.prepare('DELETE FROM site2_albums WHERE id = ?').bind(id),
        ]);
        ctx.waitUntil(
          Promise.all(Array.from(keysToDelete).map((k) => safeDeleteR2Key(env.R2_BUCKET, k)))
        );
        purgeDbEdgeCache(env.DB, url.origin, ctx, [
          `/api/db/photos?eventId=${encodeURIComponent(ownerKey)}`,
        ]);
        return jsonResponse({ ok: true, id });
      }

      // ---- LINK GALLERIES (site2_link_galleries) ----
      if (pathname === '/api/db/link-galleries' && request.method === 'GET') {
        return cachedDbGet(request, ctx, async () => {
          const rows = await env.DB.prepare(
            'SELECT * FROM site2_link_galleries ORDER BY updated_at DESC, created_at DESC'
          ).all<LinkGalleryRow>();
          return (rows.results ?? []).map(mapLinkGalleryRow);
        });
      }

      if (pathname === '/api/db/link-galleries' && request.method === 'POST') {
        const body = (await request.json()) as Record<string, unknown>;
        const id = String(body.id || crypto.randomUUID());
        const now = Date.now();
        const eventIds = Array.isArray(body.eventIds)
          ? JSON.stringify(body.eventIds.map(String))
          : '[]';

        await env.DB.prepare(
          `INSERT OR REPLACE INTO site2_link_galleries
           (id, name, description, slug, cover_key, cover_url, event_ids,
            event_date, location, favorite, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
          .bind(
            id,
            String(body.name ?? 'Untitled Link Gallery'),
            String(body.description ?? ''),
            String(body.slug ?? id),
            String(body.coverKey ?? ''),
            String(body.coverUrl ?? ''),
            eventIds,
            String(body.eventDate ?? ''),
            String(body.location ?? ''),
            body.favorite ? 1 : 0,
            Number(body.createdAt) || now,
            Number(body.updatedAt) || now
          )
          .run();

        purgeDbEdgeCache(env.DB, url.origin, ctx);
        return jsonResponse({ ok: true, id });
      }

      if (pathname.startsWith('/api/db/link-galleries/') && request.method === 'DELETE') {
        const id = decodeURIComponent(pathname.slice('/api/db/link-galleries/'.length));
        const existing = await env.DB.prepare(
          'SELECT cover_key FROM site2_link_galleries WHERE id = ?'
        )
          .bind(id)
          .first<{ cover_key: string }>();

        await env.DB.prepare('DELETE FROM site2_link_galleries WHERE id = ?').bind(id).run();
        if (existing?.cover_key) {
          ctx.waitUntil(safeDeleteR2Key(env.R2_BUCKET, existing.cover_key));
        }
        purgeDbEdgeCache(env.DB, url.origin, ctx);
        return jsonResponse({ ok: true, id });
      }

      // ---- SITE CONTENT (site2_site_content: about & settings) ----
      if (pathname === '/api/db/about' && request.method === 'GET') {
        return cachedDbGet(request, ctx, async () => {
          const row = await env.DB.prepare(
            'SELECT value FROM site2_site_content WHERE key = ?'
          )
            .bind('about')
            .first<{ value: string }>();
          return parseJsonObject(row?.value, {});
        });
      }

      if (pathname === '/api/db/settings' && request.method === 'GET') {
        return cachedDbGet(request, ctx, async () => {
          const row = await env.DB.prepare(
            'SELECT value FROM site2_site_content WHERE key = ?'
          )
            .bind('settings')
            .first<{ value: string }>();
          return parseJsonObject(row?.value, {});
        });
      }

      if (pathname === '/api/db/site-content' && request.method === 'GET') {
        const key = url.searchParams.get('key');
        return cachedDbGet(request, ctx, async () => {
          if (key) {
            const row = await env.DB.prepare(
              'SELECT value FROM site2_site_content WHERE key = ?'
            )
              .bind(key)
              .first<{ value: string }>();
            return parseJsonObject(row?.value, {});
          }
          const rows = await env.DB.prepare('SELECT key, value FROM site2_site_content').all<{
            key: string;
            value: string;
          }>();
          const out: Record<string, unknown> = {};
          for (const r of rows.results ?? []) {
            out[r.key] = parseJsonObject(r.value, {});
          }
          return out;
        });
      }

      if (pathname === '/api/db/site-content' && request.method === 'POST') {
        const body = (await request.json()) as { key?: string; value?: unknown };
        const key = String(body.key || '');
        if (!key) {
          return jsonResponse({ error: 'key is required' }, 400);
        }
        await env.DB.prepare(
          'INSERT OR REPLACE INTO site2_site_content (key, value, updated_at) VALUES (?, ?, ?)'
        )
          .bind(key, JSON.stringify(body.value ?? {}), Date.now())
          .run();
        purgeDbEdgeCache(env.DB, url.origin, ctx);
        return jsonResponse({ ok: true, key });
      }

      // ---- R2 UPLOAD (Strict site2/gallery/... & site2/covers/... prefix) ----
      if (pathname === '/api/upload' && request.method === 'POST') {
        const contentTypeHeader = request.headers.get('content-type') || '';
        let folder = url.searchParams.get('folder') || request.headers.get('x-folder') || 'gallery';
        let fileName =
          url.searchParams.get('name') || request.headers.get('x-filename') || 'photo.jpg';
        let fileBody: ReadableStream<Uint8Array> | ArrayBuffer | Blob | null = null;
        let fileContentType = 'image/jpeg';

        if (contentTypeHeader.includes('multipart/form-data')) {
          const form = await request.formData();
          const fileEntry = form.get('file');
          if (!fileEntry || typeof fileEntry === 'string') {
            return jsonResponse({ error: 'file field is required' }, 400);
          }
          const rawFolder = form.get('folder');
          if (typeof rawFolder === 'string' && rawFolder) folder = rawFolder;
          const rawName = form.get('fileName');
          fileName = typeof rawName === 'string' && rawName ? rawName : fileEntry.name || fileName;
          fileContentType = fileEntry.type || fileContentType;
          fileBody = fileEntry.stream();
        } else {
          fileContentType = contentTypeHeader || fileContentType;
          fileBody = request.body;
        }

        if (!fileBody) {
          return jsonResponse({ error: 'Empty upload payload' }, 400);
        }

        const safeFolder = folder === 'covers' ? 'covers' : 'gallery';
        const safeName = sanitizeFileName(fileName);
        const key = assertSite2Key(
          `site2/${safeFolder}/${Date.now()}-${crypto.randomUUID().slice(0, 8)}-${safeName}`
        );

        await env.R2_BUCKET.put(key, fileBody, {
          httpMetadata: {
            contentType: fileContentType,
            cacheControl: 'public, max-age=31536000, immutable',
          },
        });

        return jsonResponse({
          ok: true,
          key,
          url: `/api/images?key=${key}`,
        });
      }

      // ---- R2 IMAGE PROXY (Strict site2/ prefix; supports /api/images?key=site2/... and /api/images/site2/...) ----
      if (
        (pathname === '/api/images' || pathname.startsWith('/api/images/')) &&
        request.method === 'GET'
      ) {
        const rawKey =
          pathname === '/api/images'
            ? url.searchParams.get('key') || ''
            : pathname.slice('/api/images/'.length);
        const key = assertSite2Key(rawKey);
        const obj = await env.R2_BUCKET.get(key);
        if (!obj) {
          return jsonResponse({ error: 'Image not found' }, 404);
        }
        const headers = new Headers();
        obj.writeHttpMetadata(headers);
        headers.set('etag', obj.httpEtag || obj.etag);
        headers.set('Cache-Control', 'public, max-age=31536000, immutable');
        headers.set('Access-Control-Allow-Origin', '*');
        return new Response(obj.body, { status: 200, headers });
      }

      // ---- 100% ORIGINAL PHOTO DOWNLOAD PROXY (Strict site2/ prefix) ----
      if (
        (pathname === '/api/download' || pathname.startsWith('/api/download/')) &&
        request.method === 'GET'
      ) {
        const rawKey =
          pathname.length > '/api/download/'.length
            ? pathname.slice('/api/download/'.length)
            : url.searchParams.get('key') || '';
        const key = assertSite2Key(rawKey);
        const obj = await env.R2_BUCKET.get(key);
        if (!obj) {
          return jsonResponse({ error: 'File not found' }, 404);
        }
        const downloadName = sanitizeFileName(
          url.searchParams.get('name') || key.split('/').pop() || 'photo.jpg'
        );
        const headers = new Headers();
        obj.writeHttpMetadata(headers);
        headers.set('Content-Disposition', `attachment; filename="${downloadName}"`);
        headers.set('Cache-Control', 'no-store');
        headers.set('Access-Control-Allow-Origin', '*');
        return new Response(obj.body, { status: 200, headers });
      }

      // ---- STATIC ASSETS WITH NO-CACHE FOR HTML & SW ----
      if (env.ASSETS) {
        const assetResponse = await env.ASSETS.fetch(request);
        const isHtmlShell =
          pathname === '/' ||
          pathname === '/index.html' ||
          pathname === '/sw.js' ||
          assetResponse.headers.get('content-type')?.includes('text/html');

        if (isHtmlShell) {
          const mutable = new Response(assetResponse.body, assetResponse);
          mutable.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
          mutable.headers.set('Pragma', 'no-cache');
          mutable.headers.set('Expires', '0');
          return mutable;
        }
        return assetResponse;
      }

      return jsonResponse({ error: 'Not found' }, 404);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Worker error';
      const status = message.includes('Forbidden') ? 403 : 500;
      return jsonResponse({ error: message }, status);
    }
    })();

    return applyHostRobotsPolicy(url, res);
  },
};
