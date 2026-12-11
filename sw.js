// ExaTV service worker — only exists so browsers consider the site "installable".
// It does not cache or change any request; everything still loads fresh from the network.
const VERSION = "exatv-v1";
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => { self.clients.claim(); });
self.addEventListener("fetch", (e) => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
