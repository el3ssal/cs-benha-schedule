/* sw.js — PWA service worker (must stay at the published site root).
 * Cache-first app shell; network-first demo schedule data. Only successful
 * same-origin responses are cached. Bump CACHE_VERSION with shell changes;
 * scripts/check_site.py enforces the version marker below.
 */

const CACHE_VERSION = "v5-2745e9ebada7";
const CACHE_NAME = "cs-benha-schedule-" + CACHE_VERSION;
const SHELL_FILES = [
  "./",
  "./index.html",
  "./css/style.css",
  "./css/print.css",
  "./js/app.js",
  "./js/data.js",
  "./js/ics.js",
  "./manifest.json",
  "./og-image.png",
  "./icons/favicon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./fonts/cairo-400-arabic.woff2",
  "./fonts/cairo-400-latin.woff2",
];
/* All split data files (index/meta/level-<n>) are network-first with a
 * runtime-cache fallback, so a visited level keeps working offline. */
const DATA_PATTERN = /\/data\/[^/]+\.json$/;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_FILES))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name))),
      )
      .then(() => self.clients.claim()),
  );
});
function cacheable(request, response) {
  const url = new URL(request.url);
  return (
    request.method === "GET" &&
    url.origin === self.location.origin &&
    response &&
    response.ok &&
    (response.type === "basic" || response.type === "default")
  );
}
async function put_cache(request, response) {
  if (!cacheable(request, response)) return;
  const cache = await caches.open(CACHE_NAME);
  await cache.put(request, response.clone());
}
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const is_data = DATA_PATTERN.test(url.pathname);
  if (is_data) {
    event.respondWith(
      fetch(request)
        .then(async (response) => {
          await put_cache(request, response);
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          return (
            cached ||
            new Response(JSON.stringify({ error: "offline" }), {
              status: 503,
              headers: { "Content-Type": "application/json" },
            })
          );
        }),
    );
    return;
  }
  event.respondWith(
    caches.match(request, { ignoreSearch: request.mode === "navigate" }).then(async (cached) => {
      if (cached) return cached;
      const response = await fetch(request);
      await put_cache(request, response);
      return response;
    }),
  );
});
