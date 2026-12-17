// Hors-cases : service worker de l'app (PWA).
// Pages : réseau d'abord, copie gardée pour le mode hors ligne. Les pages sont chiffrées, la copie ne révèle rien.
// Images et scripts : copie servie tout de suite, mise à jour en arrière-plan.
var VERSION = '2026-12-17';
var CACHE = 'hors-cases-' + VERSION;
var BASE = new URL('./', self.location).pathname; // /spa/
var PRECACHE = ['pwa.js', 'tactile.js', 'manifest.webmanifest', 'en/manifest.webmanifest', 'img/favicon.svg', 'img/favicon-32.png',
  'img/apple-touch-icon.png', 'img/icon-192.png', 'img/icon-512.png', 'img/icon-maskable-192.png', 'img/icon-maskable-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE)
    .then(function (c) { return c.addAll(PRECACHE.map(function (p) { return BASE + p; })); })
    .then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys()
    .then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('hors-cases-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.clients.claim(); }));
});

// La page qui enregistre le service worker n'est pas passée par lui : elle demande qu'on la garde aussi.
self.addEventListener('message', function (e) {
  var d = e.data || {};
  if (d.type !== 'garder' || !Array.isArray(d.urls)) return;
  var urls = d.urls.filter(function (u) { try { var x = new URL(u, self.location); return x.origin === self.location.origin && x.pathname.indexOf(BASE) === 0; } catch (err) { return false; } });
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(urls.map(function (u) {
      return c.match(u, { ignoreSearch: true }).then(function (r) { return r || fetch(u).then(function (res) { if (res.ok) return c.put(u, res); }).catch(function () {}); });
    }));
  }));
});

function garder(req, res) {
  if (res && res.ok && res.type === 'basic') { var copie = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copie); }); }
  return res;
}

function horsLigne(en) {
  var html = en
    ? '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Hors-cases · Offline</title>'
      + '<body style="font-family:Archivo,Helvetica Neue,Arial,sans-serif;max-width:32em;margin:0 auto;padding:40px 18px;line-height:1.55">'
      + '<h1 style="font-weight:800">You are offline</h1><p>This page has not been opened on this device yet. Connect to the Internet to see it.</p>'
      + '<p><a href="' + BASE + 'en/">Back to the directory</a></p></body></html>'
    : '<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Hors-cases · Hors ligne</title>'
      + '<body style="font-family:Archivo,Helvetica Neue,Arial,sans-serif;max-width:32em;margin:0 auto;padding:40px 18px;line-height:1.55">'
      + '<h1 style="font-weight:800">Vous êtes hors ligne</h1><p>Cette page n’a pas encore été ouverte sur cet appareil. Reconnectez-vous à Internet pour la voir.</p>'
      + '<p><a href="' + BASE + '">Retour au répertoire</a></p></body></html>';
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.indexOf(BASE) !== 0) return;
  var en = url.pathname.indexOf(BASE + 'en/') === 0;
  var page = req.mode === 'navigate' || (req.headers.get('accept') || '').indexOf('text/html') !== -1;
  if (page) {
    e.respondWith(fetch(req).then(function (res) { return garder(req, res); }).catch(function () {
      return caches.match(req, { ignoreSearch: true })
        .then(function (r) { return r || caches.match(en ? BASE + 'en/' : BASE); })
        .then(function (r) { return r || caches.match(en ? BASE + 'en/index.html' : BASE + 'index.html'); })
        .then(function (r) { return r || horsLigne(en); });
    }));
    return;
  }
  e.respondWith(caches.match(req).then(function (r) {
    var reseau = fetch(req).then(function (res) { return garder(req, res); });
    if (r) { e.waitUntil(reseau.catch(function () {})); return r; }
    return reseau;
  }));
});
