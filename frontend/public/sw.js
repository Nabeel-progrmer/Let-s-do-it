const VERSION = 'mp17-v1';
const PREFIX = 'lets-do-it-';
const SHELL = `${PREFIX}shell-${VERSION}`;
const RUNTIME = `${PREFIX}public-${VERSION}`;
const SHELL_URLS = ['/', '/offline', '/arcade', '/manifest.webmanifest', '/icon.svg'];
const PUBLIC_NAVIGATION = new Set(['/', '/offline', '/arcade']);
const PUBLIC_ASSET = /\.(?:css|js|mjs|svg|png|jpg|jpeg|webp|woff2?)$/i;

function isCacheableAsset(request, url) {
  if (url.origin !== self.location.origin || request.method !== 'GET' || url.search) return false;
  if (request.headers.get('authorization') || request.headers.get('cookie')) return false;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/_next/data/') || url.pathname.startsWith('/_next/image')) return false;
  if (url.pathname.startsWith('/_next/static/')) return true;
  return PUBLIC_ASSET.test(url.pathname) && (url.pathname.startsWith('/wallpapers/') || ['/icon.svg', '/brand-social.svg', '/manifest.webmanifest'].includes(url.pathname));
}

function isPublicNavigation(request, url) { return request.mode === 'navigate' && !url.search && (PUBLIC_NAVIGATION.has(url.pathname) || /^\/arcade\/(snake|2048|dungeon|route)$/.test(url.pathname)); }

async function trimRuntimeCache() {
  const cache = await caches.open(RUNTIME);
  const keys = await cache.keys();
  if (keys.length > 40) await Promise.all(keys.slice(0, keys.length - 40).map((key) => cache.delete(key)));
}

self.addEventListener('install', (event) => { event.waitUntil(caches.open(SHELL).then((cache) => cache.addAll(SHELL_URLS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (event) => { event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith(PREFIX) && ![SHELL, RUNTIME].includes(key)).map((key) => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('message', (event) => { if (event.data?.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', (event) => {
  const request = event.request; const url = new URL(request.url);
  if (isPublicNavigation(request, url)) {
    event.respondWith(fetch(request).then((response) => { if (response.ok) caches.open(RUNTIME).then((cache) => cache.put(request, response.clone()).then(trimRuntimeCache)); return response; }).catch(() => caches.match(request).then((cached) => cached || caches.match('/offline'))));
    return;
  }
  if (!isCacheableAsset(request, url)) return;
  event.respondWith(caches.match(request).then((cached) => cached || fetch(request).then((response) => { if (response.ok) caches.open(RUNTIME).then((cache) => cache.put(request, response.clone()).then(trimRuntimeCache)); return response; })));
});
