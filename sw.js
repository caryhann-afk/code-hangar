// Code Hangar service worker: makes the site installable and quick to open.
//
// - The page, lessons, and manifest: always try the network first, so updates
//   show up right away; fall back to the saved copy when offline.
// - The editor bundle, Markdown formatter, and icons: use the saved copy (they rarely change;
//   bump VERSION when they do).
// - Running code and sync go to the Worker on another address and are never cached.

const VERSION = "v2";
const CACHE = "code-hangar-" + VERSION;
const PRECACHE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "lessons/index.json",
  "vendor/codemirror.js",
  "vendor/marked.min.js",
  "vendor/fengari.js",
  "runner/core.js",
  "runner/worker.js",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-64.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("code-hangar-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return;

  const longLived = url.pathname.includes("/vendor/") || url.pathname.includes("/icons/");
  if (longLived) {
    event.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => save(req, res)))
    );
  } else {
    event.respondWith(
      fetch(req)
        .then((res) => save(req, res))
        .catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("index.html")))
    );
  }
});

function save(req, res) {
  if (res.ok) {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy));
  }
  return res;
}
