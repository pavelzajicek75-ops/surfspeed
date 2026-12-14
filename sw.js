// Network-first service worker: always tries fresh files, falls back to the last cached copy when offline.
const CACHE = "speedlog-v43";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== "speedlog-share").map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const req = e.request;
  // Android "Share -> SpeedLog": keep the received files, then open the upload page
  if (req.method === "POST" && new URL(req.url).pathname.endsWith("/share-target")) {
    e.respondWith((async () => {
      try {
        const fd = await req.formData(), c = await caches.open("speedlog-share");
        for (const f of fd.getAll("files")) if (f && f.name) await c.put(new Request("./shared/" + encodeURIComponent(f.name)), new Response(f));
      } catch {}
      return Response.redirect("./#/upload/shared", 303);
    })());
    return;
  }
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; })
      .catch(() => caches.match(req).then((m) => m || caches.match("index.html")))
  );
});
