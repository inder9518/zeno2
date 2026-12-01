-- Isolated schema for Site 2 inside existing zeno-db (D1)
-- Never touches legacy tables (events, photos, albums, link_galleries, site_content)

CREATE TABLE IF NOT EXISTS site2_events (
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
);

CREATE TABLE IF NOT EXISTS site2_photos (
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
);

CREATE INDEX IF NOT EXISTS idx_site2_photos_event ON site2_photos(event_id);
CREATE INDEX IF NOT EXISTS idx_site2_photos_timestamp ON site2_photos(timestamp DESC);

CREATE TABLE IF NOT EXISTS site2_albums (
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
);

CREATE TABLE IF NOT EXISTS site2_link_galleries (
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
);

CREATE TABLE IF NOT EXISTS site2_site_content (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
