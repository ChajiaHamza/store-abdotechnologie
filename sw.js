/* Abdo Technologie — service worker.
   It exists only so the store and the panel can be installed on a phone.
   It caches nothing: every request goes straight to the network, so a
   product, price or order is never served from an old copy. */
self.addEventListener("install", () => { self.skipWaiting(); });
self.addEventListener("activate", (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(fetch(event.request));
});
