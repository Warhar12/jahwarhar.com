// OrganoBoard service worker (v9.9): lets the game install as an app and open quickly.
// Online rooms still need the internet; the game page itself is refreshed whenever the network is there.
const CACHE = 'organoboard-v9-9';
const CORE = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'assets/organoboard.css?v=9.9'];
// v9.8: the pictures live in their own files; the installed app keeps them all for offline play
const ASSETS = ["assets/brand/department-logo.jpg", "assets/cards/LOT_1.jpg", "assets/cards/LOT_3.jpg", "assets/cards/LOT_6.jpg", "assets/cards/LOT_9.jpg", "assets/cards/LOT_11.jpg", "assets/cards/LOT_13.jpg", "assets/cards/LOT_16.jpg", "assets/cards/LOT_19.jpg", "assets/cards/LOT_21.jpg", "assets/cards/LOT_23.jpg", "assets/cards/LOT_28.jpg", "assets/cards/LOT_29.jpg", "assets/cards/COND_ALKENE.jpg", "assets/cards/COND_ALKANE.jpg", "assets/cards/COND_ALCOHOL.jpg", "assets/cards/COND_HALOALKANE.jpg", "assets/cards/COND_CARBOXYLIC_ACID.jpg", "assets/cards/COND_KETONE.jpg", "assets/cards/REACT_ALCOHOL.jpg", "assets/cards/REACT_HALOALKANE.jpg", "assets/cards/REACT_CARBOXYLIC_ACID.jpg", "assets/cards/REACT_KETONE.jpg", "assets/cards/REACT_ALKANE.jpg", "assets/cards/REACT_ALKENE.jpg", "assets/notes/note-100.jpg", "assets/notes/note-10.jpg", "assets/notes/note-50.jpg", "assets/notes/note-200.jpg", "assets/notes/note-500.jpg", "assets/brand/organoboard-icon.png"];
const CDN = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE).catch(() => {}).then(() => Promise.all(ASSETS.map(u => c.add(u).catch(() => {}))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('organoboard-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.includes('/api/')) return;            // relay logins are never cached
  if (url.hostname.endsWith('peerjs.com')) return;        // the online room server
  if (req.mode === 'navigate') {
    // the game page: newest from the network, the saved copy when offline
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })
      .catch(() => caches.match(req).then(r => r || caches.match('./'))));
    return;
  }
  const sameSite = url.origin === self.location.origin;
  if (sameSite || CDN.some(h => url.hostname === h)) {
    // icons and libraries: the saved copy at once, refreshed in the background
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});
