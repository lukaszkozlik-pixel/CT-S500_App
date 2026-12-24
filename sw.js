const CACHE_NAME = 'cts500-central-v5.2';
const CORE_ASSETS = [
  './akordy.html',
  './CT_S500/ct_s500_tony_rytmy.html',
  './CT_S500/ct_s500_tony_rytmy_dane.js',
  './CT_S500/ct_s500_tryby_akordow.html',
  './icon-192.png',
  './icon-512.png',
  './index.html',
  './manifest.webmanifest',
  './metronome.html',
  './CTK_900/ctk_900_tony_rytmy.html',
  './CTK_900/ctk_900_tony_rytmy_dane.js',
  './wake-lock.js',
  './rytmomat.html',
  './gitara/gitara.html',
  './gitara/nuty.html',
  './gitara/gitara.css',
  './gitara/gitara-common.js',
  './gitara/riffy-engine.js',
  './gitara/riffy-player.js',
  './gitara/riffy.css',
  './gitara/riffy.html',
  './gitara/riffy.js',
  './gitara/drums.js',
  './gitara/band.js',
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS).catch(() => {}))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // Network First dla nawigacji i dokumentów HTML — świeża wersja z serwera, fallback do cache offline
  if (event.request.mode === 'navigate' || event.request.destination === 'document') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Cache First z aktualizacją w tle dla pozostałych zasobów
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
