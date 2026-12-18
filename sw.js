/* شهادة إنجاز وتحفيز — Service Worker: الموقع يشتغل أوفلاين بعد أول زيارة */
var CACHE = 'shahadatayn-v14';
var ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/app.js',
  './js/render.js',
  './js/zip.js',
  './js/xlsx.js',
  './js/pdf.js',
  './manifest.webmanifest',
  './assets/logo.png',
  './assets/logo-tashih.png',
  './assets/logo-bidaya.png',
  './assets/seal-tashih.png',
  './assets/logo-en.png',
  './assets/logo-es.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-180.png',
  './assets/icon-maskable-192.png',
  './assets/icon-maskable-512.png',
  './assets/og.png',
  './assets/fonts/cairo-var-arabic.woff2',
  './assets/fonts/almarai-400-arabic.woff2',
  './assets/fonts/almarai-700-arabic.woff2',
  './assets/fonts/tajawal-400-arabic.woff2',
  './assets/fonts/tajawal-700-arabic.woff2',
  './assets/fonts/elmessiri-400-arabic.woff2',
  './assets/fonts/arefruqaa-400-arabic.woff2',
  './assets/fonts/arefruqaa-700-arabic.woff2',
  './assets/fonts/rakkas-400-arabic.woff2',
  './assets/fonts/cairo-var-latin.woff2',
  './assets/fonts/amiri-400-arabic.woff2',
  './assets/fonts/amiri-700-arabic.woff2',
  './assets/fonts/reemkufi-600-arabic.woff2',
  './assets/fonts/notonaskh-400-arabic.woff2',
  './assets/fonts/inter-var-latin.woff2',
  './assets/fonts/playfair-700-latin.woff2'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(ASSETS.map(function (u) {
        return c.add(new Request(u, { cache: 'reload' })).catch(function () { });
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || req.url.indexOf('http') !== 0) return;

  /* صفحات التنقل: الإنترنت أولًا لو موجود، والكاش بديل — فالموقع بياخد آخر نسخة وهو متصل، وبيفتح عادي أوفلاين */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () { });
        }
        return res;
      }).catch(function () {
        return caches.match(req, { ignoreSearch: true }).then(function (hit) {
          return hit || caches.match('./index.html').then(function (r) { return r || caches.match('./'); });
        });
      })
    );
    return;
  }

  /* بقية الملفات: الكاش أولًا للسرعة، وتحديث في الخلفية لو الإنترنت متاح */
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      var fresh = fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function () { });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || fresh;
    })
  );
});
