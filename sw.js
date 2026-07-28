/* ============================================================
   BRÚJULA — service worker
   Guarda la app en caché para que abra sin internet y al instante.

   IMPORTANTE: cada vez que edites index.html, sube el número de
   VERSION (v1 → v2). Eso invalida la caché vieja y hace que el
   móvil se traiga la versión nueva. Si no lo subes, puede seguir
   abriendo la anterior durante días.
   ============================================================ */

const VERSION = 'brujula-v2';

const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

/* Instalación: precargamos el shell completo. */
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => c.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

/* Activación: fuera cachés de versiones anteriores. */
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Estrategia: responder de caché al instante y revalidar por detrás
   (stale-while-revalidate). Sin conexión funciona igual; con conexión
   la siguiente apertura ya trae los cambios. */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req, { ignoreSearch: true });

    const fresco = fetch(req).then(res => {
      if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
      return res;
    }).catch(() => null);

    if (hit) {
      e.waitUntil(fresco);
      return hit;
    }

    const res = await fresco;
    if (res) return res;

    /* Sin caché y sin red: si es una navegación, servimos la app. */
    if (req.mode === 'navigate') {
      const shell = await cache.match('./index.html');
      if (shell) return shell;
    }
    return new Response('Sin conexión', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  })());
});
