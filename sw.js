self.addEventListener('install', (e) => {
  console.log('Service Worker: Installed');
});

self.addEventListener('fetch', (e) => {
  // Hii inaruhusu App kufunguka haraka
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});