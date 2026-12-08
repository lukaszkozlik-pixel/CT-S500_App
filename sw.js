const CACHE_NAME = 'cts500-central-v4.2';
const CORE_ASSETS = [
  './akordy.html',
  './ct_s500_active_dsp.html',
  './ct_s500_active_dsp.js',
  './ct_s500_metronome.html',
  './ct_s500_metronome.js',
  './ct_s500_tony_rytmy.html',
  './cts500_tony_rytmy.js',
  './ct_s500_tryby_akordow.html',
  './icon-192.png',
  './icon-512.png',
  './index.html',
  './manifest.webmanifest',
  './metronome.html',
  './ctk_900_tony_rytmy.html',
  './ctk_900_tony_rytmy.js',
  './cts500_mapa_galek.html',
  './cts500_arp_harmonize.html',
  './cts500_wu_bt10.html'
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