const CACHE_PREFIX = 'touchline-app-';
const CACHE_NAME = CACHE_PREFIX + '17';
const shellFiles = [
  './journey.js', './drills.js', './studio.css', './studio.js', './analysis.js', './analysis.css', './manager.js', './manager.css',
  './study.js', './build.js', './reads.js',
  './progress.css', './progress.js', './tactics.css', './tactics.js',
  './', './film.css', './film.js', './film-pitch.js', './brand.js',
  './course.js', './foundations.js', './klopp.js', './ancelotti.js', './simeone.js', './guardiola.js', './mourinho.js', './ferguson.js',
  './build-up.js', './final-third.js', './without-ball.js', './academy.html', './styles.css', './puzzles.js', './app.js',
  './pack-attack.js', './pack-defense.js', './pack-set-pieces.js', './pack-rules.js',
  './app.webmanifest', './touchline.svg', './touchline-192.png', './touchline-512.png', './touchline-mask.png', './touchline-180.png',
  './fonts/barlow-condensed.woff2', './fonts/dm-sans.woff2', './fonts/ibm-plex-mono.woff2'
];
const appURL = self.registration.scope;
const indexURL = new URL('./index.html', appURL).href;
const academyURL = new URL('./academy.html', appURL).href;
const pages = new Map([
  [appURL, appURL], [indexURL, appURL], [academyURL, academyURL],
  [new URL('./academy', appURL).href, academyURL]
]);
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
  // Mode links share the cached document, even when a browser forwards the fragment.
  const page = request.mode === 'navigate' && pages.get(request.url.split('#')[0]);
  if (page) {
    event.respondWith(caches.match(page, { cacheName: CACHE_NAME }).then(cached => {
      if (!cached) return fetch(request);
      // Static hosts may redirect .html to a clean URL. Navigation in manual
      // redirect mode needs the final document without the redirect history.
      if (cached.redirected) return new Response(cached.body, {
        status: cached.status, statusText: cached.statusText, headers: cached.headers
      });
      return cached;
    }));
  } else if (shellURLs.has(request.url)) {
    event.respondWith(caches.match(request, { cacheName: CACHE_NAME }).then(cached => cached || fetch(request)));
  }
});
