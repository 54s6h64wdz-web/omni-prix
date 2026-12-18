// Simulateur mobile — service worker : page et fichiers gardés pour l'usage hors ligne.
// Toujours le réseau d'abord (prix frais), la dernière copie seulement si internet ne répond pas.
const CACHE = 'simu-mobile-1.0-v6.54';
const COQUILLE = ['./', 'index.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(COQUILLE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if(r.method !== 'GET' || u.origin !== location.origin) return;
  const cle = u.origin + u.pathname;
  e.respondWith(fetch(r).then(res => {
    if(res && res.ok) { const copie = res.clone(); caches.open(CACHE).then(c => c.put(cle, copie)); }
    return res;
  }).catch(() => caches.match(cle).then(x => x || caches.match(r, {ignoreSearch: true})).then(x => x || Response.error())));
});
