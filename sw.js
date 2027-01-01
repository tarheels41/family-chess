// The old address only forwards to playfamilychess.com. This replaces the old saved copy of the game with the forwarding page.
const C = 'family-chess';
self.addEventListener('install', e => e.waitUntil(caches.delete(C).then(() => caches.open(C)).then(c => c.add('./')).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { if (e.request.mode === 'navigate') e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => r.ok ? r : caches.match('./').then(k => k || r)).catch(() => caches.match('./'))); });
