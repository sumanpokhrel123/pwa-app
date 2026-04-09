const CACHE_NAME = "suppo-cache-v1";
const urlsToCache = [
  "/pwa-app/",
  "/pwa-app/index.html",
  "/pwa-app/icon-192.png",
  "/pwa-app/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
