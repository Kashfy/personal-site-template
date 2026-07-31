# Technical documentation

An engineering reference for this site — what every file does, what every
function is for, how the pieces talk to each other, and which invariants must not
be broken.

For *how to use and operate* the site (adding photos, editing content, deploying,
troubleshooting) see **[MANUAL.md](MANUAL.md)**. For the marketing-level feature
list see **[README.md](README.md)**. This document is the one that explains the
machinery.

Line references are of the form `file.js:1234` and were accurate at the time of
writing; treat them as a starting point for a search, not as a guarantee.

---

## Table of contents

1. [System overview](#1-system-overview)
2. [Runtime lifecycle](#2-runtime-lifecycle)
3. [Tabs, slugs and scenes](#3-tabs-slugs-and-scenes)
4. [Cross-cutting contracts](#4-cross-cutting-contracts)
5. [Data model](#5-data-model)
6. [`script.js` — function reference](#6-scriptjs-function-reference)
7. [`spacetime-engine.js` — the Home engine](#7-spacetime-enginejs-the-home-engine)
8. [The rendering toolkit](#8-the-rendering-toolkit)
9. [`index.html` — document structure](#9-indexhtml-document-structure)
10. [`style.css` — organisation and tokens](#10-stylecss-organisation-and-tokens)
11. [`sw.js` — the service worker](#11-swjs-the-service-worker)
12. [The Python toolchain](#12-the-python-toolchain)
13. [Deployment](#13-deployment)
14. [Accessibility and progressive enhancement](#14-accessibility-and-progressive-enhancement)
15. [Invariants and gotchas](#15-invariants-and-gotchas)
16. [Known documentation drift](#16-known-documentation-drift)

---

## 1. System overview

### 1.1 What kind of application this is

A single-page, single-document, **zero-dependency static site**. There is no
bundler, no module system, no framework, no transpiler, and no build step in the
source tree. Three classic `<script>` tags load three global scripts in order:

```html
<script src="spacetime-engine.js"></script>   <!-- defines window.createSpacetimeLattice -->
<script src="photos.js"></script>             <!-- defines window.PHOTOS (generated) -->
<script src="script.js"></script>             <!-- everything else -->
```

Everything communicates through the global scope, `CustomEvent`s on `window`, and
a handful of `window.__*` state objects. That is a deliberate choice, not an
accident: the site must run from `file://`, from a bare `python -m http.server`,
and from GitHub Pages with equal fidelity, and every scene must be readable as one
continuous piece of prose-commented source.

CI *does* minify the shipped copies (see [§12](#12-cicd)), but the repository
always holds the readable source.

### 1.2 The organising idea

The site has four tabs. **Each tab is a scene**, and each scene is the same four
things:

| Layer | What it is |
| --- | --- |
| **Backdrop** | A full-viewport Canvas 2D simulation, fixed behind the content |
| **Content** | The tab's actual material (resume, project cards, gallery, contact) |
| **Telemetry** | A grid of live readout cards, each with its own micro-simulation canvas |
| **Equations** | A folded grid of the derivations behind the telemetry, each linked to a source |

| Tab | Backdrop | Telemetry cards | Equation cards |
| --- | --- | --- | --- |
| `home` | 4D void — flight through a tesseractic honeycomb | 14 | 8 |
| `projects` | Andromeda (M31) + the collision timeline | 36 | 9 |
| `photography` | Light & the lens | 24 | 9 |
| `contact` | Phased array + the real sky + live ISS | 22 | 8 |

The Home backdrop lives in its own file (`spacetime-engine.js`) because it is the
most complex and was designed to be swappable behind a stable control API. The
other three backdrops are functions inside `script.js`.

### 1.3 File map

| File | Lines | Role |
| --- | ---: | --- |
| `index.html` | 578 | The whole document: four tab panels, every canvas, every empty container the JS fills |
| `style.css` | 5104 | All styling, design tokens, motion, responsive and accessibility modes |
| `script.js` | 8932 | Profile data, scene bootstrapping, three backdrops, four telemetry grids, four equation grids, gallery, lightbox, palette, routing |
| `spacetime-engine.js` | 1109 | The Home backdrop engine (`createSpacetimeLattice`) |
| `photos.js` | 2286 | **Generated.** `window.PHOTOS` — the gallery data |
| `sw.js` | 119 | Service worker: shell + asset caching |
| `build_photos.py` | 884 | `images/` → `photos.js` + WebP thumbnail ladder |
| `build_og.py` | 269 | `og.jpg` + `apple-touch-icon.png`, drawn with the site's own geometry |

| `tag_photos.html` | 501 | Local-only visual tag editor writing `captions.json` |
| `captions.json` | — | Per-filename title/detail/tag overrides |
| `photo_dates.json` | — | Frozen gallery ordering ledger |
| `signatures.json` | — | Ownership ledger |
| `hooks/pre-commit` | 30 | Sign + rebuild + stage on commit |

---

## 2. Runtime lifecycle

### 2.1 Boot sequence

`script.js:381` — the single `DOMContentLoaded` handler. Order is load-bearing:

```
1.  window.PHOTOS → profile.photos          if photos.js delivered any
2.  initTabs()                              establishes the opening tab, dispatches
                                            the FIRST portfolio:tabchange
3.  eager chrome (registered AFTER initTabs, so none of them hear that first event):
      initSceneTransition()   warp overlay
      initLensTransition()    aperture iris overlay
      initSignalTransition()  scanline overlay
      initCommandPalette()    ⌘K console
      initScrollTriggers()    "scroll to" buttons
      initEquationFolds()     close the <details> grids
      initReveal()            scroll-reveal observer + progress bar
      initHomeArrival()       implosion / rack-focus on returning Home
      initSceneHints()        the interaction hint pill
4.  window.addEventListener("portfolio:tabchange", e => loadScene(e.detail.tab))
5.  loadScene(document.body.dataset.activeTab || "home")     the opening scene
6.  on window "load":  warmRemainingScenes()                 idle-time warm-up
                       registerServiceWorker()
```

The comment at `script.js:387` explains why the chrome registers *after*
`initTabs()`: a listener added while a `tabchange` is mid-dispatch never hears
that event, and arriving on a tab must not play the transition for *entering* it.

### 2.2 Lazy scenes

`SCENE_INIT` (`script.js:327`) maps a tab name to the list of initialisers that
build its scene. Nothing in it runs until that tab is first shown.

```js
const SCENE_INIT = {
    home:        [renderResume, renderAccomplishments, renderEquations,
                  initSpacetime, initTelemetry],
    projects:    [initProjectState, renderProjects, initProjectFilter,
                  initProjectGalaxy, initGalaxyReadout, renderGalaxyEquations],
    photography: [initGalleryState, renderPhotos, initLightbox, initPhotoFilter,
                  initPhotoSort, initPhotoGlobe, initLensOptics,
                  initOpticsReadout, renderOpticsEquations],
    contact:     [initTransmit, initSignalArray, initContactSky,
                  initArrayReadout, renderArrayEquations]
};
```

**Order within a list matters.** The photography list is the clearest case: the
comment at `script.js:337` records that `initGalleryState` must adopt any
`?sort`/`?tag` from the URL *before* `renderPhotos` draws the grid, so a shared
link never flashes the default gallery first.

`loadScene(tab)` (`script.js:351`):

- is idempotent — guarded by the `sceneLoaded` map,
- wraps each initialiser in `try/catch` so one failing scene cannot take the page
  down,
- calls `observeReveal()` afterwards, because the cards it just built need their
  scroll-reveal wiring,
- calls `refreshEquationFolds()`, because the fold summary can only count the
  cards once they exist.

`warmRemainingScenes()` (`script.js:368`) walks the unbuilt tabs one at a time
inside `requestIdleCallback` (with a `setTimeout` shim), so tab switching is
instant without paying the build cost up front.

### 2.3 Per-frame gating

Every animation loop in the codebase is gated the same way, and this pattern is
worth internalising because it is repeated a dozen times:

```js
function draw(now) {
    requestAnimationFrame(draw);                       // reschedule unconditionally
    if (now - last < PERF.frame) return;               // frame-rate cap
    last = now;
    if (document.body.dataset.activeTab !== "projects" // covered tab
        || document.hidden) return;                    // backgrounded page
    …
}
```

The RAF is rescheduled *before* the early returns, so a loop that stops drawing
never stops ticking, and resumes the instant its tab comes back. Readout micro-
simulations add a third gate — an `IntersectionObserver` per card
(`observeSimCards`, `script.js:300`) — so off-screen cards inside a long readout
do not draw at all.

---

## 3. Tabs, slugs and scenes

The single most important structural fact about this codebase: **a tab's slug is
an identifier, and it names a simulation, not a kind of content.**

`SITE.tabs` (`script.js`, top of file) is the source of truth:

```js
tabs: [
    { slug: "home",    label: "Home",    description: "…" },
    { slug: "galaxy",  label: "Galaxy",  description: "…" },
    { slug: "lens",    label: "Lens",    description: "…" },
    { slug: "contact", label: "Contact", description: "…" }
]
```

Everything tab-shaped derives from it:

| Derived | How |
| --- | --- |
| `TAB_NAMES` | `SITE.tabs.map(t => t.slug)` — the routing table |
| `TAB_META` | Built from `label` + `SITE.name` and `description`; drives the per-tab `<title>` and meta tags |
| The nav labels | `initTabs()` writes each `label` into its button's `textContent`. The markup ships the bare slug as the pre-JS fallback |
| The number keys | Position in the array, so `1`–`n` follows whatever is configured |
| The command palette | One row per tab, plus rows derived from the DOM (§3.3) |

### 3.1 Why the slugs are named after simulations

A slug appears in roughly forty places that are *not* configurable: `SCENE_INIT`
keys, `dataset.activeTab === "…"` guards inside each animation loop, and
`[data-panel="…"]` / `#panel-…` / `body[data-active-tab="…"]` rules in
`style.css` carrying each tab's accent. Making those read from config would mean
an indirection layer over a hand-written site, for no gain.

So instead the slugs were chosen to be things that do not need to change.
`galaxy` and `lens` name the backdrop, which is fixed; the content in front of
them is not. Someone putting essays on the second tab renames its `label` and
leaves `galaxy` alone, and nothing reads wrong.

`home` and `contact` keep their names because neither presumes anything.

### 3.2 `SCENE_INIT` and lazy scenes

Each slug keys an array of initialisers in `SCENE_INIT`. `loadScene(tab)` runs
them once, on first arrival at that tab, each wrapped in its own `try` so one
failing scene cannot take the page with it. What stays eager is anything that
must already be listening when a tab change happens — the transition overlays,
which would otherwise miss the very event that triggered them.

Order inside a scene's array is significant where noted in the source; the lens
scene in particular adopts URL state before rendering the grid the rest of the
scene reads.

### 3.3 Palette derivation

`buildItems()` inside `initCommandPalette` builds tab rows from `SITE.tabs`, then
walks each panel for `section[aria-label]` and any `[data-palette]` element:

- `.void-break` and `.observation` are skipped — scenery, not destinations.
- `data-palette="off"` excludes an element that would otherwise be picked up.
- `data-palette="Some name"` both opts an element in and overrides its label.
- Anything `hidden`, or inside a hidden element up to its panel, is skipped —
  which is why the geotag globe stays out until a geotagged photograph exists.

It runs on every open, so the palette always describes the page as it is now. Add
a section with an `aria-label` and it appears; delete one and its row goes. There
is no list to keep in step.

---

## 4. Cross-cutting contracts

### 4.1 Custom events

All four are dispatched on `window` and carry a `detail` object.

| Event | `detail` | Dispatched by | Consumed by |
| --- | --- | --- | --- |
| `portfolio:tabchange` | `{ tab }` | `activateTab()` inside `initTabs` | ~16 listeners: scene loading, all three transition overlays, every backdrop's visibility gate, the hint pill, `initHomeArrival`, the globe, `initSpacetime` |
| `portfolio:interacted` | `{ scene }` | Each scene, on first real interaction | `initSceneHints` — retires that scene's hint pill for the visit |
| `portfolio:openphoto` | `{ index }` | The geography globe; the command palette | `initLightbox` — opens the viewer at a `profile.photos` index |
| `portfolio:transmit` | `{ pulses }` | `initTransmit` on form submit | `initSignalArray` — launches the violet pulse train up the beam |

`portfolio:tabchange` is the spine of the application. It is dispatched *after*
`document.body.dataset.activeTab` has been updated, so any handler may read the
dataset and get the new value.

### 4.2 Published state objects

Backdrops publish; readouts subscribe by polling. There is no observer plumbing —
the readout loops simply read the global each tick, and every one of them tolerates
the global being absent.

| Global | Written by | Shape |
| --- | --- | --- |
| `window.__bhState` | `spacetime-engine.js` via `env.emitState` (throttled to ~66 ms) | `{ energy, shock, motion, feeding, hyper, cam, speed, doppler, fps, quality }` |
| `window.__galaxyState` | `initProjectGalaxy` each frame | `{ rot, rotations, stars, arms, novae, merger, epoch }` |
| `window.__lensState` | `initLensOptics` each frame | `{ f, fnum, D, focus, ev, shutter, iso, coc, sensorW, crop, fEq, … }` |
| `window.__lensFrame` | `loadOpticsFrame` / `clearOpticsFrame` | A photo's `optics` block plus `title`, `camera`, `lens`, `thumb`; `null` when the simulated lens is in use |
| `window.__arrayState` | `initSignalArray` each frame | `{ elevDeg, rangeKm, radialV, passP, manual }` |
| `window.__issLive` | `initContactSky` after a successful fetch | `{ lat, lon, altKm, velKmh, sunlit, look }` |

`window.__lensFrame` is the only one that is *written from outside* the scene that
reads it — the lightbox writes it, the lens simulation and the optics readout both
read it. That is what makes "load the lens that actually took this photo" work.

### 4.3 The performance profile

`PERF` (`script.js:226`) is computed once, at parse time, from a single device
probe, and every simulation on the site keys off it.

```js
PERF = {
    dpr:       min(devicePixelRatio, cap),   // cap 1.4 mobile / 1.5 low-end / 2 desktop
    frame:     1000 / fps,                   // 30 / 40 / 45 fps budget for backdrops
    simFrame:  1000 / simFps,                // 18 / 22 / 26 fps for readout micro-sims
    density:   0.5 | 0.72 | 1,               // particle-count multiplier
    mobile:    bool,
    reduced:   prefers-reduced-motion
}
```

Classification: `isMobile` = touch **and** shorter viewport edge ≤ 820 px;
`lowEnd` = not mobile **and** (`deviceMemory` ≤ 4 **or** `hardwareConcurrency` ≤ 4).

`PERF` is a *prediction*. The Home engine additionally measures reality — see the
quality governor in [§6.6](#66-the-quality-governor).

### 4.4 URL and history model

The URL carries four independent pieces of state:

| Part | Meaning | Written by | Method |
| --- | --- | --- | --- |
| `#hash` | The active tab (`home` is the bare URL) | `goToTab()` | `pushState` |
| `?proj=` | Project tag filter | `writeProjectState()` | `replaceState` |
| `?sort=` `?tag=` | Gallery sort and tag filter | `writeGalleryState()` | `replaceState` |
| `?photo=` | The open lightbox frame, by file stem | `writePhotoParam()` | `pushState` on open, `replaceState` on step |

The rules behind those choices:

- **Tabs push.** Back should return to the previous tab, not leave the site.
- **Filters replace.** Refining a view is not navigating; it should not take four
  Back presses to leave the page.
- **The viewer is exactly one entry deep.** Opening pushes; stepping between
  frames replaces; closing pops that one entry. So Back closes the viewer (what a
  phone's back gesture is expected to do) and one more Back leaves the gallery
  intact. `pushedEntry` (`script.js:6924`) records whether the top entry is ours
  to pop — on a shared `?photo=` link it is not, and closing rewrites in place
  rather than sending the visitor back off the site they just arrived at.
- **Defaults stay out of the URL,** so an untouched gallery still shares cleanly.
- **Unknown values are ignored,** not applied: a stale `?tag=` degrades to the full
  gallery rather than an empty one.

`initTabs` also handles the case where a chat client or CMS has stripped the
fragment off a pasted URL: if there is no `#hash` but `?photo=` names a real
frame, it puts `#photography` back with `replaceState` and activates that tab
(`script.js:1683`).

Both `initTabs` and `initLightbox` listen for `popstate`. `initTabs`' handler
no-ops when the resolved tab has not changed — necessary because stepping back off
a `?photo=` entry fires `popstate` with the hash unchanged, and without the guard
that replayed the whole tab entrance just for closing the viewer.

---

## 5. Data model

### 5.1 `profile` (`script.js:1`)

The site's own content, hand-edited. Everything on Home and Projects renders from
this object.

```js
profile = {
    skills:      [ "…", … ],                        // strings → .skill-tag chips
    experience:  [ { role, organization, date, description } ],
    education:   [ { degree, school, date } ],       // `school` may contain <br>
    accomplishments: [ { title, description, link?, demo? } ],
    projects:    [ { title, org, date, description, tags[], link, demo? } ],
    photos:      [ … ]                              // placeholder tiles; replaced
                                                    // wholesale by window.PHOTOS
}
```

- `link` is the repository. `demo` is a live, running version. A project carrying
  both leads with the demo and demotes the repo to a quieter "Source on GitHub"
  link (`renderProjects`, `script.js:546`); a project with only `link` renders
  exactly as before, "View on GitHub".
- `tags` drive both the card chips and the filter chip row, and are matched against
  `PROJECT_FAMILIES` to pick the card's accent hue.
- `profile.photos` is a *fallback*. If `photos.js` set `window.PHOTOS` to a
  non-empty array, the whole array is replaced at `DOMContentLoaded`
  (`script.js:385`). The eight hand-written entries exist so the gallery still
  looks intentional in a checkout with no images.

### 5.2 A generated photo entry (`photos.js`)

Written by `build_photos.py`. Optional keys are omitted entirely rather than set
empty, to keep the file small.

```js
{
  image:   "images/img-4634.jpg",        // the full-size frame — LIGHTBOX ONLY
  title:   "…",
  detail:  "…",                          // caption
  tags:    ["Astro", "Night"],           // omitted when untagged
  accent:  "#7fe3ff",                    // dominant colour; omitted when untagged
  aspect:  "3 / 2",                      // reduced by gcd
  sortTs:  "2026-03-11T21:40:00",        // gallery date, from photo_dates.json
  meta: {                                // display strings for the lightbox
    taken, camera, lens, focal, aperture, shutter, iso,
    exposure, brightness, dimensions,
    location: { text, url }              // url carries mlat=/mlon= — the globe parses it
  },
  optics: {                              // numbers for the simulation; omitted when
    f, fEq, fnum, shutter, iso,          // EXIF is too thin to simulate
    crop, sensorW, coc,
    sensor: "measured" | "model" | "assumed"
  },
  thumbs:    [ { href, w, h }, … ],      // the WebP ladder — WHAT TILES LOAD
  downloads: [ { label, href, w, h, size }, … ]   // signed download ladder
}
```

**The `image` / `thumbs` split is the single most important thing in this file.**
`image` is the original, up to 6000 px and ~1.5 MB. A grid of three dozen of those
is ~54 MB. `photoTileImage()` therefore never emits `photo.image` when a ladder
exists, and caps the tile ladder at `PHOTO_TILE_MAX_W` (1600) so a 5K desktop
cannot pull the 2400 px tier into a thumbnail.

### 5.3 Telemetry metric descriptors

All four readouts share one descriptor shape, which is why they can share
formatting, sourcing and card-building logic despite computing wildly different
physics.

```js
{
  label:    "Rotation velocity",     // card title
  unit:     "km/s",                  // the big unit
  unitName: "kilometres per second", // the explanatory unit line
  src:      1,                       // index into the scene's SOURCES array → superscript
  get:      (state) => …,            // live value; receives the scene's published state
  text:     "Andromeda",             // OR a static string instead of get()
  fmt:      (state) => "1⁄250",      // optional custom formatter
  desc:     "…",                     // the paragraph under the card
  subject:  "M32"                    // galaxy readout only — which object this describes
}
```

Cards are built in one pass (`initGalaxyReadout`, `script.js:4013` is the
canonical example): a `.t-value`, a `.t-unit-row`, a `<canvas class="t-sim">`, and
a `.t-desc`. A **positional** `simNames` array maps metric *i* to its micro-
simulation by name — one entry per metric, in the same order. Adding a metric
without adding a `simNames` entry silently shifts every animation after it.

---

## 6. `script.js` — function reference

### 6.1 Bootstrap and scene loading

| Function | Line | Purpose |
| --- | ---: | --- |
| `PERF` (IIFE) | 226 | One device probe → dpr cap, frame budgets, particle density, mobile/reduced flags |
| `initSceneTransition()` | 259 | Injects `#scene-transition`; on every `tabchange` plays a hyperspace warp tinted to the destination scene's palette. Skipped under reduced motion |
| `observeSimCards(sims)` | 300 | Attaches an `IntersectionObserver` that sets `sim.vis`, so off-screen readout canvases stop drawing. Degrades to all-visible without observer support |
| `loadScene(tab)` | 351 | Idempotently runs a tab's `SCENE_INIT` list inside `try/catch`, then re-runs the reveal observer and refreshes the fold counts |
| `warmRemainingScenes()` | 368 | Builds the not-yet-visited scenes one per idle callback |
| `registerServiceWorker()` | 416 | Registers `sw.js`. No-ops on insecure origins and where SW is unsupported |

### 6.2 Content rendering

| Function | Line | Purpose |
| --- | ---: | --- |
| `renderResume()` | 421 | Fills `#experience-list`, `#education-list`, `#skills-list` from `profile` |
| `createTimelineItem(title, meta, date, description?)` | 442 | One `.timeline-item` article |
| `renderAccomplishments()` | 464 | Numbered `.accomplishment-card` grid. Title links to `link`; a separate `.accomplishment-link` line appears when `demo` is present |
| `projectAccent(project)` | 510 | Maps a project's tags to one of four `PROJECT_FAMILIES` hues (embedded 32°, sim 268°, software 330°, cheme 158°); falls back to a stable hash of the title so a new project still gets a consistent colour |
| `renderProjects(animate)` | 521 | Rebuilds `#project-grid` under the active filter. First card of an unfiltered grid is `.is-featured` (full width). Tags render as filter buttons. Builds the demo/source link row |
| `projectInitials(title)` | 587 | Two letters for the procedural card plate |

### 6.3 Chip rows and filters (shared by projects and gallery)

| Function | Line | Purpose |
| --- | ---: | --- |
| `tagsByFrequency(items)` | 607 | Distinct tags, most-used first, ties broken case-insensitively A–Z. The count is the point: a tag one item carries is a worse filter than one six carry |
| `syncMoreLabel(more, wrap)` | 615 | Keeps the "+N more" / "Fewer tags" toggle and its `aria-expanded` in step |
| `foldChipRow(wrap, keep)` | 623 | Folds every chip past the first `keep` behind the toggle. Bails when fewer than two would be hidden |
| `revealActiveChip(wrap)` | 646 | Auto-expands the row when the active chip lives in the folded tail — e.g. arriving on `?proj=Excel` |
| `initProjectFilter()` | 665 | Builds the projects chip row; wires both the row and the on-card tag buttons. Clicking the active tag clears the filter |
| `setProjectFilter(tag)` | 706 | Applies a filter, syncs chips, re-renders, writes the URL |
| `writeProjectState()` / `initProjectState()` | 719 / 734 | `?proj=` round-trip. Unknown tags ignored |
| `initPhotoFilter()` | 1392 | Same, for the gallery. **Scoped to `#panel-photography`** — an unscoped `.photo-filter` selector would find the Projects row, which uses the same chip class |
| `setPhotoFilter(tag)` | 1431 | Applies a gallery tag filter; also called from the lightbox's tag chips |

### 6.4 The gallery

| Function | Line | Purpose |
| --- | ---: | --- |
| `escapeHtml(s)` | 742 | Minimal escaper for author-supplied text injected via `innerHTML` |
| `hexToRgb(hex)` | 749 | `"#rrggbb"` → `"r, g, b"` for `--tag-rgb`, so each photo's chips echo its own accent |
| `renderPhotos(animate)` | 756 | Rebuilds `#photo-grid` from scratch (so masonry reflows). Each tile is a `<button>` carrying `data-index` into `profile.photos`. Applies gradient/tilt/aspect/accent custom properties, staggers the entrance, registers with the darkroom |
| `photoTileImage(photo)` | 1152 | The tile `<img>`: `srcset` from `thumbs` filtered to ≤ 1600 px, `sizes` = `PHOTO_TILE_SIZES`, `loading="lazy"`, empty `alt` (the button already carries the label) |
| `photoFullWidth(photo)` | 1181 | Intrinsic width of the original, from the download ladder or by parsing `meta.dimensions` |
| `lightboxImageSources(photo)` | 1196 | The viewer's `srcset`: the whole WebP ladder plus the original — but only when the original is genuinely wider than the top tier, so the browser can never pick a 3 MB JPEG over an identical-size WebP |
| `fadeInWhenLoaded(img)` | 1216 | Adds `.is-loaded` on load *or* error; already-complete images are marked immediately so cached tiles never flash |
| `photoDarkroom` (IIFE) | 1237 | Frames "develop" like a print in a tray. Requires **both** on-screen *and* decoded before starting — whichever lands second fires. Stagger capped at 5 × 70 ms; `reset()` on every re-render |
| `photoTileLabel(photo, tags)` | 1274 | Screen-reader label: title → tags → "Open photo" |
| `sortPhotos(mode, animate)` | 1287 | Reorders `profile.photos` **in place** (the lightbox holds the same array reference). Modes: `newest`, `oldest`, `orientation` (by aspect ratio), `shuffle`. Undated photos always sink, in original order |
| `initPhotoSort()` | 1332 | The sort radiogroup with roving tabindex and arrow-key support |
| `writeGalleryState()` / `initGalleryState()` | 1461 / 1482 | `?sort=` + `?tag=` round-trip |
| `photoSlug(p)` | 1504 | `images/img-4634.jpg` → `img-4634`. The only stable identifier a photo has — titles are often empty and grid position changes with every sort |
| `photoIndexFromUrl()` | 1511 | `?photo=` → index into `profile.photos`, or `-1` |

### 6.5 The photo geography globe

`initPhotoGlobe()` (`script.js:869`) — an orthographic wireframe globe pinning every
geotagged frame.

- **Data**: parses `mlat=`/`mlon=` out of each photo's `meta.location.url`. If no
  photo is geotagged, the whole `#photo-geo` section stays `hidden`.
- **`GLOBE_LAND`** (`script.js:824`) — Natural Earth 110 m coastlines, public
  domain, simplified with Ramer–Douglas–Peucker to flat `[lon,lat,…]` arrays. Also
  reused by the ISS ground map.
- **`project(lon, lat, out)`** — orthographic projection about `(lon0, lat0)`,
  returning screen x/y plus `cosc` so the far hemisphere can be hidden.
- **`strokePath(flat, close)`** — draws a lon/lat polyline, breaking the stroke at
  the limb.
- **Idle behaviour**: rather than spinning fully away from the cluster (all pins
  are in one region), it surveys ±42° around the pin centroid and eases back after
  a drag. Auto-rotation pauses 2.6 s after any interaction.
- **Interaction**: hover picks a pin within 15 px and shows a tooltip; a click that
  moved less than 6 px opens the frame via `portfolio:openphoto`; the canvas is
  `tabIndex = 0` and answers ← / →.
- **Lifecycle**: RAF only while visible, on the Photography tab, and not
  `document.hidden`. Under reduced motion it draws single frames on demand instead
  of looping.

### 6.6 Tabs, routing and page chrome

| Function | Line | Purpose |
| --- | ---: | --- |
| `applyTabMeta(tab)` | 1547 | Sets `document.title` and the description/og/twitter meta tags from `TAB_META`, so a bookmark or pasted `#photography` link says what it points at |
| `pageScroller()` / `pageScrollFraction()` | 1567 / 1573 | The page scrolls on the *document*, not an inner box (so mobile toolbars collapse). Everything that reads or drives scroll goes through these two, so the progress bar and the void's dive depth can never disagree |
| `tabFromHash()` | 1579 | Hash → tab name, or `null` |
| `initTabs()` | 1584 | Panel show/hide, `aria-selected`, `pushState`, `popstate` + `hashchange` sync, ARIA arrow-key navigation, global 1–4 shortcuts (suppressed in fields, in the lightbox, and for modified presses), and the `?photo=`-without-hash recovery. Sets `history.scrollRestoration = "manual"` — each tab is a different document height, so the browser's restoration would land at a meaningless offset |
| `initScrollTriggers()` | 1695 | `data-scroll-target` buttons → `scrollIntoView` |
| `initEquationFolds()` | 1721 | Closes each `.eq-fold`. **The markup ships open**, so a visitor without JS gets the whole page. Opening a fold strips the reveal classes from its contents, because elements inside a closed `<details>` are never laid out and the observer never fired for them |
| `refreshEquationFolds()` | 1742 | Fills in the card count and the summary's `aria-label`, once a scene has built its grid |
| `observeReveal()` | 1797 | Binds newly built cards to the reveal observer. Re-runnable (scenes build lazily), and each element is bound once via `data-sr-bound`. Assigns a per-parent stagger capped at 7 × 60 ms, and sheds the reveal classes on `animationend` so hover transforms behave normally afterwards |
| `initReveal()` | 1818 | Creates the observer and starts the progress bar. Under reduced motion or without `IntersectionObserver`, everything is simply left visible |
| `initScrollProgress()` | 1843 | The top progress line, RAF-throttled |
| `initHomeArrival()` | 1868 | Returning Home from Projects/Contact plays a full-screen gravitational implosion on `#transition-fx` (240 particles falling into the on-screen black-hole position, plus a late flash) with a `gravity-in` class on the panel; returning from Photography racks focus back in instead |
| `initSceneHints()` | 1970 | The hint pill. Copy switches to touch language on touch devices, appears 1.2 s after a tab opens, parks itself past half a viewport of scroll, and retires permanently for a scene on `portfolio:interacted` |
| `initCommandPalette()` | 2034 | ⌘/Ctrl+K or `/`. Items are rebuilt on every open, so photo titles are current. `score()` requires every query token to appear and ranks word-initial hits higher. Full keyboard model with `stopPropagation` so typing digits does not trip the global tab shortcuts |
| `initTransmit()` | 2210 | The Contact console. Encodes the message length into a pulse count, fires `portfolio:transmit`, narrates three status lines, then hands off to `mailto:`. Under reduced motion it goes straight to `mailto:` |

### 6.7 Scene: Projects — Andromeda

`initProjectGalaxy()` (`script.js:2538`).

**`build(w, h)`** allocates every population, all keyed off `maxR = min(w,h) * 0.42`:

| Population | Count | Notes |
| --- | --- | --- |
| `disk` | `min(2400, w·h/800) × PERF.density` | 5 logarithmic arms, `wind = 3.4`; colour index biased blue on-arm |
| `ring` | 30 % of disk | M31's star-forming ring at `rRing = 0.62·maxR` |
| `bulge` | 70 % of disk | Old golden spheroid, `r ∝ random²` |
| `hii` | 18 | Pink star-forming knots |
| `nebulae` | 6 | Baked glow sprites |
| `companions` | 2 | M32 (compact, dense, warm) and M110 (diffuse, elongated, dust patches, a few young blue stars) |
| `field` | `w·h/4500 × density` | Fixed twinkling background |
| `distant` | 7 | Background galaxies outside the Local Group |
| `mw` | 50 % of disk | The incoming Milky Way — invisible at T+0 |
| `bgCanvas` | 1 | Pre-rendered radial backdrop (a per-frame full-screen gradient is one of the most expensive Canvas-2D operations) |

**The collision timeline** is the scene's centrepiece. `tAt(u)` (`script.js:2838`)
warps the 0–1 slider in three pieces so the merger keeps real resolution while the
far end still reaches 10¹⁰⁰ years:

```
u ≤ 0.42   linear        0 → 12 Gyr           approach, passages, merger
u ≤ 0.78   logarithmic   12 Gyr → 10¹⁵ yr     isolation, the stars dying
u ≤ 1.00   logarithmic   10¹⁵ → 10¹⁰⁰ yr      degenerate, black-hole, dark
```

- `tLabel(T)` formats Myr / Gyr / Tyr / superscript scientific notation.
- `MERGER_STAGES` (`script.js:2857`) — 19 `[upperBound, headline, note]` rows
  driving the console text.
- `SEP_KEYS` / `ANG_KEYS` + `keyed(tab, x)` — the Milky Way's separation and orbital
  angle, keyframed from van der Marel et al. (2012): pericentre 31 kpc at 3.87 Gyr,
  merger at 5.86 Gyr.
- Every visual effect is derived from the **epoch**, not the slider, using three
  shaping helpers — `smooth` (smoothstep), `ramp(v,a,b)`, `bell(v,c,w)` — so each
  effect fires at its real date: `tide`, `coal`, `survive`, `burst`, `gw`,
  `attrition`, `starlight`, `remA`, `scatterOut`, `isolate`, `bhA`, `emptied`.
- Tides are an explicit **m = 2 mode** along the line to the companion:
  `r *= 1 + tide·(0.8·rr²·cos(2(θ−φ)) + jitter)`, which is what raises the classic
  tail-and-bridge pair rather than a generic smear.
- Stars die **in colour order** (`LIFE_BY_COL`, `lifeOf`), so the galaxy visibly
  reddens and dims across deep time.

**Interaction**: a click anywhere that is not a control finds the nearest disk star
in *screen space* (using the camera state cached each frame in `camX/camY/camScale/
camRot`) and detonates it, so the supernova is a real disk member and rotates with
the pattern. Maximum three live at once.

**Support**: `initGalaxyReadout()` (`script.js:3488`) — 36 metrics tagged `M31`,
`M32` or `M110`, 18 sources, and ~30 named micro-simulations in its `SIMS` map.
`renderGalaxyEquations()` (`script.js:4102`) — 9 equation cards.

### 6.8 Scene: Photography — light and the lens

`initLensOptics()` (`script.js:4237`) draws polygonal bokeh with chromatic rims and
cat's-eye vignetting, drifting sparkle points with sunstars, an anamorphic streak
and an iris-ghost flare chain — all gated by a breathing aperture.

- **`polyPath(g, r, sides, rot, poly)`** — the circle→heptagon morph. `poly` 0 is
  wide open, 1 is fully stopped down; sprites are baked at both ends and cross-faded.
- **`apertureN(t, nowMs)`** (`script.js:4455`) — the aperture on a log scale between
  `N_MIN = 1.8` and `N_MAX = 16`. Three inputs, in priority order: a loaded
  photograph's real f-number (holds), the visitor's pointer height (holds 5 s), the
  autonomous sine breathing.
- **`pull(clientY)`** — top of the screen opens wide, bottom stops down. Bound to
  both `pointermove` and `pointerdown`, because on touch there is no hover to nudge
  it and a tap is the main way a phone visitor drives the lens.

**Loading a real lens** (`script.js:4866`–4939):

| Function | Purpose |
| --- | --- |
| `opticsSummary(o)` | `"45 mm · f/6.3 · 1/400 s · ISO 4000"` |
| `loadOpticsFrame(photo)` | Copies `photo.optics` into `window.__lensFrame` with title/camera/lens/thumb |
| `clearOpticsFrame()` | Back to the simulated 50 mm full-frame lens |
| `renderLensSource()` | Paints the "which lens is loaded" bar; hidden entirely when the simulation's own lens is in use |
| `SENSOR_PROVENANCE` | Surfaces *how* the sensor size was arrived at — `measured` / `model` / `assumed` — so a derived number is never mistaken for a measured one |

**`initOpticsReadout()`** (`script.js:4958`) — 24 metrics computed from
`window.__lensState`, with `DEF` full-frame stand-ins until a photo is loaded.
Helpers: `cocOf(s)`, `sensorOf(s)`, `hyperfocalMM(s)`, `dofMeters(s)` (returns
`Infinity` past the hyperfocal distance, which the formatter renders as `∞`).
Sensor geometry travels *with the state* because a 6.86 mm phone lens and a 45 mm
APS-C lens only produce sane depth of field against their own circle of confusion.

**Transitions**: `initLensTransition()` (4683) — a 7-blade heptagonal iris opens
over the new frame with an exposure flash, on entering Photography.
`initSignalTransition()` (4781) — RF static swept away by a bright scanline, on
entering Contact. Both allocate their own full-screen overlay canvas and both
no-op under reduced motion.

`renderOpticsEquations()` (5255) — 9 cards, thin-lens through the diffraction limit.

### 6.9 Scene: Contact — the array, the sky, the station

**`initSignalArray()`** (`script.js:5385`) — three dishes under a night sky
tracking a satellite pass.

The pass is real circular-orbit geometry, not an animation curve
(`passState(p)`, `script.js:5414`):

```
ρ     = √(Re² + r² − 2·Re·r·cos φ)          slant range, law of cosines
el    = atan2(r·cos φ − Re, r·|sin φ|)      elevation
dρ/dt = Re·r·sin φ·ω / ρ                    range rate, signed
```

with `R_EARTH = 6371 km`, `ORBIT_ALT = 2000 km`, `μ = 398600 km³/s²`, a 4°
tracking mask, and a 26-second on-screen pass that compresses the real ~26-minute
one. **Doppler and range published for the readout use the real angular rate ω,
not the compressed screen rate.**

Interaction: clicking the *sky* (above the horizon, not on a control) steers the
array manually for 6 s — dishes slew like servo mounts (`drawDish` eases `rot`
toward the target by `damp`), a ping fires, and the readout recomputes the link for
that geometry via `rangeFromElev()`. `portfolio:transmit` launches a staggered
violet pulse train with a single ACK echo on the last pulse.

**`initContactSky()`** (`script.js:5878`) — the real sky and the real ISS.

| Piece | Function | Notes |
| --- | --- | --- |
| Star catalogue | `SKY_STARS`, `SKY_LINES`, `SKY_LABELS` | 40 bright stars (RA/Dec J2000 + magnitude), 29 constellation stick-figure segments, 16 labelled |
| Sidereal time | `gmstDeg(d)` | Greenwich mean sidereal time from the Julian date |
| Projection | `altAz(raH, decDeg, d)` | To altitude/azimuth for the ground station configured in `SITE.observer` (default Greenwich, 51.478 N, 0.001 W), 132° of azimuth across the width, facing south |
| Look angles | `ecef()`, `issLook()` | Observer→satellite vector in ECEF, converted to local ENU |
| Orbit model | `addFix()`, `propagate()`, `nextPass()` | Two fixes ≥ 20 s apart define the orbital plane by cross product; altitude gives the mean motion. A circular two-body model spun up from the live feed alone — enough for a ground track and a next-pass estimate. No J2, no drag, so predictions say "about", and everything degrades to nothing on a single fix |
| Ground map | `sunSubpoint()`, `wrapPath()`, `bakeMap()`, `drawMap()` | Equirectangular canvas: `GLOBE_LAND` coastlines, day/night terminator, ±45 min ground track, the visibility circle, the ground station. **No tiles, no third party** — all geometry over the one live fix |
| Live fetch | `fetchISS()`, `issLoop()`, `renderHud()` | `api.wheretheiss.at`, 6 s `AbortController` timeout, 5 s poll while Contact is active, gives up after 3 consecutive failures. **Starts only when someone actually opens Contact** (`startISSWhenContact`) rather than on every visit |

The sky redraws on a 2-second `setInterval`, not RAF — it barely moves, and a
per-frame cost would be waste.

`initArrayReadout()` (6401) — 22 metrics forming a real X-band link budget:
free-space path loss, antenna gain and beamwidth, system noise temperature, G/T,
C/N₀, and Shannon capacity. `renderArrayEquations()` (6673) — 8 cards.

### 6.10 The lightbox

`initLightbox()` (`script.js:6789`) builds the whole viewer imperatively and
appends it to `<body>`.

| Function | Purpose |
| --- | --- |
| `paint(i)` | Swap contents to photo *i*: image (from `lightboxImageSources`, with `width`/`height` from `meta.dimensions` so the stage reserves the box before a byte arrives), caption, tag chips, EXIF rows staggered by `--i`, optics button, share button, download + "other sizes" picker |
| `show(i, dir)` | `paint` with a rack-focus transition: current frame defocuses out, new one racks in from the opposite side. Writes the URL **up front**, not after the 170 ms transition, so the address bar and the share button never disagree |
| `step(delta, dir)` | Walks `currentSeq()` — the indices *currently rendered in the grid* — so prev/next stay inside the active filter and sort |
| `open(i, fromHistory)` | Opens, pushes a history entry (unless `fromHistory`), locks body scroll, traps focus |
| `close(mode)` | Three modes: `undefined` (visitor closed — pop our entry or strip `?photo` in place), `"history"` (a Back press already moved us; touching history here would fight the navigation), `"replace"` (closing to do something that is itself a new state, e.g. filtering to a tag) |
| `preloadNeighbours(from)` | Warms ±1 with detached `Image` objects carrying matching `srcset`/`sizes`, so arrow keys feel instant and the warm hits the exact tier the viewer will ask for |
| `downloadName(p, variant)` | `aurora-6000.jpg` — title-slug plus size, so resolutions do not overwrite each other |
| `focusables()` / `onKey(e)` | Live focus trap; Esc closes (or first closes the resolution menu), ← / → step |
| `flashShare(msg)` + the share handler | `navigator.share` → clipboard → last resort: put the URL in the button and select it. `AbortError` (a dismissed share sheet) is deliberately not reported as failure |

### 6.11 Home telemetry and the spacetime controller

**`initTelemetry()`** (`script.js:7458`) — 14 readouts of the tesseract's exact
geometry and the live flight. `nCube(n)` generates vertices and edges of an
*n*-cube for n = 1…4 (padded to four coordinates so one projection routine serves
all of them); `TF` enumerates the 24 square faces by choosing two axes to vary and
pinning the other two. The four live cards read `window.__bhState`.

**`initSpacetime()`** (`script.js:7876`) is a *controller*, not a renderer. It:

1. `buildEnv()` — measures what the engine cannot (viewport, dpr, reduced motion,
   device caps),
2. wires `env.emitState` → `window.__bhState`, `env.setCanvasCssSize`, and
   `env.makeBloom` → `createBloomPass` (the bloom lives here because all four
   scenes share it),
3. calls `createSpacetimeLattice(canvas, env)`,
4. `attachControls(handle)` — translates DOM events into engine calls:

| DOM event | Engine call |
| --- | --- |
| `pointermove` / `pointerleave` | `pointerMove(nx, ny)` / `pointerLeave()` |
| `click` | `shock()` — fold space |
| `scroll` (RAF-throttled) | `setScrollDepth(pageScrollFraction())`, zeroed off Home |
| `pointerdown` / `pointerup` / `pointercancel` / `blur` | `setFeeding(true/false)` — hold to warp. DOM-dependent gating (not on a link/button/card) stays on this side |
| `portfolio:tabchange` | `setTab(tab)` — plus one explicit sync up front, because this listener is registered while Home's own first `tabchange` is mid-dispatch |
| `visibilitychange` | `setVisible(!document.hidden)` |
| `resize` (debounced 150 ms) | `setViewport(w, h, dpr)` — each rebuild reallocates five framebuffers |
| `deviceorientation` (mobile) | `deviceOrientation(gamma, beta)` |

If `createSpacetimeLattice` is unavailable, `initSpacetime` falls through to
`runCanvas2D()` (`script.js:7989`) — a self-contained legacy black-hole particle
simulation (stars, ribbons, plunges, sparks, shocks, Einstein lensing, converging
filaments) kept only as an ultimate last resort. It has its own
`getPerformanceProfile()` and does not use `PERF`. **In practice this path is
dead** as long as `spacetime-engine.js` loads.

---

## 7. `spacetime-engine.js` — the Home engine

### 7.1 Contract

```js
const engine = createSpacetimeLattice(canvas, {
    reducedMotion: bool,
    viewport: { innerWidth, innerHeight, dpr },
    caps:     { isMobile, deviceMemory, cores },
    setCanvasCssSize(cssW, cssH),   // optional
    emitState(stateObj),            // optional
    makeBloom(canvas, ctx)          // optional
});
```

Returns the control API: `pointerMove`, `pointerLeave`, `shock`, `setFeeding`,
`setTab`, `setScrollDepth`, `setVisible`, `setViewport`, `setReducedMotion`,
`deviceOrientation`, `destroy`, plus the `isMobile` flag.

The factory keeps its historical name and file so the existing `<script>` tag and
`initSpacetime()` wiring need no change — the scene it draws has been replaced more
than once behind that API.

### 7.2 The geometry

`buildHoneycomb()` (`spacetime-engine.js:228`) builds a slab of the {4,3,3,4}
tesseractic honeycomb: a small lateral grid in x and y, extruded `NZ` planes deep
along the travel axis z, doubled across the fourth dimension w = ±1. Two vertices
share an edge when they differ by one step in exactly one of the four axes — so
each cell really is a tesseract.

| | Low power | Full |
| --- | --- | --- |
| Lateral grid | 2 × 2 | 4 × 4 |
| Depth planes | 6 | 8 |

Positions are held in five parallel `Float32Array`s (`PX PY PZ PA PH`) and
re-projected every frame; the topology is built once.

### 7.3 The projection

`drawHyperVoid()` (`spacetime-engine.js:535`) does the whole double projection:

1. **4D rotation** in the x–w and y–w planes (`aXW = hyperAngle`,
   `aYW = hyperAngle·0.83 + 0.6`). Mixing each lateral axis with the fourth
   dimension is exactly what everts the cells as they pass.
2. **4D → 3D** by w-perspective with eye distance `D4 = 2.4` — this is what makes
   cells appear nested.
3. **3D → 2D** by z-perspective with `CAMDIST = 2.2` and an FOV of
   `min(w,h)·0.8`, kicked slightly by `cellPulse`.
4. **Vanishing point** steered by pointer (±17 % of the viewport) and device tilt.
5. **Relativistic colour**: `blue = clamp((speed − 0.9)/4)`. Ahead blueshifts toward
   hot cyan-white; cells sweeping past the canopy redden toward violet-magenta.
   Painted, not simulated — but the Doppler factor published to telemetry is the
   real formula, `D = √((1+β)/(1−β))` with `β = min(0.9, speed·0.1)`.

### 7.4 Flight dynamics

```js
targetSpeed = (0.55 + scrollDepth·2.6 + feedAmt·1.8 + shock·3.2) · energy
speed      += (targetSpeed − speed) · min(1, dt·3)
camZ       += dt · speed
hyperAngle += dt · (0.12 + scrollDepth·0.24 + energy·0.05)
```

Crossing an integer `camZ` flips `cellPulse` to 1 — the honeycomb's own odometer,
felt as a flash and an FOV kick rather than read.

### 7.5 Draw order

```
drawBackground        baked nebula wash, slow drift
  ── composite: "lighter" ──
drawRibbons           aurora sheets far behind the lattice
drawRays              god-rays at the vanishing point
drawHyperVoid         the corridor itself → returns { cx, cy, blue }
drawPackets           light coursing along the lattice edges
drawStreaks           warp lines (alive only when flying hard)
drawRings             expanding fold-space pulses from clicks
drawMotes             volumetric dust
drawComet             the rare visitor, every ~18–48 s
  ── composite: "source-over" ──
bloom.render          full-frame post-pass (skipped at the worst quality level)
drawVignette
```

### 7.6 The quality governor

`PERF` predicts; the frame clock knows. An EMA of real frame time
(`emaDt += (dt − emaDt)·0.05`) steps the **backing store** through
`Q_SCALE = [1, 0.85, 0.7, 0.55]`:

- **down** when `emaDt > 0.03` (≈ below 33 fps) and it has been 2 s since the last
  change,
- **up** when `emaDt < 0.017` (≈ above 59 fps) and it has been 6 s.

The asymmetric cooldowns stop it oscillating. `applyPixelRatio()` touches only
`canvas.width/height` and the transform, so the governor can rescale mid-flight
without regenerating stars or motes — no visible pop. `resize()` is the full
rebuild, reserved for genuine viewport changes.

On mobile, `minFrameMs` caps at an even 30 fps by skipping whole vsyncs: an even
30 reads smoother on a mobile GPU than an uneven 40-something.

---

## 8. The rendering toolkit

### 8.1 Sprite baking

Building a `CanvasGradient` per particle per frame is the single most common way to
make a Canvas-2D scene slow. Nothing here does it.

| Function | Line | Purpose |
| --- | ---: | --- |
| `bakeSprite(key, size, paint)` | 2250 | Memoised offscreen canvas, keyed by string, in `SPRITE_CACHE` |
| `starSprite(col)` | 2262 | 32 px white-hot core falling off into the star's colour |
| `glowSprite(key, stops, size)` | 2276 | Arbitrary radial gradient, baked once |
| `stampSprite(ctx, spr, x, y, d, alpha)` | 2287 | `drawImage` centred at (x, y), diameter d |

`spacetime-engine.js` has its own equivalent that additionally **buckets by hue**
(rounded to 8°), so a scene with hundreds of hues still allocates a couple of dozen
sprites.

Beyond sprites: every backdrop bakes its static background to an offscreen canvas
on resize (a full-screen radial gradient per frame is one of the most expensive
Canvas-2D operations there is), and the engine batches lattice edges into quantised
(hue, depth, alpha) buckets so a frame issues tens of strokes instead of ~800.

### 8.2 The bloom pass

`createBloomPass(canvas, ctx)` (`script.js:2326`) is shared by all four scenes. It
is worth reading in full — the comments record measurements, not opinions.

**Why it exists.** Each scene already glows per element, which gives each *object* a
halo but can never make the *frame* bleed: a dense knot of lattice edges stays
exactly as bright as one lonely edge, because nothing ever looks at the finished
image. This does.

**The pipeline**, all on a mip chain rather than at full resolution:

1. **`ensure()`** allocates six scratch surfaces, reallocating only when the backing
   store actually changes size (the quality governor rescales mid-flight and must
   not churn six canvases each time). The chain base is capped at
   **`BASE_MAX = 420 px` on the long edge in absolute pixels**, not as a fraction —
   blooming a quarter of a 2560×1600 retina store cost more than everything else
   put together, for detail three gaussians then destroy.
2. **Bright pass**: downsample once, then **cube** it. Squaring is not enough here —
   none of these scenes is line-art on black, and squaring leaves a 0.4 mid-tone at
   0.16, which once blurred and added back *doubled the mean luminance of the void*.
   Cubing drops that same mid-tone to 0.064 while a 0.9 highlight only falls to
   0.73.
3. **Gain**: `bright = 4x³`, applied after the threshold and before the blur. These
   scenes are drawn from hairlines and single-pixel glints; cubing something under a
   pixel wide leaves nothing to blur. Any multiple of zero is still zero, so the
   black field stays black no matter how much gain is applied.
4. **Blur chain**: three levels at 1/4, 1/8, 1/16 of the base, each with a
   `filter: blur()` on top of the downscale. Because the base is capped near 420 px
   these land at roughly 15, 25 and 75 screen px on a 1440-wide frame.
5. **Sum first, composite once.** Compositing each level straight onto the frame
   cost three to five full-resolution blends per frame. Addition commutes, so they
   are summed into one quarter-size buffer and drawn once.
6. **Chromatic split** rides on the widest (1/16) level, where it is close to free:
   two tinted copies scaled apart about the centre, which fringes the halo at the
   edges and leaves the middle clean — lateral chromatic aberration, where a real
   lens puts it.
7. **The final upscale uses `imageSmoothingQuality = "medium"`, emphatically not
   `"high"`.** Measured on a 2560×1600 store: 0.58 ms at medium, **7.3 ms at high**.
   High drops onto a much slower resampling path and would eat half a frame budget
   for a difference nobody can see through three gaussians.

**Signature**: `render(w, h, strength, chroma)` where `w`/`h` are the context's
*user-space* dimensions (CSS px), `strength` runs 0–2.4 (up to 1 it rides the final
draw's alpha; past that it becomes gain on the layers) and `chroma` runs 0–1.

**`CANVAS_FILTER_OK`** (`script.js:2317`) probes for real `ctx.filter` support.
Where it is missing the chain still runs — successive downscales are a crude box
blur — so the bloom degrades in softness, never in correctness.

**Every scratch surface is opaque** (`{ alpha: false }`). The blurred draws feather
out to transparency at their edges, and over a transparent canvas the multiply-tint
would paint solid colour into those margins. Backed by black, a feathered edge just
falls off to black — which is what a bloom should do anyway.

---

## 9. `index.html` — document structure

One document, 578 lines, no templating.

```
<head>
  viewport-fit=cover                 edge-to-edge behind notches
  description / og:* / twitter:*     rewritten per tab by applyTabMeta()
  application/ld+json  Person        structured data — keep in step with `profile`
  preload inter-400 + inter-800      self-hosted, no third-party round trip
</head>
<body>
  #spacetime-canvas   .home-aura   .starfield        ← Home backdrop layers
  #galaxy-canvas  #lens-canvas  #array-canvas        ← the other three backdrops
  #realsky-canvas                                    ← real sky, Contact only
  .lens-grade  .film-grain                           ← the grade, over everything
  header.site-header  (logo, role=tablist nav, ⌘K chip)
  main.tab-shell
    section#panel-home         role=tabpanel
    section#panel-projects     role=tabpanel  hidden
    section#panel-photography  role=tabpanel  hidden
    section#panel-contact      role=tabpanel  hidden
  <script> ×3
</body>
```

The grade is deliberately **two** elements: the grain has to move and the vignette
must not, and an animated transform on a shared parent would drag the vignette
around with it while a shared opacity would flatten one of them.

Containers the JS fills — the complete list of IDs that must not be renamed without
updating `script.js`:

`#experience-list` `#education-list` `#skills-list` `#accomplishment-grid`
`#telemetry-grid` `#telemetry-sources` `#equation-grid`
`#project-grid` `.project-filter` `#project-filter-label` `#merger-console`
`#merger-slider` `#merger-clock` `#merger-stage` `#merger-note` `#galaxy-grid`
`#galaxy-sources` `#galaxy-equation-grid`
`#photo-grid` `.photo-sort` `.photo-filter` `#photo-filter-label` `#photo-geo`
`#photo-globe` `#globe-tip` `#globe-count` `#lens-source` `#optics-grid`
`#optics-sources` `#optics-equation-grid`
`#transmit-console` `#transmit-input` `#transmit-status` `#iss-hud` `#iss-hud-row`
`#iss-map` `#array-grid` `#array-sources` `#array-equation-grid`
`#palette-trigger`

Every scene's `<details class="eq-fold">` ships **open**; `initEquationFolds()`
closes it. Without JS the reader gets the whole page rather than four collapsed
stubs.

---

## 10. `style.css` — organisation and tokens

5104 lines, organised as one long document with banner-commented sections. Roughly:

| Range | Content |
| --- | --- |
| 1–300 | Self-hosted Inter `@font-face`, reset, `:root` tokens |
| 117–300 | Per-scene cursors — the pointer is an instrument from each scene |
| 301–540 | The grade (grain + vignette), dynamic scrollbar |
| 700–1370 | Layout: home scroll, void breaks, sub-page heroes |
| 1377–1720 | Section headings, ISS HUD |
| 1723–2000 | Photo geography globe, photo grid |
| 1990–2290 | Project cards, procedural plates, family accents, containment |
| 2453–2650 | Equation cards and the derivations fold |
| 2649–3020 | Gallery controls, tag chips, chip overflow, the darkroom develop |
| 3023–3460 | Lightbox and its side panel, resolution picker |
| 3462–3770 | Lightbox motion (every transition is a lens effect) |
| 3846–4250 | Responsive breakpoints, `prefers-contrast: more`, `forced-colors` |
| 4249–4630 | Scroll-reveal, progress line, hover choreography per scene |
| 4627–5104 | Header tools, command palette, transmit console, merger console |

**Design tokens** live in `:root`:

- *Colour*: `--void`, `--panel`, `--text`, `--muted`, `--line`, `--cyan`, `--violet`,
  `--rose`, …
- *Type scale*: `--step-display` → `--step-meta`, each rung ≈ 1.28× the last. Every
  heading picks a rung rather than inventing a font size.
- *Elevation*: three tiers — `quiet` (instrumentation, recedes), `base` (standard
  card), `raised` (work worth stopping on) — each with its own radius, border
  brightness, fill and shadow. With forty-odd cards on a page this is what tells you
  what to read first before you read a word.

Runtime-set custom properties: `--photo-gradient`, `--tilt`, `--aspect`, `--tag-rgb`,
`--accent-h`, `--develop-delay`, `--sb-hue`, `--i` (EXIF row stagger), `--wa`/`--wb`
(warp palette).

`.telemetry-card` and `.project-card` use CSS `contain` — a tab carries dozens of
cards, most with a live canvas painting inside, and containment turns a canvas
repaint into a card-sized invalidation instead of a document walk. Deliberately
*not* `content-visibility: auto`, which would make the document height a guess
until you scrolled through it.

---

## 11. `sw.js` — the service worker

Two strategies, chosen by what the request is:

| Request | Strategy | Cache |
| --- | --- | --- |
| Shell — HTML, CSS, JS, fonts | **Stale-while-revalidate** | `kg-shell-v3` |
| `/images/`, `*.woff2`, `og.jpg`, `apple-touch-icon.png` | **Cache-first, kept** | `kg-assets-v1` |
| Cross-origin (the live ISS API) | **Untouched** — returns early | — |

Photos are cache-first because they are content-addressed in practice:
`build_photos.py` writes a new filename per size, and an edited photo is a new
file, so a hit is always correct.

`install` fetches `SHELL` **individually rather than with `addAll`** — one 404 in
the list must not abandon the whole install and leave the visitor with no cache.
`activate` sweeps any cache not in `KEEP`; photo caches survive a shell bump on
purpose, because re-downloading 17 MB of thumbnails for a CSS change would defeat
the point.

The navigation fallback: with no cache hit and no network, a navigation still gets
`./index.html` from the shell cache, so the page loads offline.

> **Maintenance rule:** bump `SHELL_CACHE` whenever `index.html`, `style.css` and
> `script.js` change together in a way that makes the new markup depend on the new
> CSS. Without the bump, stale-while-revalidate serves a returning visitor the old
> shell for one more visit — briefly pairing a new stylesheet with old markup. The
> `v2` and `v3` comments in the file record exactly which redesigns forced it.

---

## 12. The Python toolchain

None of it runs in the browser. It exists to turn a folder of photographs into the
site's data, and to draw the link-preview card.

### 12.1 `build_photos.py` — `images/` → `photos.js`

The one script CI runs. Nothing but Pillow is required.

**Metadata resolution order** (first hit wins):

```
title   : XMP dc:title       → IPTC Object Name     → EXIF XPTitle → filename
caption : XMP dc:description → IPTC Caption-Abstract → EXIF ImageDescription
tags    : XMP dc:subject     → IPTC Keywords
```

`captions.json` overrides any of the three per filename — an empty string blanks a
caption, an empty list clears the tags — so a photo can be captioned or tagged
without re-exporting or re-signing it.

| Function | Purpose |
| --- | --- |
| `read_photo(path, filename, overrides)` | The core. Returns one gallery entry, or `None` if the file cannot be opened |
| `read_exif_meta(exif, w, h)` | The display strings the lightbox shows |
| `read_optics(exif)` | The *numbers* the optics simulation recomputes from |
| `_crop_factor(exif, sub, focal)` | See below — the subtlest part of the script |
| `build_thumbs(path, filename, w, h, exif)` | The WebP ladder; re-encodes only when the source is newer |
| `prune_thumbs(keep_hrefs)` | Deletes thumbnails orphaned by removed photos |
| `read_downloads(stem, …)` | Discovers whatever the signing ladder left in `images/downloads/<stem>/` |
| `_accent_color(img)` | Representative colour → the photo's tag-chip tint |
| `_read_location(exif)` / `_gps_decimal()` | GPS → an OpenStreetMap URL carrying `mlat=`/`mlon=` — which is what the globe parses back out |
| `_load_dates()` / `_save_dates()` | The `photo_dates.json` ledger |
| `main()` | Scan, build, prune, resolve dates, sort newest-first, write |

**Crop factor**, in strict priority order — this is what makes the optics readout
honest:

1. **`FocalLengthIn35mmFilm`** when the camera writes it. Exact and *per-lens*, so a
   phone's main and telephoto modules resolve separately despite reporting the same
   model name. → `sensor: "measured"`.
2. **`CROP_FACTORS`**, a small lookup by camera model, for bodies that omit that tag
   (Canon generally does). Only cameras actually in the gallery are listed.
   → `sensor: "model"`.
3. **Full-frame, assumed** — and *labelled as an assumption in the UI* rather than
   passed off as measured. → `sensor: "assumed"`.

> **The invariant.** Angle of view computed from the true focal length and the
> derived sensor must equal angle of view computed from the 35 mm equivalent on a
> 36 mm frame. A camera that breaks it has the wrong crop factor.

**The thumbnail ladder** — `THUMB_WIDTHS = (400, 800, 1200, 1600, 2400)`, quality 82.
Derived from what a tile actually renders at × the device pixel ratio, since that
product is what the browser matches against `sizes`:

```
1x phone   ~350 css px  → ~350 device px  → 400
2x phone   ~350         → ~700            → 800
2x desktop ~356–560     → ~712–1120       → 800 / 1200
3x phone   ~350         → ~1050           → 1200
2x @2560px ~776         → ~1552           → 1600
```

800 exists between 400 and 1200 because 2× devices are the bulk of real traffic and
a rounder 600/1200 ladder would push every one of them up to 1200 for no visible
gain. **2400 is the one tier no tile ever asks for** — it exists for the lightbox,
which on a retina desktop needs ~2080 device px, above the 1600 tier; without it the
viewer's only honest candidate at that size is a 3 MB original.

**Gallery ordering** is *frozen*, not computed. `photo_dates.json` maps filename →
ISO date. A photo's date is stamped once — from its EXIF capture date, or its
file-modified time if it has none — then never recomputed, because git and CI reset
real file timestamps on every checkout. Hand-edit the file to reorder a photo.

### 12.2 `build_og.py` — the social card

Draws `og.jpg` (1200×630) and `apple-touch-icon.png` (180×180) using the **same
tesseractic-honeycomb double projection** as `spacetime-engine.js`, so the link
preview is a real frame of the site's own geometry rather than a mock-up of it.
Supersampled 2× and downscaled for antialiasing; JPEG at quality 88 (lossless was
544 KB for a smooth gradient render, and every scraper reads JPEG).

Deliberately **not** in CI: it depends on macOS system fonts, and the output should
only change when someone decides it should.

### 12.3 The signing pipeline

This template ships the gallery pipeline only. The original site this was
extracted from also carried an image-signing suite — HMAC attribution plus a C2PA
manifest bound to the pixels, driven from a private `_originals/` master folder —
which is not included here: it is a personal provenance chain, and a template
cannot meaningfully ship one.

What that leaves: `build_photos.py` reads whatever attribution your camera or
editor already wrote (EXIF Artist and Copyright) and carries it onto the generated
thumbnails, and `images/downloads/<stem>/` is a plain folder you may put pre-sized
JPEGs in. Nothing generates or verifies signatures.

---

## 13. Deployment

There is no CI and no build step. The repository *is* the site: GitHub Pages
serves the branch verbatim under "Deploy from a branch", and a `.nojekyll` file
stops Pages running the tree through Jekyll — which matters because `index.html`
is hand-written and full of `${...}` template literals and CSS braces that Liquid
would try to interpret.

The consequence is that everything in the repository is published, including the
Python tooling and these documents. Nothing there is sensitive, but it is worth
knowing: `tag_photos.html` in particular becomes reachable at `/tag_photos.html`.
It carries a `noindex` and only writes a local file, but delete it if you would
rather not host it.

The JavaScript ships unminified. `MANUAL.md` §18 documents how to add an esbuild
step if you want otherwise, including the one non-obvious requirement — both
top-level scripts must be IIFE-wrapped first, because a minifier will not rename
globals, and `spacetime-engine.js` then needs its single entry point re-exported
onto `window`.

---

## 14. Accessibility and progressive enhancement

**Without JavaScript**: the markup is complete prose. Equation folds ship open;
the four panels exist; the only losses are the simulations and the generated
content (resume, projects, gallery), which are data-driven by design.

**Without network**: the service worker serves the shell and the photo ladder. The
only runtime network call is the optional ISS fetch, which is pure progressive
enhancement — the catalogue sky renders regardless, and the HUD simply stays hidden.

**`prefers-reduced-motion: reduce`** is honoured throughout, and not by one global
switch — each scene decides what "reduced" means for it:

| Area | Behaviour |
| --- | --- |
| Tab transitions | All three overlays no-op |
| Backdrops | Static or near-static; the globe draws single frames on demand |
| Reveal | Everything is simply visible; the observer is never created |
| Darkroom | No develop — the frame is just there |
| Lightbox | Rack-focus collapses to plain cuts |
| Transmit | Goes straight to `mailto:`, no pulse theatre |
| Home engine | `hyperAngle` frozen at 0.62; no flight integration |

**`prefers-contrast: more`** — opaque panels, no glows. **`forced-colors`** (Windows
High Contrast) — the decorative canvases step aside entirely.

**ARIA and keyboard**: the tab row implements the ARIA tabs pattern with arrow keys;
the sort control is a `radiogroup` with roving tabindex; the lightbox is a modal
`dialog` with a live focus trap; the globe canvas is focusable and arrow-steerable;
photo tiles are `<button>`s with descriptive labels while the visual is
`aria-hidden`; live regions (`aria-live="polite"`) carry the transmit status, the
merger stage line and the ISS HUD.

**Safe areas**: `viewport-fit=cover` with every piece of chrome padded back out of
the cutout and the home indicator via `env(safe-area-inset-*)`.

---

## 15. Invariants and gotchas

Things that will silently break if you are not looking for them.

1. **`photos.js` is generated.** Hand edits are lost on the next push that touches
   `images/`. Change titles and captions in the photo's metadata, or in
   `captions.json`.
2. **Tiles must never load `photo.image`.** `photoTileImage()` emits the ≤ 1600 px
   ladder. Bypassing it turns a gallery scroll into tens of megabytes.
3. **`sortPhotos` mutates `profile.photos` in place** because the lightbox holds the
   same array reference. Replacing the array instead of splicing it desynchronises
   the viewer from the grid.
4. **Tile `data-index` indexes `profile.photos`, not the grid.** `currentSeq()`
   exists precisely to translate between the two so prev/next respects the filter.
5. **`simNames` is positional.** One entry per telemetry metric, in the same order.
   Insert a metric without inserting a `simNames` entry and every card after it gets
   the wrong animation.
6. **Listeners registered inside a scene initialiser never hear that scene's own
   first `tabchange`** — it is mid-dispatch. `initProjectGalaxy` seeds `warpStart`
   directly and `initSpacetime` calls `setTab` explicitly for exactly this reason.
7. **`initPhotoFilter` must stay scoped to `#panel-photography`.** Projects uses the
   same chip class.
8. **`scrollTo({ behavior: "instant" })`, not `"auto"`,** on tab change — `auto`
   defers to the CSS `scroll-behavior`, which is `smooth`, and would race the
   incoming panel's entrance.
9. **Cards inside a closed `<details>` are never laid out,** so the reveal observer
   cannot see them. `initEquationFolds` strips their reveal classes when the fold
   opens; without that they would open at opacity 0 and stay there.
10. **The bloom's scratch surfaces must stay opaque** (`{ alpha: false }`) or the
    multiply-tint paints solid colour into feathered margins.
11. **Never raise the bloom's final `imageSmoothingQuality` to `"high"`** — 17× the
    cost, no visible difference.
12. **Bump `SHELL_CACHE` when the shell changes shape**, or returning visitors get
    one visit of new CSS against old markup.
13. **Keep `index.html`'s JSON-LD in step with `profile`** in `script.js` — nothing
    enforces it.
14. **The optics invariant**: angle of view from (true focal, derived sensor) must
    equal angle of view from (35 mm equivalent, 36 mm frame).
15. **The ISS orbit model is two-body**, no J2 and no drag. Predictions are shown as
    "about" and the window is capped at 12 hours for that reason.
16. **`photo_dates.json` is the ordering source of truth.** Deleting it re-stamps
    every photo from timestamps CI has already reset, and the gallery order changes.
17. **The service worker is registered only on secure contexts.** On `file://` and
    plain-HTTP origins the site works identically, just without offline support.
18. **A stale service worker will serve you old `script.js` during local
    development.** Unregister it and clear caches before measuring a change, or you
    will be looking at code you did not write.

---

## 16. Known documentation drift

Recorded here rather than silently fixed, since they are documentation-only:

- **`index.html` credits `initLensSource()`** with building the "which lens is
  loaded" bar. The function is actually named `renderLensSource()`; there is no
  `initLensSource`.
- **`runCanvas2D()`** (`script.js:7989`, ~950 lines) is described in its own comment
  as a WebGL fallback. There is no WebGL path in the current engine; it is reachable
  only if `spacetime-engine.js` fails to define `createSpacetimeLattice`, and is
  effectively dead code kept as a last resort.

---

*Companion documents: [MANUAL.md](MANUAL.md) — editing and operating the site · [README.md](README.md) — overview · [EQUATIONS.tex](EQUATIONS.tex) — the equation sheet.*
