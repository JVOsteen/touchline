const CACHE_PREFIX = 'touchline-app-';
const CACHE_NAME = CACHE_PREFIX + '3';
const shellFiles = [
  './index.html', './styles.css', './puzzles.js', './app.js',
  './pack-attack.js', './pack-defense.js', './pack-set-pieces.js', './pack-rules.js',
  './app.webmanifest', './icon.png', './icon-large.png', './icon-maskable.png', './apple-touch-icon.png',
  './fonts/barlow-condensed.woff2', './fonts/dm-sans.woff2', './fonts/ibm-plex-mono.woff2'
];
const indexURL = new URL('./index.html', self.registration.scope).href;
const shellURLs = new Set(shellFiles.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(shellFiles.map(path => new Request(path, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(names.filter(name => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME).map(name => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate' && (request.url === self.registration.scope || request.url === indexURL)) {
    event.respondWith(caches.match(indexURL, { cacheName: CACHE_NAME }).then(cached => cached || fetch(request)));
  } else if (shellURLs.has(request.url)) {
    event.respondWith(caches.match(request, { cacheName: CACHE_NAME }).then(cached => cached || fetch(request)));
  }
});
