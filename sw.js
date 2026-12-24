const CACHE_NAME = "christmas-cheer-static-v1";
const STATIC_ASSETS = ["/css/style.css", "/js/script.js", "/icons/christmas-icon.svg"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS)));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))));
  self.clients.claim();
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  // Keep all HTML navigation network-only so the server-side Christmas Day
  // opening schedule cannot be bypassed by a cached page.
  if (request.method !== "GET" || url.origin !== self.location.origin || request.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname === "/") return;
  event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});