/* NOORY — offline app shell. Bump this version whenever app files change. */
const CACHE_NAME = "noory-shell-2026-12-02-v5";
const CORE_FILES = [
  "./aden-cisterns.css",
  "./aden-cisterns.js",
  "./assets/icons/noory-180.png",
  "./assets/icons/noory-192.png",
  "./assets/icons/noory-512.png",
  "./audio.js",
  "./character-manager.css",
  "./character-manager.js",
  "./characters.css",
  "./characters.js",
  "./cinema.css",
  "./cinema.js",
  "./contract.js",
  "./dialogues.js",
  "./dressup.css",
  "./dressup.js",
  "./engine.js",
  "./farewell.css",
  "./farewell.js",
  "./flowers.css",
  "./flowers.js",
  "./index.html",
  "./luxury-restaurant.css",
  "./luxury-restaurant.js",
  "./magazine.css",
  "./magazine.js",
  "./manifest.webmanifest",
  "./ohwow.css",
  "./ohwow.js",
  "./pwa.js",
  "./restaurant-joke.css",
  "./restaurant-joke.js",
  "./scenes.js",
  "./state.js",
  "./styles.css",
  "./supermarket.css",
  "./supermarket.js",
  "./waffles.css",
  "./waffles.js"
];
const CHARACTER_FILES = [
  "./assets/characters/couple-hugging.webp",
  "./assets/characters/couple-kissing.webp",
  "./assets/characters/couple-selfie.webp",
  "./assets/characters/couple-sitting.webp",
  "./assets/characters/couple-walking.webp",
  "./assets/characters/naji-casual.webp",
  "./assets/characters/naji-cinema.webp",
  "./assets/characters/naji-default.webp",
  "./assets/characters/naji-dinner.webp",
  "./assets/characters/naji-formal.webp",
  "./assets/characters/noor-casual.webp",
  "./assets/characters/noor-cinema.webp",
  "./assets/characters/noor-default.webp",
  "./assets/characters/noor-dinner.webp",
  "./assets/characters/noor-elegant.webp"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    // The app shell is essential; character art is cached individually so one
    // quota failure cannot prevent the application itself from going offline.
    await cache.addAll(CORE_FILES);
    await Promise.all(CHARACTER_FILES.map(async path => {
      try { await cache.add(path); } catch (error) { /* retain the working shell */ }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("noory-shell-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE_NAME);
        cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      if (request.mode === "navigate") return caches.match("./index.html");
      throw error;
    }
  })());
});
