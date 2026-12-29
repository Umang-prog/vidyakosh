const CACHE_NAME = "vidyakosh-pwa-v10";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./src/craft.css",
  "./src/app-innovations.js",
  "./src/constellation.js",
  "./src/workspace.js",
  "./src/tts-queue.js",
  "./src/ask-corpus.js",
  "./shards/vedanta-consciousness.txt",
  "./shards/siddhanta-astronomy.json",
  "./assets/portal.webp",
  "./assets/mind.webp",
  "./assets/astrolabe.webp",
  "./assets/quantum.webp",
  "./assets/math.webp",
  "./assets/earth.webp",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
