/* Service worker 3D Ticket: приложение открывается без интернета, билеты доступны офлайн.
   Свои файлы — «сначала сеть» (сразу видны обновления), библиотеки с CDN — «сначала кэш». */
const VERSION = '3dt-v53';
const SHELL = `${VERSION}-shell`;
const API = '3dt-api';
const CDN = '3dt-cdn';
const FILES = [
  '/', '/style.css', '/app.js', '/i18n.js', '/hall3d.js', '/stadium3d.js', '/oval3d.js', '/arena3d.js', '/stadium.js',
  '/theatre3d.js', '/theatre.js', '/checkin.js', '/admin.js', '/pick3d.js', '/pages.js', '/img/logo-full.png', '/img/logo-mark.png', '/manifest.webmanifest', '/icon.svg', '/icon-192.png', '/icon-512.png',
  '/img/mall-aray.jpg', '/img/venue-stadium.jpg', '/img/venue-theatre.jpg', '/img/venue-central.jpg', '/img/venue-arena.jpg',
];
// ответы API, которые нужны без интернета: билеты, каталог, площадки
const API_OFFLINE = /^\/api\/(me|catalog|bookings(\/[^/]+)?|stadium(\/my)?|theatre(\/my)?|stadium\/matches\/[^/]+|theatre\/shows\/[^/]+)$/;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => Promise.allSettled(FILES.map((f) => c.add(f)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.endsWith('-shell') && k !== SHELL).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// пуш-напоминание «через 3 часа, ваш вход — …»
self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { title: '3D Ticket', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || '3D Ticket', {
    body: d.body || '', icon: '/icon-192.png', badge: '/icon-192.png', tag: d.url || 'reminder', data: { url: d.url || '/#/tickets' }, vibrate: [100, 50, 100],
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || '/#/tickets';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const w = list.find((c) => 'focus' in c);
    if (w) { w.navigate(url); return w.focus(); }
    return self.clients.openWindow(url);
  }));
});

// выход из аккаунта — удалить сохранённые личные данные (билеты)
self.addEventListener('message', (e) => {
  if (e.data === 'clear-user') e.waitUntil(caches.delete(API));
});

async function networkFirst(req, cacheName, fallbackUrl) {
  const cache = await caches.open(cacheName);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = (await cache.match(req)) || (fallbackUrl && (await caches.match(fallbackUrl)));
    if (hit) return hit;
    throw err;
  }
}

async function cacheFirst(req) {
  const hit = await caches.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === 'opaque') (await caches.open(CDN)).put(req, res.clone());
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) {
    // three.js, QR-коды, шрифты, постеры
    if (/cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com|image\.tmdb\.org/.test(url.host)) e.respondWith(cacheFirst(req));
    return;
  }
  if (url.pathname.startsWith('/api/')) {
    if (API_OFFLINE.test(url.pathname)) e.respondWith(networkFirst(req, API));
    return;
  }
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req, SHELL, '/')); return; }
  e.respondWith(networkFirst(req, SHELL));
});
