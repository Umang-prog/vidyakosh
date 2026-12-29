const CACHE_NAME = "vidyakosh-pwa-v14";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./src/sanctuary/sanctuary.css",
  "./dist/sanctuary.bundle.js",
  "./assets/hero-backdrop.webp",
  "./assets/orb-science.webp",
  "./assets/orb-astronomy.webp",
  "./assets/orb-physics.webp",
  "./assets/orb-chemistry.webp",
  "./assets/orb-biology.webp",
  "./assets/orb-mathematics.webp",
  "./assets/orb-psychology.webp",
  "./assets/orb-yoga.webp",
  "./assets/orb-vedas.webp",
  "./assets/orb-philosophy.webp",
  "./assets/orb-geology.webp",
  "./assets/orb-siddhanta.webp",
  "./assets/cat-mind.webp",
  "./assets/cat-quantum.webp",
  "./assets/cat-esoteric.webp",
  "./assets/cat-earth.webp",
  "./assets/cat-medicine.webp",
  "./assets/cat-tech.webp",
  "./shards/shiv-shakti-tattvas.json",
  "./shards/vedanta-consciousness.txt",
  "./shards/siddhanta-astronomy.json",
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
  const url = new URL(event.request.url);
  const isCode = url.pathname.endsWith(".html") || url.pathname.endsWith(".css") || url.pathname.endsWith(".js") || url.pathname.endsWith("/");

  if (isCode) {
    // Network-first for HTML/CSS/JS so updates apply cleanly, offline fallback via cache
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      });
    })
  );
});
