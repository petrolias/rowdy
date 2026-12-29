/* Play offline: keeps a copy of the page on the device. The newest page from the network always wins; the copy is for when there is none. */
var CACHE = 'rowdy-offline', PAGE = './', SLOW_MS = 4000;

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.add(PAGE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('fetch', function (e) {
  // only the page itself, from where it came: nothing else is touched
  var url = new URL(e.request.url), home = new URL(self.registration.scope);
  if (e.request.mode !== 'navigate' || url.origin !== home.origin || (url.pathname !== home.pathname && url.pathname !== home.pathname + 'index.html')) return;
  var fresh = fetch(e.request).then(function (res) {
    if (!res.ok) return res;
    var copy = res.clone(), done = function () { return res; };
    return caches.open(CACHE).then(function (c) { return c.put(PAGE, copy); }).then(done, done);
  });
  e.waitUntil(fresh.catch(function () { /* no network */ }));
  e.respondWith(caches.match(PAGE).then(function (saved) {
    if (!saved) return fresh;
    var slow = new Promise(function (give) { setTimeout(function () { give(saved); }, SLOW_MS); });
    return Promise.race([fresh.then(function (res) { return res.ok ? res : saved; }, function () { return saved; }), slow]);
  }));
});
