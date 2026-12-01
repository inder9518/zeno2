const SHELL_CACHE = 'site2-zeno-shell-v1';
const IMAGE_CACHE = 'site2-r2-images-v1';
const ACTIVE_CACHES = new Set([SHELL_CACHE, IMAGE_CACHE]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(['/manifest.webmanifest']))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => !ACTIVE_CACHES.has(k)).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

function isR2ImageRequest(url) {
  return (
    url.pathname === '/api/images' ||
    url.pathname.startsWith('/api/images/') ||
    url.hostname.endsWith('.r2.dev') ||
    url.hostname.includes('r2.cloudflarestorage.com')
  );
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // Cache-First for R2 / /api/images/ assets
  if (isR2ImageRequest(url)) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then(async (cache) => {
        const cached = await cache.match(event.request);
        if (cached) return cached;
        const fresh = await fetch(event.request);
        if (fresh && (fresh.status === 200 || fresh.type === 'opaque')) {
          cache.put(event.request, fresh.clone());
        }
        return fresh;
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Never cache HTML shell, service worker, download streams, or D1 /api/db requests
  if (
    event.request.mode === 'navigate' ||
    url.pathname === '/' ||
    url.pathname === '/index.html' ||
    url.pathname === '/sw.js' ||
    url.pathname.startsWith('/api/')
  ) {
    event.respondWith(fetch(event.request, { cache: 'no-store' }));
    return;
  }

  // Stale-while-revalidate for static assets & icons
  event.respondWith(
    caches.open(SHELL_CACHE).then(async (cache) => {
      const cached = await cache.match(event.request);
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            cache.put(event.request, res.clone());
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
