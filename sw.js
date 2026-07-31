/*
 * Service worker - offline support and instant repeat visits.
 *
 * GitHub Pages serves everything with a short, unconfigurable cache lifetime,
 * so a returning visitor re-downloads the shell (~570 KB of script, style,
 * engine and fonts) far more often than it actually changes. This caches that
 * shell locally and serves it straight from disk.
 *
 * Two strategies, chosen by what the request is:
 *
 *   - The shell (HTML, CSS, JS, fonts): stale-while-revalidate. The cached copy
 *     answers immediately, and a fresh copy is fetched in the background for
 *     next time. Never leaves the visitor looking at a spinner, and never more
 *     than one visit behind.
 *   - Photos and the OG card: cache-first, and kept. They are content-addressed
 *     in practice - build_photos.py writes a new filename per size, and an
 *     edited photo is a new file - so a hit is always correct.
 *
 * Anything else (the live ISS API above all) is left alone: it never touches
 * the cache and fails the way the page already expects it to.
 *
 * Bump SHELL_CACHE when the shell changes shape; old caches are swept on
 * activate. Photo caches survive that on purpose - re-downloading 17 MB of
 * thumbnails because a CSS rule changed would defeat the point.
 */

// v2: the elevation/type/section-scrim redesign changed index.html, style.css
// and script.js together. Without the bump, stale-while-revalidate would serve
// a returning visitor the old shell for one more visit - and briefly pair a new
// stylesheet with old markup.
// v3: same again for the layout pass - single-column section headings, folded
// filter rows, hover-only photo captions and the full-bleed void sections all
// land across the same three files, and the new markup needs the new CSS.
const SHELL_CACHE = "site-shell-v1";
const ASSET_CACHE = "site-assets-v1";
const KEEP = [SHELL_CACHE, ASSET_CACHE];

// Fetched and cached up front, on install. Deliberately just the critical path:
// the four extra font weights and the gallery arrive on demand.
const SHELL = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./spacetime-engine.js",
    "./photos.js",
    "./favicon.svg",
    "./site.webmanifest",
    "./fonts/inter-latin-400.woff2",
    "./fonts/inter-latin-800.woff2"
];

self.addEventListener("install", (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(SHELL_CACHE);
        // Individually, not addAll: one 404 in the list must not abandon the
        // whole install and leave the visitor with no cache at all.
        await Promise.all(SHELL.map((url) =>
            cache.add(new Request(url, { cache: "reload" })).catch(() => {})));
        self.skipWaiting();
    })());
});

self.addEventListener("activate", (event) => {
    event.waitUntil((async () => {
        const names = await caches.keys();
        await Promise.all(names.filter((n) => !KEEP.includes(n)).map((n) => caches.delete(n)));
        await self.clients.claim();
    })());
});

function isAsset(url) {
    return url.pathname.includes("/images/") ||
           url.pathname.endsWith(".woff2") ||
           url.pathname.endsWith("og.jpg") ||
           url.pathname.endsWith("apple-touch-icon.png");
}

self.addEventListener("fetch", (event) => {
    const req = event.request;
    if (req.method !== "GET") return;

    const url = new URL(req.url);
    // Third-party requests - the live ISS position - are none of our business.
    if (url.origin !== self.location.origin) return;

    if (isAsset(url)) {
        event.respondWith((async () => {
            const cache = await caches.open(ASSET_CACHE);
            const hit = await cache.match(req);
            if (hit) return hit;
            const res = await fetch(req);
            // Opaque or failed responses are not worth storing.
            if (res && res.ok) cache.put(req, res.clone());
            return res;
        })());
        return;
    }

    event.respondWith((async () => {
        const cache = await caches.open(SHELL_CACHE);
        const hit = await cache.match(req, { ignoreSearch: true });
        const fresh = fetch(req).then((res) => {
            if (res && res.ok) cache.put(req, res.clone());
            return res;
        }).catch(() => null);

        // Cached copy now; the network updates it for next time. With no cache
        // and no network, a navigation still gets the shell so the page loads.
        if (hit) return hit;
        const res = await fresh;
        if (res) return res;
        if (req.mode === "navigate") {
            const shell = await cache.match("./index.html");
            if (shell) return shell;
        }
        return Response.error();
    })());
});
