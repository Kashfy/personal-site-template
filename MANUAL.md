# Manual

How to run, use, edit and operate this site.

This is the practical companion to **[TECHNICAL.md](TECHNICAL.md)**, which explains
how the machinery works internally. If you want to *change something*, you are in
the right file.

---

## Table of contents

**Part I — Running it**
1. [Quick start](#1-quick-start)
2. [What you need installed](#2-what-you-need-installed)

**Part II — Using it**

3. [Navigating the site](#3-navigating-the-site)
4. [Keyboard reference](#4-keyboard-reference)
5. [What each tab does](#5-what-each-tab-does)
6. [Sharing a view](#6-sharing-a-view)

**Part III — Editing it**

7. [Your details — the `SITE` block](#7-your-details--the-site-block)
8. [Your content — the `profile` object](#8-your-content--the-profile-object)
9. [Adding a card](#9-adding-a-card)
10. [The tabs: renaming, repurposing, removing](#10-the-tabs-renaming-repurposing-removing)
11. [Editing page copy](#11-editing-page-copy)
12. [Theming](#12-theming)
13. [Editing telemetry and equations](#13-editing-telemetry-and-equations)

**Part IV — Photographs**

14. [The photo workflow](#14-the-photo-workflow)
15. [Titles, captions and tags](#15-titles-captions-and-tags)
16. [Gallery order](#16-gallery-order)
17. [Downloads](#17-downloads)

**Part V — Operating it**

18. [Deploying](#18-deploying)
19. [The social preview card](#19-the-social-preview-card)
20. [Service worker maintenance](#20-service-worker-maintenance)
21. [Pre-flight checklist](#21-pre-flight-checklist)
22. [Troubleshooting](#22-troubleshooting)
23. [Where things go stale](#23-where-things-go-stale)

---

# Part I — Running it

## 1. Quick start

There is no build step. Clone it, serve it, open it.

```bash
git clone <your fork> my-site
```

```bash
cd my-site && python3 -m http.server 8000
```

Then open <http://localhost:8000>.

Any static file server works. The repository also ships a `.claude/launch.json`
config named `static-site` that runs a small Python server with `Cache-Control:
no-store` and threading enabled — worth copying if you are iterating, because
`python -m http.server` sends no cache headers at all and browsers will happily
serve you a stale `script.js` after an edit.

> **Opening `index.html` directly from disk works**, but service workers are
> unavailable on `file://`, so you lose offline caching. Everything else is
> identical.

Deep links work locally exactly as they do in production:
`localhost:8000/#projects`, `#photography`, `#contact`.

---

## 2. What you need installed

| For | Requirement |
| --- | --- |
| Running the site | Nothing. A browser and any static file server |
| Rebuilding the gallery | Python 3 + Pillow (`python3 -m pip install --upgrade Pillow`) |
| Regenerating the social card | Python 3 + Pillow, **on macOS** (it uses system fonts) |
| Deploying | Nothing local — push and let GitHub Pages serve it |

---

# Part II — Using it

## 3. Navigating the site

Four tabs, addressable by URL. The first is the bare URL; the rest are hash
routes named after the simulation behind them, not after their content (see §10).

```
https://your-site/           the first tab
https://your-site/#galaxy    the galaxy tab
https://your-site/#lens      the lens tab
https://your-site/#contact   the contact tab
```

Switching tabs adds a browser history entry, so **Back returns to the previous
tab** rather than leaving the site. Each tab opens scrolled to the top and sets its
own document title, so a bookmark or a pasted link says what it points at.

The header carries the four tabs and a **⌘K chip** that opens the command palette —
the fastest way anywhere on the site, including straight into a specific photograph.

---

## 4. Keyboard reference

| Key | Effect |
| --- | --- |
| `1` `2` `3` `4` | Jump to the first, second, third, fourth tab, from anywhere |
| `Ctrl`/`⌘` + `K` | Open (or close) the command palette |
| `/` | Open the command palette |
| `↑` `↓` | Move the palette selection |
| `↵` | Go to the selected palette result |
| `Esc` | Close the palette, or the photo viewer |
| `←` `→` | Previous / next photograph (in the viewer) · move the tab focus (on the tab row) · spin the geography globe (when focused) |
| `Home` / `End` | First / last tab (on the tab row) or sort option |
| `Tab` | Cycles inside the photo viewer while it is open (focus is trapped) |

The number shortcuts are suppressed while you are typing in a field, while the
photo viewer is open, and for modified presses — `⌘1` still switches *browser* tabs.

---

## 5. What each tab does

Every tab is a live simulation you can play with. A small hint pill appears shortly
after a tab opens telling you how, and disappears for good once you have tried it.

### Home — the 4D void

A flight through the tesseractic honeycomb: four-dimensional space tiled by
hypercubes.

| Do this | And this happens |
| --- | --- |
| Move the pointer | Steer the look — the vanishing point follows you |
| Scroll down | Dive. The flight accelerates and the 4D rotation quickens |
| Click | Fold space — a burst of speed, a chromatic ring, a spectral tear |
| Press and hold | Warp — sustained acceleration |
| Tilt the phone | Steer (mobile, where device orientation is available) |

Below it: your profile, resume, accomplishments, 14 live readouts of the cell's
exact geometry and the flight itself, and 8 equation cards behind a fold.

### The galaxy tab — Andromeda

Whatever you put in the card grid, over a simulation of M31.

- **Tag chips** above the grid narrow the cards; **the tags on each card are
  buttons too** — click one to filter, click the active one again to clear.
- **Click the sky** to detonate a supernova on the nearest disk star.
- **The collision timeline** is the centrepiece. Drag it and the whole scene moves
  to that date: the Milky Way flies in on its published orbit, tides raise tails and
  bridges, the starburst flares and quenches, the two black holes coalesce — and
  then it keeps going, past the last star going out, to the final evaporating black
  hole at 10¹⁰⁰ years. The console below narrates each stage.
- 36 readouts tagged by which galaxy they describe (M31, M32, M110) and 9 equations.

### The lens tab — light and the lens

- **The gallery** sorts by Newest / Oldest / Orientation / Shuffle and filters by
  tag. Click any tile to open the viewer.
- **Move the pointer up and down** over the backdrop to pull the aperture open and
  closed (tap high / tap low on touch).
- **In the viewer**: ← / → step, Esc closes, the tags are buttons that filter the
  gallery, "Copy link to this frame" shares it, and the download button offers every
  resolution the photo actually has.
- **"Compute this frame's optics"** is the tab's best trick. Press it and the
  simulation loads *the lens that actually took that photograph* — its real focal
  length, aperture, shutter, ISO and sensor, read from the frame's own EXIF — and
  all 24 optics readouts recompute for it. A bar above the readout says which frame
  is loaded and how its sensor size was determined; "Back to the simulated lens"
  returns to the default 50 mm full-frame.
- **The geography globe** marks every geotagged frame. Drag to spin, hover to read
  the place, click a pin to open the photograph.

### The contact tab — the deep-space link

- **Your contact links** at the top, built from `SITE`. A field you leave empty
  drops its button instead of rendering a dead link.
- **The transmit console**: type a message and it rides the beam as a violet pulse
  train, one pulse per few dozen characters, with an ACK echo — then hands off to
  your own mail client. Nothing is posted anywhere else; it is theatre over
  `mailto:`.
- **Click the sky** to steer the array manually. The dishes slew to the point, a
  ping fires, and the link budget recomputes for that geometry. Automatic tracking
  resumes after six seconds.
- **The stars are the real sky** — the brightest stars at their true altitude and
  azimuth over **your ground station** (`SITE.observer`) for this instant, with
  constellation figures, wheeling through as the Earth turns.
- **The ISS is really up there.** Its live position streams into a HUD with a ground
  map, and whenever it clears the horizon here it is marked among the stars. If the
  network is unavailable the HUD simply stays hidden and the catalogue sky renders
  regardless.
- 22 link-budget readouts and 8 equations.

---

## 6. Sharing a view

The URL always describes what is on screen, so any view can be pasted, bookmarked
or reloaded.

| URL | Opens |
| --- | --- |
| `/#galaxy` | The galaxy tab |
| `/?proj=Python#galaxy` | The card grid, filtered to the Python tag |
| `/?sort=oldest&tag=Night#lens` | The gallery, oldest first, Night only |
| `/?photo=some-frame#lens` | Straight into that photograph's viewer |

Defaults stay out of the URL, so an untouched gallery still shares a clean link. An
unknown tag or a photo that has since been removed is ignored rather than producing
an empty page.

A `?photo=` link works **even if the `#lens` fragment gets stripped** by a chat
client or CMS — the site puts it back.

---

# Part III — Editing it

## 7. Your details — the `SITE` block

Everything that is *you* rather than *the site* lives in one object at the top of
[`script.js`](script.js).

```js
const SITE = {
    name:      "Your Name",
    firstName: "Your",          // the hero renders these on two lines
    lastName:  "Name",
    initials:  "YN",            // header logo, favicon.svg, build_og.py
    tagline:   "Your field | What you do",

    email:    "you@example.com",
    github:   "https://github.com/your-username",
    linkedin: "",               // leave "" and every LinkedIn link disappears
    url:      "https://your-username.github.io/",

    observer: { lat: 51.4779, lon: -0.0015, name: "Greenwich, UK" },

    tabs: [ … ]                 // see §10
};
```

| Field | Reaches |
| --- | --- |
| `name` | Page titles, the logo's accessible name, the fallback share title on a photograph |
| `firstName` / `lastName` | The two lines of the hero heading |
| `initials` | The header logo. **Also change `favicon.svg` and `build_og.py` by hand** — one is an SVG, the other draws pixels; neither can read this |
| `tagline` | The eyebrow line above your name |
| `email` | The Contact button, the transmit console, the palette's Email row |
| `github` / `linkedin` | Contact buttons and palette rows. **An empty string removes the button entirely** rather than rendering a dead link — the intended way to have no LinkedIn |
| `url` | The `og:url` that updates as you switch tabs |
| `observer` | The ground station the Contact tab is computed for |

### The ground station

`observer` is not decoration. The Contact tab draws the real night sky —
which stars are above the horizon, at what altitude and azimuth, wheeling as the
Earth turns — for that latitude and longitude at the current moment. It also
decides when the ISS counts as visible and where the marker sits on the map.

Set it to where you are, or to somewhere you would rather advertise. It ships as
the Royal Observatory, Greenwich, which is a defensible answer for a site that
has not decided yet.

### The two places your name is written out by hand

`SITE` is JavaScript, and a search engine will not run it. So two things in
[`index.html`](index.html) are spelled out and must be edited directly — both
marked `EDIT ME`:

1. The `<title>`, `<meta name="description">`, canonical link, and the
   OpenGraph / Twitter tags. These are what a link preview and a search result
   show. The per-tab title and description are swapped in at runtime, but a
   scraper only ever sees what is in the file.
2. The `application/ld+json` schema.org block. Delete any key that does not
   apply to you rather than leaving a placeholder — a wrong structured claim is
   worse than a missing one.

---

## 8. Your content — the `profile` object

Directly under `SITE`. Five arrays, each rendered straight onto the page.

```js
const profile = {
    skills:          [ "Python", "…" ],
    experience:      [ { role, organization, date, description }, … ],
    education:       [ { degree, school, date }, … ],
    accomplishments: [ { title, description, link?, demo? }, … ],
    projects:        [ { title, org, date, description, tags, link, demo? }, … ],
    photos:          [ … ]      // placeholders only — see Part IV
};
```

Notes:

- Order in the array is order on the page.
- `education[].school` may contain `<br>` for a two-line institution name.
  Nothing else in these strings is interpreted as markup.
- `link` and `demo` are optional on accomplishments and cards. Omit the key
  rather than setting it to `""`, except on a card where `""` is meaningful —
  see §9.
- **Do not hand-edit `profile.photos`.** It is replaced wholesale by `photos.js`
  as soon as any photograph exists. The eight entries there are placeholder
  tiles so the gallery still looks deliberate with no images at all.

The entries that ship are examples chosen to show every field in use — one
accomplishment with no link, one with a repository, one with both. Replacing
them is the job; keeping their shape is the point.

---

## 9. Adding a card

Add an entry to `profile.projects`:

```js
{
    title: "A Project With Code",
    org:   "Where It Was Built",
    date:  "2025",
    description: "What it does and what you built…",
    tags:  ["Python", "Automation", "CLI"],
    link:  "https://github.com/your-username/a-repository",
    demo:  "https://your-username.github.io/a-repository/"   // optional
}
```

**How the fields behave:**

| Field | Effect |
| --- | --- |
| `tags` | Clickable chips on the card **and** the filter row above the grid. They also pick the card's colour — see below |
| `link` | Renders "View on GitHub →". Use `""` for work with no public repository — the button is dropped, which is the right thing for anything you can describe but not share |
| `demo` | When present the card leads with **"Open the live version →"** in cyan, and `link` steps down to a quieter "Source on GitHub →" |

**Card colours** come from the tags. `PROJECT_FAMILIES` in [`script.js`](script.js)
maps sets of tags to four hues:

| Family | Hue | Example tags |
| --- | --- | --- |
| embedded | amber | STM32, Embedded, C, C++, Robotics, Sensors, Hardware, Networking |
| sim | violet | Canvas 2D, Simulation, Physics, JavaScript |
| software | pink | Python, CLI, Automation, R, Data Viz, Excel |
| cheme | green | ChemE, Mass Transfer, Modelling, Biomedical, LCA, Optimisation |

A card whose tags match no family gets a stable colour hashed from its title —
consistent across loads, just not part of a family. These families are a
starting point, not a fixture: rename them, replace the tag lists, or reduce
them to one. They exist so a grid of a dozen cards reads as grouped rather than
as confetti.

The **first card of an unfiltered grid runs full width.** Put the one you most
want seen first in the array.

---

## 10. The tabs: renaming, repurposing, removing

A tab is two things, and it matters which one you are changing.

The **label** is what the nav button says. It is content, and it lives in
`SITE.tabs`.

The **slug** is the identifier. It selects which simulation runs behind the tab,
which accent colour the tab wears, and what the URL hash says. The three
non-home slugs are named after their *backdrop* — `galaxy`, `lens` — rather than
after any content, precisely so that nothing about them assumes what you do.

```js
tabs: [
    { slug: "home",    label: "Home",    description: "…" },
    { slug: "galaxy",  label: "Galaxy",  description: "…" },
    { slug: "lens",    label: "Lens",    description: "…" },
    { slug: "contact", label: "Contact", description: "…" }
]
```

`description` is that tab's meta description, swapped in when the tab opens.

### Renaming a tab

Change its `label`. That is the entire operation — the nav button, the document
title and the command palette row all read from this list. The URL hash does not
change, so links people already have keep working.

### Repurposing a tab

The common case: keep the simulation, replace what sits in front of it. A writer
who wants essays over Andromeda edits the galaxy panel's markup in
[`index.html`](index.html) and the cards in `profile.projects`, and changes the
label to "Writing". Nothing else needs to move, and the slug staying `galaxy` is
correct — it describes the backdrop, which has not changed.

### Renaming a slug

Only worth doing if the hash in the URL bothers you. It is a careful
find-and-replace across three files:

| File | What to change |
| --- | --- |
| `script.js` | The `slug` in `SITE.tabs`; the key in `SCENE_INIT`; every `dataset.activeTab === "…"` guard inside that scene's animation loop |
| `index.html` | The panel's `id="panel-…"` and `data-panel`, the nav button's `id="tab-…"`, `aria-controls` and `data-tab-target`, and any `data-scroll-target` pointing into that panel |
| `style.css` | `#panel-…` and `[data-panel="…"]` rules, and `body[data-active-tab="…"]` |

Two warnings:

- **`.home-*` selectors in `style.css` are not tab slugs.** `.home-section`,
  `.home-scroll`, `.home-aura`, `#home-profile` and friends are section names
  that happen to start with the same word. A blind replace on `home` will break
  the layout.
- **Old links break.** Anyone who bookmarked `#lens` lands on the first tab
  instead. There is no redirect.

### Removing a tab

1. Delete its entry from `SITE.tabs`.
2. Delete its `<section class="tab-panel">` and its nav `<button>` from
   `index.html`, plus its `<canvas>` near the top of `<body>`.
3. Delete its key from `SCENE_INIT` in `script.js`.
4. Delete its block from `style.css` (`#panel-…`, `[data-panel="…"]`,
   `body[data-active-tab="…"]`, and its scene-hint and reveal rules).

The command palette and the number-key shortcuts re-derive themselves from
`SITE.tabs`, so neither needs touching — a three-tab site gets three palette
rows and keys `1`–`3`.

### Adding a section to a tab

Use the existing pattern:

```html
<section class="home-section" id="home-writing" aria-label="Writing">
    <div class="section-heading">
        <p class="eyebrow">Writing</p>
        <h2>Things I have written.</h2>
    </div>
    <p class="wide-copy">…</p>
</section>
```

The `aria-label` is doing double duty: it is what a screen reader announces, and
it is what the command palette calls the section. Anything with one shows up in
the palette automatically, so there is no second list to maintain.

Three ways to control that:

| You want | Do this |
| --- | --- |
| A palette row with a different name from the `aria-label` | Add `data-palette="Better name"` |
| No palette row at all | Add `data-palette="off"` |
| A palette row on something that is not a `<section>` | Add `data-palette="Its name"` to any element |

`.void-break` and `.observation` elements are skipped automatically — they are
scenery, not destinations. Hidden sections are skipped too, which is why the
geotag globe stays out of the palette until you have a geotagged photograph.

---

## 11. Editing page copy

| What | Where |
| --- | --- |
| Hero paragraph, section headings, lead paragraphs, the "void break" one-liners | [`index.html`](index.html) — plain markup, edit directly |
| Your name, tagline, contact links | `SITE` in [`script.js`](script.js) — see §7 |
| Tab labels and per-tab meta descriptions | `SITE.tabs` — see §10 |
| `<title>`, link previews, schema.org | `index.html`, marked `EDIT ME` — see §7 |
| Interaction hint copy | `initSceneHints` in `script.js` — two sets, pointer and touch |
| Site name, theme colour, install metadata | [`site.webmanifest`](site.webmanifest) |

The simulation, telemetry and equation copy is deliberately *not* about you —
it describes physics. It is meant to be kept.

---

## 12. Theming

Everything visual is driven from custom properties at the top of
[`style.css`](style.css).

| Token group | Controls |
| --- | --- |
| The `:root` colour variables | Ink, panel, accent and glow colours across the whole site |
| The `--step-*` scale | Every type size. They are a modular scale — change the ratio and the whole page rescales in proportion |
| The three elevation tiers | Panel shadows and their layering |

Per-tab accents are set in three places, all keyed by slug: the
`body[data-active-tab="…"]` starfield hue animation, the
`.main-nav .tab-trigger[data-tab-target="…"]` active colour, and the
`.tab-panel[data-panel="…"]` panel treatment. There is also a `PAL` table in
`initSceneTransition` (`script.js`) giving each tab the two colours its
between-tab wipe uses.

Fonts live in `fonts/` as a latin `woff2` subset of Inter, self-hosted so first
paint never waits on a third party. To swap the typeface, replace those files
and the `@font-face` blocks and the `--font-*` variables in `style.css`, and
update the two `<link rel="preload">` tags in `index.html`.

### Performance

`PERF` near the top of `script.js` profiles the device once — pixel ratio, touch,
screen size, `prefers-reduced-motion` — and every simulation reads it for its
frame rate, particle count and canvas resolution. If the site runs hot on your
machine, that object is the one place to turn things down.

Under `prefers-reduced-motion` the scenes stop animating and render a static
frame; under `prefers-contrast: more` the panels go opaque and the glows are
dropped; under Windows High Contrast the decorative canvases step aside
entirely. All three are already wired — if you add a section, follow the same
pattern rather than inventing a fourth.

---

## 13. Editing telemetry and equations

Each scene has a readout array and an equations array. To add a card:

**A telemetry metric** — append to the scene's `metrics` array:

```js
{
    label:    "Rotation velocity",
    unit:     "km/s",
    unitName: "kilometres per second",
    src:      1,                        // index into that scene's SOURCES array
    get:      (state) => 250,           // or `text: "Andromeda"` for a static value
    desc:     "Stars orbit at about 250 km/s…"
}
```

> ⚠ **Also add an entry to that scene's `simNames` array, at the same position.**
> It maps metric *i* to its micro-animation by name. It is positional: inserting a
> metric without inserting a `simNames` entry silently shifts every animation after
> it onto the wrong card.

**An equation card** — append to the `equations` array in the scene's
`render*Equations()` function:

```js
{
    name: "Circular Rotation Velocity",
    formula: `<i>v</i>(<i>r</i>) = …`,      // HTML; F() and R() build fractions and roots
    vars: [ [`<i>v</i>`, "orbital speed at radius r"], … ],
    explain: "The speed a star needs to hold a circular orbit…",
    src: 1                                   // index into the scene's SOURCES array
}
```

`src` indexes the scene's sources array (`GALAXY_SOURCES`, `OPTICS_SOURCES`,
`ARRAY_SOURCES`, `FOURD_SOURCES`). Add the citation there first, then reference its
index. Every number on this site is sourced; keep it that way.

The fold count above each grid updates itself — no manual bookkeeping.

---

# Part IV — Photographs

## 14. The photo workflow

Drop JPEGs into `images/`, then:

```bash
python3 build_photos.py
```

That writes `photos.js` (the gallery data the site loads), generates the WebP
thumbnail ladder into `images/thumbs/`, prunes thumbnails for photos you removed,
and updates `photo_dates.json`. Commit all of them.

To remove a photograph, delete it from `images/` and run the script again.

With no photographs at all, the gallery renders the eight placeholder tiles in
`profile.photos` and everything still works — that is a supported state, not a
broken one.

### ⚠ Check your photos for GPS before you publish them

Phones and many cameras write the exact coordinates of every shot into the file,
and **this site uses them**. Any geotagged frame gets a pin on the rotating globe
on the gallery tab, at roughly 10 metre precision, with a link out to a map — and
`photos.js` is a plain text file in your repository listing every one of them
alongside a capture timestamp and the camera model.

Photographs taken at home, published with a date, will show where you live. Two
frames a year apart at the same coordinates make that unambiguous.

See what a file actually carries:

```bash
python3 -c "from PIL import Image; print(Image.open('images/your-photo.jpg').getexif())"
```

To strip location while keeping the shot settings the optics simulation reads:

```bash
exiftool -gps:all= images/*.jpg
```

Or export from your editor with location sharing turned off. If you would rather
keep the pins, keep them on purpose — the globe is a good thing to have when the
frames are of places rather than of home.

Removing GPS from the files is not enough on its own if you have already run
`build_photos.py`: delete the stale coordinates from `photos.js` by regenerating
it, and remember that anything already pushed stays in your git history.

---

## 15. Titles, captions and tags

Every photograph's title, caption and tags come from **the photo's own embedded
metadata** first — the fields Lightroom, Capture One or Photos write when you set a
Title or Caption on export:

```
title   : XMP dc:title       → IPTC Object Name     → EXIF XPTitle → filename
caption : XMP dc:description → IPTC Caption-Abstract → EXIF ImageDescription
tags    : XMP dc:subject     → IPTC Keywords
```

So the ideal workflow is: caption the photo in your editor, export, drop it in,
push.

### Overriding without re-exporting

[`captions.json`](captions.json) overrides any of the three, per filename:

```json
{
  "img-0204.jpg": {
    "title":  "First light",
    "detail": "Dawn over water",
    "tags":   ["Landscape", "Sunrise"]
  }
}
```

An empty string blanks a caption; an empty list clears the tags. No re-encoding is
needed — just rebuild.

### Tagging visually

Hand-editing JSON for three dozen photographs is miserable. Use the built-in tool:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000/tag_photos.html>. It shows every photo with its
thumbnail and a tag editor — click a palette chip or type with autocomplete — and
saves `captions.json` for you (in place in Chrome/Edge, as a download elsewhere).
It preserves existing titles and captions and only touches tags.

Then regenerate:

```bash
python3 build_photos.py
```

Tags become chips on the gallery tiles and in the viewer, and drive the
click-to-filter chip row. **The filter row stays hidden until at least one photo is
tagged**, so an untagged gallery shows no empty control.

---

## 16. Gallery order

The gallery is newest-first, and "newest" is **frozen**, not recomputed.

[`photo_dates.json`](photo_dates.json) maps each filename to an ISO date. A photo is
stamped once — from its EXIF capture date, or its file-modified time if it has none
— and then never recomputed. This is deliberate: git resets real file
timestamps on every checkout, so recomputing would reshuffle the gallery at random.

**To move a photo in the order, edit its date in `photo_dates.json`** and commit.
Keep the file committed. Deleting it re-stamps everything from timestamps git has
already flattened, and the order will change.

Visitors can re-sort by Oldest, Orientation or Shuffle; those are view state and
live in the URL, not in the data.

---

## 17. Downloads

Each photograph can be downloaded from its viewer. By default the download button
serves the gallery image itself, which is all most sites need.

To offer a choice of resolutions, put pre-sized JPEGs in
`images/downloads/<filename-without-extension>/`. `build_photos.py` discovers
whatever is there and lists it, and the picker shows each size with its dimensions
and file size. Nothing generates that ladder for you — it is a place to put files,
not a pipeline.

The site treats the last (largest) entry as the default full-resolution download.
A photograph with no ladder falls back to the gallery image, so downloads never
break.

`robots.txt` keeps crawlers out of `images/downloads/` — those are multi-megabyte
frames that only the download button should ever serve.

> **Full-resolution files leave your machine on purpose.** That is the trade-off
> for offering real downloads. It also grows the repository fast; a dozen 6000 px
> frames is comfortably over 100 MB.

---

# Part V — Operating it

## 18. Deploying

Push to GitHub, then **Settings → Pages → Deploy from a branch**, and pick your
branch and `/ (root)`.

That is all. There is no build step and no workflow to configure. A `.nojekyll`
file is included so Pages serves the files exactly as they are rather than running
them through Jekyll, which a hand-written site does not want.

Anything in the repository is served, including `build_photos.py`, `tag_photos.html`
and these documents. None of it is harmful — `tag_photos.html` carries a `noindex`
and only writes a local file — but delete what you would rather not host.

### If you want to ship less JavaScript

`script.js` is a few hundred kilobytes of commented source, which is how it is
meant to be read and not what a phone should parse on a cold visit. To minify it,
run esbuild over `script.js`, `spacetime-engine.js` and `style.css` as a deploy
step, into a folder you publish instead of the root.

One caveat if you do: **wrap `script.js` and `spacetime-engine.js` in an IIFE
first.** A minifier will not rename globals, and both files declare everything at
the top level, so without the wrapper every function name ships spelled out.
`spacetime-engine.js` then needs `window.createSpacetimeLattice = createSpacetimeLattice;`
appended inside the wrapper, because `script.js` calls it by bare name. Leave
`photos.js` and `sw.js` unwrapped — one assigns `window.PHOTOS`, the other runs in
worker scope where the top level is already private.

Minifying is a load-time improvement, not a security measure. A browser cannot run
code it has not been given.

---

## 19. The social preview card

`og.jpg` is the 1200×630 image that unfurls wherever the site is pasted. Without it
the site previews as a blank rectangle, because a scraper never runs the page's
JavaScript and so never sees the simulations.

```bash
python3 build_og.py
```

This draws `og.jpg` and `apple-touch-icon.png` using the same tesseractic-honeycomb
projection as the Home backdrop, so the preview is a real frame of the site's own
geometry. Both outputs are committed.

`build_og.py` has its own constants block at the top — `FIRST_NAME`, `LAST_NAME`,
`INITIALS`, `EYEBROW`, `STRAPLINE` — because the card draws them into the pixels
and cannot read `SITE`. Set them to match, then run it.

Run it **by hand, after changing your name or the look**. It is deliberately not
automated: it depends on system fonts, and the output should only change when you
decide it should.

---

## 20. Service worker maintenance

`sw.js` caches the shell (stale-while-revalidate) and the photo ladder
(cache-first), so repeat visits paint from disk and the site works offline.

> **The one rule: bump `SHELL_CACHE` in `sw.js` whenever the shell changes shape.**

"Changes shape" means `index.html`, `style.css` and `script.js` changed together in
a way that makes the new markup depend on the new CSS. Without the bump,
stale-while-revalidate serves a returning visitor the old shell for one more visit —
briefly pairing a new stylesheet with old markup. The `v2` and `v3` comments in the
file record which redesigns forced it.

Photo caches (`ASSET_CACHE`) deliberately survive a shell bump. Re-downloading
17 MB of thumbnails because a CSS rule changed would defeat the point.

### During local development

A stale service worker will happily serve you the old `script.js` after an edit, and
you will spend twenty minutes debugging code you did not write. Clear it first:

```javascript
(async()=>{for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister();for(const k of await caches.keys())await caches.delete(k);location.reload()})()
```

Paste that in the browser console, or use DevTools → Application → Service Workers →
Unregister, with "Disable cache" ticked in the Network tab.

---

## 21. Pre-flight checklist

Before pushing anything non-trivial, walk this:

**Every tab**
- [ ] All four tabs open and their backdrops animate
- [ ] Keys `1`–`4` switch tabs; Back returns to the previous one
- [ ] No errors in the console
- [ ] The equation folds open, and their card counts are right
- [ ] Cards fade in on scroll rather than appearing at opacity 0

**Home**
- [ ] Scrolling accelerates the flight; the telemetry numbers climb with it
- [ ] Clicking folds space; holding warps

**Projects**
- [ ] The tag chips filter; clicking a tag on a card filters; clicking it again clears
- [ ] The filter survives a reload (`?proj=` is in the URL)
- [ ] The collision slider moves the scene and the stage text
- [ ] Any project with a `demo` shows both links, live version first

**Photography**
- [ ] Tiles load thumbnails, not originals (check the Network tab — nothing from
      `images/*.jpg` should load until you open the viewer)
- [ ] Sort and filter both work and both land in the URL
- [ ] The viewer opens, ← / → step, Esc closes, Back closes it once
- [ ] "Copy link to this frame" produces a URL that reopens that frame
- [ ] "Compute this frame's optics" changes the readout and shows the loaded-lens bar
- [ ] The globe spins, pins are hoverable, clicking one opens the frame

**Contact**
- [ ] Clicking the sky steers the array
- [ ] The transmit console fires a pulse train then opens the mail client
- [ ] The ISS HUD appears (or is cleanly absent offline)

**Modes**
- [ ] With `prefers-reduced-motion: reduce` forced on, nothing animates and nothing
      is invisible
- [ ] At 375 px wide, nothing overflows horizontally
- [ ] `SHELL_CACHE` bumped if the shell changed shape

---

## 22. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Edits to `script.js` have no effect | Stale service worker or HTTP cache | Unregister the SW and clear caches ([§17](#17-service-worker-maintenance)) |
| Gallery is empty, tiles are coloured gradients | No photographs, so the placeholder entries render | Add images and run `build_photos.py` |
| A photo's title reverts after a push | You hand-edited `photos.js` | `photos.js` is generated. Use the photo's metadata or `captions.json` |
| New photograph does not appear | `photos.js` not regenerated, or the extension is not in `EXTENSIONS` | Run `build_photos.py`; check the extension is jpg/jpeg/png/webp/gif/tif/tiff |
| Gallery order shuffled unexpectedly | `photo_dates.json` was deleted or not committed | Restore it from git; it is the ordering source of truth |
| Tiles are enormous downloads | Thumbnails missing — `images/thumbs/` was not committed | Run `build_photos.py` and commit `images/thumbs/` |
| Filter chip row does not appear | No photo (or project) carries a tag | Tag something; the row is hidden by design until then |
| A readout card shows the wrong little animation | `simNames` is out of step with `metrics` | They are positional — one entry each, same order |
| Optics readout says "assumed full-frame" | The camera wrote no 35 mm-equivalent tag and is not in `CROP_FACTORS` | Add the model and its crop factor to `CROP_FACTORS` in `build_photos.py` |
| ISS HUD never appears | Network blocked, or the API is down. It gives up after 3 failures | Expected degradation. The catalogue sky still renders |
| Deploy job fails at the last step | Pages source is still "Deploy from a branch" | Settings → Pages → source: GitHub Actions |
| `build_photos.py` wrote nothing | Nothing changed — it only re-encodes thumbnails whose source is newer | Expected |
| Returning visitors see broken layout for one visit | `SHELL_CACHE` was not bumped | Bump it; the next visit self-corrects |
| `build_photos.py` fails on import | Pillow is missing from the `python3` on your PATH | `pip install -r requirements.txt`, activating your venv first |
| Frame rate drops on a laptop | The Home engine's quality governor is stepping the backing store down — working as intended | Nothing to do. It steps back up when there is headroom |

---

## 23. Where things go stale

Places nothing enforces consistency, worth checking when you change something big:

| If you change… | Also update… |
| --- | --- |
| Your role, university, or social links in `profile` | The JSON-LD in `index.html` (lines 42–73) |
| Contact links | `index.html` `.contact-links` **and** the palette items in `initCommandPalette` |
| Section IDs or names | `REVEAL_SELECTOR`, the palette's `goSection` targets, `#`-anchored scroll triggers |
| A tab's purpose or content | `TAB_META` titles and descriptions |
| The look of the Home backdrop | Re-run `build_og.py` so the preview card still matches |
| `index.html` + `style.css` + `script.js` together | `SHELL_CACHE` in `sw.js` |
| Anything in the feature set | `README.md` |
| A camera or lens new to the gallery | `CROP_FACTORS` in `build_photos.py`, if it omits the 35 mm-equivalent tag |

There are also three known inconsistencies already present in the documentation —
a "Now" section described in `README.md` that does not exist, a function credited
under the wrong name in an `index.html` comment, and a watermark layer described in
`signlib.py` that was deliberately dropped. They are catalogued in
[TECHNICAL.md §15](TECHNICAL.md#15-known-documentation-drift).

---

*Companion documents: [TECHNICAL.md](TECHNICAL.md) — how it works inside · [README.md](README.md) — overview · [EQUATIONS.tex](EQUATIONS.tex) — the equation sheet.*
