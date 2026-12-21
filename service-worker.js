const CACHE_NAME = 'anatomy-human-muscles-v8';
const APP_SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png", "./icons/favicon-32.png", "./atlas/fig122.jpg", "./atlas/fig123.jpg", "./atlas/fig124.jpg", "./atlas/fig125.jpg", "./atlas/fig127.jpg", "./atlas/fig128.jpg", "./atlas/fig129.jpg", "./atlas/fig130.jpg", "./atlas/fig132.jpg", "./atlas/fig136.jpg", "./atlas/fig137.jpg", "./atlas/fig138.jpg", "./atlas/fig139.jpg", "./atlas/fig140.jpg", "./atlas/fig141.jpg", "./atlas/fig145.jpg", "./atlas/fig146.jpg", "./atlas/fig147.jpg", "./atlas/fig148.jpg", "./atlas/fig149.jpg", "./atlas/fig153_anterior.jpg", "./atlas/fig154_posterior_shoulder.jpg", "./atlas/fig155_anterior_superficial.jpg", "./atlas/fig156_anterior_deep.jpg", "./atlas/fig157_pronator.jpg", "./atlas/fig158_posterior_forearm.jpg", "./atlas/fig160_palmar_hand.jpg", "./atlas/fig162_interossei_hand.jpg", "./atlas/fig170.jpg", "./atlas/fig171.jpg", "./atlas/fig172.jpg", "./atlas/fig173.jpg", "./atlas/fig174.jpg", "./atlas/fig175.jpg", "./atlas/fig176.jpg", "./atlas/fig177.jpg", "./atlas/fig178.jpg", "./atlas/fig179.jpg", "./atlas/fig180.jpg", "./atlas/fig181.jpg", "./atlas/fig182.jpg", "./atlas/fig183.jpg", "./atlas/fig184.jpg", "./atlas/fig185.jpg", "./atlas/fig200.jpg"];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => { const copy=response.clone(); caches.open(CACHE_NAME).then(cache=>cache.put('./index.html',copy)); return response; }).catch(()=>caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(request).then(cached=>cached || fetch(request).then(response=>{ if(response && response.ok){const copy=response.clone(); caches.open(CACHE_NAME).then(cache=>cache.put(request,copy));} return response; })));
});
