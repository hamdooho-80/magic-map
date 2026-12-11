// Offline support: keeps the app files on the tablet so it opens without internet.
const CACHE = 'magic-map-v8';
const FILES = ['./', './index.html', './worlds/word-picnic.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './voice/ai.js',
  './voice/b001.mp3', './voice/b002.mp3', './voice/b003.mp3', './voice/b004.mp3', './voice/b005.mp3', './voice/b006.mp3', './voice/b007.mp3', './voice/b008.mp3', './voice/b009.mp3', './voice/b010.mp3', './voice/b011.mp3', './voice/b012.mp3', './voice/b013.mp3', './voice/b014.mp3', './voice/b015.mp3', './voice/b016.mp3', './voice/b017.mp3', './voice/b018.mp3', './voice/b019.mp3', './voice/b020.mp3', './voice/b021.mp3', './voice/b022.mp3', './voice/b023.mp3', './voice/b024.mp3', './voice/b025.mp3', './voice/h001.mp3', './voice/h002.mp3', './voice/h003.mp3', './voice/h004.mp3', './voice/h005.mp3', './voice/h006.mp3', './voice/h007.mp3', './voice/h008.mp3', './voice/h009.mp3', './voice/h010.mp3', './voice/h011.mp3', './voice/h012.mp3', './voice/h013.mp3', './voice/h014.mp3', './voice/h015.mp3', './voice/h016.mp3', './voice/h017.mp3', './voice/h018.mp3', './voice/h019.mp3', './voice/h020.mp3', './voice/h021.mp3', './voice/h022.mp3', './voice/h023.mp3', './voice/h024.mp3', './voice/h025.mp3', './voice/h026.mp3', './voice/h027.mp3', './voice/h028.mp3', './voice/h029.mp3', './voice/h030.mp3', './voice/h031.mp3', './voice/h032.mp3', './voice/h033.mp3', './voice/h034.mp3', './voice/h035.mp3', './voice/h036.mp3', './voice/h037.mp3', './voice/h038.mp3', './voice/h039.mp3', './voice/h040.mp3', './voice/h041.mp3', './voice/h042.mp3', './voice/h043.mp3', './voice/h044.mp3', './voice/h045.mp3', './voice/h046.mp3', './voice/h047.mp3', './voice/h048.mp3', './voice/h049.mp3', './voice/h050.mp3', './voice/h051.mp3', './voice/h052.mp3', './voice/h053.mp3', './voice/h054.mp3', './voice/h055.mp3', './voice/h056.mp3', './voice/h057.mp3', './voice/h058.mp3', './voice/h059.mp3', './voice/h060.mp3', './voice/h061.mp3', './voice/h062.mp3', './voice/h063.mp3', './voice/h064.mp3', './voice/h065.mp3', './voice/h066.mp3', './voice/h067.mp3', './voice/h068.mp3', './voice/h069.mp3', './voice/h070.mp3', './voice/h071.mp3', './voice/h072.mp3', './voice/h073.mp3', './voice/h074.mp3', './voice/h075.mp3', './voice/h076.mp3', './voice/h077.mp3', './voice/h078.mp3', './voice/h079.mp3', './voice/h080.mp3', './voice/h081.mp3', './voice/h082.mp3', './voice/h083.mp3', './voice/h084.mp3', './voice/h085.mp3', './voice/h086.mp3', './voice/h087.mp3', './voice/h088.mp3', './voice/h089.mp3', './voice/h090.mp3', './voice/h091.mp3'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// App files: try the network first so updates arrive, fall back to the saved copy offline.
// Fonts: use the saved copy first.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (isFont) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res;
    })));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, {ignoreSearch: true}).then(hit => hit || caches.match('./index.html'))));
});
