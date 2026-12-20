const CACHE_PREFIX = 'touchline-app-';
const CACHE_NAME = CACHE_PREFIX + '7';
const shellFiles = [
  './', './matchday.html', './film.css', './film.js', './film-pitch.js', './brand.js',
  './course.js', './guardiola.js', './mourinho.js', './ferguson.js',
  './build-up.js', './final-third.js', './without-ball.js', './match.css', './match.js', './fixtures.js', './engine.js', './pitch.js',
  './stadium.js', './avatars.js', './players.js', './academy.html', './styles.css', './puzzles.js', './app.js',
  './pack-attack.js', './pack-defense.js', './pack-set-pieces.js', './pack-rules.js',
  './app.webmanifest', './icon.png', './icon-large.png', './icon-maskable.png', './apple-touch-icon.png',
  './fonts/barlow-condensed.woff2', './fonts/dm-sans.woff2', './fonts/ibm-plex-mono.woff2'
];
const appURL = self.registration.scope;
const indexURL = new URL('./index.html', appURL).href;
const shellURLs = new Set(shellFiles.map(path => new URL(path, appURL).href));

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
  if (request.method !== 'GET' || !request.url.startsWith(appURL)) return;
  if (request.mode === 'navigate' && (request.url === appURL || request.url === indexURL)) {
    event.respondWith(caches.match(appURL, { cacheName: CACHE_NAME }).then(cached => cached || fetch(request)));
  } else if (shellURLs.has(request.url)) {
    event.respondWith(caches.match(request, { cacheName: CACHE_NAME }).then(cached => cached || fetch(request)));
  }
});
