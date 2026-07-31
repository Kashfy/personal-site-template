/* ═══════════════════════════════════════════════════════════════════
   YOUR DETAILS

   This block and the `profile` object below it are the only things you
   have to edit. Everything after them is the site itself - four Canvas
   2D simulations, their telemetry, and the equations behind them - and
   none of it needs to know who you are.

   One thing here cannot be read from JavaScript: the schema.org block
   in index.html is served as application/ld+json, so a search engine
   can parse it without running any code. Edit that by hand to match.
   ═══════════════════════════════════════════════════════════════════ */
const SITE = {
    name: "Your Name",
    firstName: "Your",          // the hero renders these on two lines
    lastName: "Name",
    initials: "YN",             // the header logo - also favicon.svg and build_og.py
    tagline: "Your field | What you do",

    email: "you@example.com",
    github: "https://github.com/your-username",
    linkedin: "",               // leave "" and every LinkedIn link disappears
    url: "https://your-username.github.io/",

    /* Ground station for the Contact tab. The night sky behind the array
       is drawn for this position at the current moment, and the ISS map
       marks it and works out when the station is above your horizon.
       Defaults to the Royal Observatory, Greenwich. */
    observer: { lat: 51.4779, lon: -0.0015, name: "Greenwich, UK" },

    /* The tabs, in the order they appear.

       `label` is yours - rename these to whatever the tabs actually hold.
       The nav, the page title and the command palette all follow.

       `slug` is the identifier. It picks which simulation runs behind the
       tab and which accent colour the tab wears, and it is what the URL
       hash uses (#galaxy, #lens). The three non-home slugs are named after
       their backdrop rather than any particular content, so nothing here
       assumes what you put in front of them. Changing a slug means editing
       a few more places - see MANUAL.md, "Renaming a slug".

       Removing a tab is documented there too. */
    tabs: [
        {
            slug: "home",
            label: "Home",
            description: "Portfolio and resume, over a flight through four-dimensional space."
        },
        {
            slug: "galaxy",
            label: "Galaxy",
            description: "Selected work, over a simulation of the Andromeda galaxy."
        },
        {
            slug: "lens",
            label: "Lens",
            description: "A gallery, over a simulation of light converging through a camera lens."
        },
        {
            slug: "contact",
            label: "Contact",
            description: "Get in touch, over a deep-space radio link under the real night sky."
        }
    ]
};

/* ═══════════════════════════════════════════════════════════════════
   YOUR CONTENT

   Every array below is rendered straight onto the page. The entries here
   are examples showing the shape of each one - replace them.

   Optional fields are marked. An entry that omits an optional field just
   renders without it, so there is no need to carry empty keys around.
   ═══════════════════════════════════════════════════════════════════ */
const profile = {
    // Rendered as a cloud of chips under Education on the Home tab.
    skills: [
        "Your Discipline",
        "A Related Field",
        "Python",
        "JavaScript",
        "Data Analysis",
        "Git",
        "Linux",
        "Technical Writing"
    ],

    // The Experience timeline on the Home tab, newest first.
    experience: [
        {
            role: "Your Role",
            organization: "Where You Did It",
            date: "2024 - Present",
            description: "What you were responsible for and what came of it. Two sentences is plenty - the cards are deliberately short, and the detail belongs in Projects."
        },
        {
            role: "An Earlier Role",
            organization: "Somewhere Else",
            date: "2022 - 2024",
            description: "The same again. Keep the voice consistent across entries; the timeline reads as one column."
        }
    ],

    // The Education timeline. `school` may carry a <br> to split a long
    // institution across two lines - nothing else in it is interpreted.
    education: [
        {
            degree: "B.S. Your Subject",
            school: "Your University<br>Your School or Faculty",
            date: "2022 - 2026"
        },
        {
            degree: "A Certificate or Second Degree",
            school: "Where You Earned It",
            date: "2021"
        }
    ],

    // The Accomplishments grid on the Home tab.
    // `link` and `demo` are both optional; each renders as a button.
    accomplishments: [
        {
            title: "Something You Achieved",
            description: "One or two sentences on what it was and why it mattered. No link on this one, which is fine - the card simply renders without buttons."
        },
        {
            title: "Something With A Repository",
            description: "An accomplishment that has code behind it. The `link` below becomes a Source button.",
            link: "https://github.com/your-username/a-repository"
        },
        {
            title: "Something People Can Try",
            description: "This one carries both a repository and a live deployment, so the card renders two buttons.",
            link: "https://github.com/your-username/another-repository",
            demo: "https://your-username.github.io/another-repository/"
        }
    ],

    /* The card grid on the Galaxy tab.

       `tags` drive the filter chips above the grid - the row builds itself
       from whatever tags appear here and stays hidden until at least one
       project carries one. Reuse tags across projects; a tag used once is
       a filter that shows one card.

       `link` and `demo` are optional. An empty `link` renders no button,
       which is the right thing for work that isn't public. */
    projects: [
        {
            title: "A Project With Code",
            org: "Where It Was Built",
            date: "2025",
            description: "What the project does, what you built, and anything about it worth a stranger's attention. These read best at three or four sentences - long enough to say something, short enough to scan.",
            tags: ["Python", "Automation", "CLI"],
            link: "https://github.com/your-username/a-repository"
        },
        {
            title: "A Project People Can Try",
            org: "Personal",
            date: "2025",
            description: "This one carries a `demo` as well, so its card renders a second button pointing at the deployed thing.",
            tags: ["JavaScript", "Data Viz"],
            link: "https://github.com/your-username/another-repository",
            demo: "https://your-username.github.io/another-repository/"
        },
        {
            title: "Work That Isn't Public",
            org: "A Company Or A Team",
            date: "2023 - 2024",
            description: "An empty `link` renders no button at all. Use this shape for anything you can describe but not share.",
            tags: ["Python", "Automation"],
            link: ""
        }
    ],
    // Drop real photos into an images/ folder and set `image` to the path
    // (e.g. "images/night-signal.jpg"); set `aspect` to the photo's width / height.
    // Until then each tile renders as a themed placeholder.
    photos: [
        {
            title: "Night signal",
            detail: "Long exposure · city lights",
            image: "",
            aspect: "2 / 3",
            gradient: "radial-gradient(circle at 22% 24%, #6c7dff, transparent 16rem), linear-gradient(150deg, #05040f, #1a1442 60%, #04030a)",
            tilt: "-9deg"
        },
        {
            title: "Deep field",
            detail: "Astrophotography · wide",
            image: "",
            aspect: "3 / 2",
            gradient: "radial-gradient(circle at 70% 26%, #7b6bff, transparent 15rem), linear-gradient(145deg, #04030c, #241a52)",
            tilt: "12deg"
        },
        {
            title: "Afterglow",
            detail: "Golden hour · colour",
            image: "",
            aspect: "1 / 1",
            gradient: "radial-gradient(circle at 30% 70%, #a86cff, transparent 14rem), linear-gradient(150deg, #0a0620, #2a1a55 55%, #060310)",
            tilt: "-15deg"
        },
        {
            title: "Lumen",
            detail: "Studio · light study",
            image: "",
            aspect: "4 / 5",
            gradient: "radial-gradient(circle at 64% 30%, #8f9bff, transparent 14rem), linear-gradient(140deg, #06050f, #201a4a)",
            tilt: "8deg"
        },
        {
            title: "Drift",
            detail: "Intentional camera motion",
            image: "",
            aspect: "3 / 2",
            gradient: "radial-gradient(circle at 36% 60%, #6ea6ff, transparent 15rem), linear-gradient(150deg, #05040e, #191d4a)",
            tilt: "-6deg"
        },
        {
            title: "Aperture",
            detail: "Bokeh · open at f/1.8",
            image: "",
            aspect: "1 / 1",
            gradient: "radial-gradient(circle at 50% 45%, #9c8cff, transparent 12rem), linear-gradient(145deg, #07061a, #241a55)",
            tilt: "14deg"
        },
        {
            title: "Horizon line",
            detail: "Minimal landscape",
            image: "",
            aspect: "16 / 9",
            gradient: "radial-gradient(circle at 78% 38%, #6cc2ff, transparent 16rem), linear-gradient(150deg, #04040e, #14224a)",
            tilt: "-3deg"
        },
        {
            title: "First light",
            detail: "Dawn over water",
            image: "",
            aspect: "4 / 5",
            gradient: "radial-gradient(circle at 40% 28%, #8f7bff, transparent 13rem), linear-gradient(150deg, #06041a, #221a52 55%, #05030f)",
            tilt: "10deg"
        }
    ]
};

/* ── Shared performance profile - one device check drives pixel ratio, frame
   rate, and particle density for every Canvas-2D simulation and mini-sim, so
   the site stays smooth on phones and mid-range laptops. ── */
const PERF = (() => {
    const dprRaw = window.devicePixelRatio || 1;
    const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const touch = ("ontouchstart" in window) || navigator.maxTouchPoints > 0;
    const isMobile = touch && Math.min(window.innerWidth, window.innerHeight) <= 820;
    const mem = navigator.deviceMemory || 4;
    const cores = navigator.hardwareConcurrency || 4;
    const lowEnd = !isMobile && (mem <= 4 || cores <= 4);

    let dprCap, fps, simFps, density;
    if (isMobile) { dprCap = 1.4; fps = 30; simFps = 18; density = 0.5; }
    else if (lowEnd) { dprCap = 1.5; fps = 40; simFps = 22; density = 0.72; }
    else { dprCap = 2; fps = 45; simFps = 26; density = 1; }

    return {
        dpr: Math.min(dprRaw, dprCap),
        frame: 1000 / fps,
        simFrame: 1000 / simFps,
        density: density,
        mobile: isMobile,
        reduced: reduced
    };
})();

/* ═══════════════════════════════════════════════════════════════════
   Cinematic tab transition - a hyperspace warp fired on every tab
   change, tinted to the destination scene's palette (violet-cyan for
   the lattice, pink-amber for the galaxy, indigo for the lens, teal for
   the array). It plays over the top of the page while the incoming
   panel runs its own entrance, so navigating reads as a jump between
   universes rather than a swap of pages. Skipped under reduced motion;
   registered after initTabs so the initial load doesn't flash.
   ═══════════════════════════════════════════════════════════════════ */
function initSceneTransition() {
    if (PERF.reduced) return;
    const PAL = {
        home:    ["120,150,255", "120,225,255"],
        galaxy:  ["255,90,160", "255,150,90"],
        lens:    ["130,115,255", "165,150,255"],
        contact: ["80,200,220", "90,150,235"]
    };
    const overlay = document.createElement("div");
    overlay.id = "scene-transition";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML = '<div class="warp-streaks"></div><div class="warp-core"></div>';
    document.body.appendChild(overlay);
    const streaks = overlay.querySelector(".warp-streaks");
    const core = overlay.querySelector(".warp-core");
    let anims = [];

    window.addEventListener("portfolio:tabchange", (e) => {
        const pal = PAL[e.detail && e.detail.tab] || PAL.home;
        overlay.style.setProperty("--wa", "rgba(" + pal[0] + ",1)");
        overlay.style.setProperty("--wb", "rgba(" + pal[1] + ",1)");
        overlay.style.setProperty("--wb0", "rgba(" + pal[1] + ",0)");
        anims.forEach((a) => a.cancel());
        const dir = Math.random() < 0.5 ? 1 : -1;
        anims = [
            streaks.animate([
                { opacity: 0, transform: "scale(0.35) rotate(0deg)" },
                { opacity: 0.7, offset: 0.32 },
                { opacity: 0, transform: "scale(2.5) rotate(" + (dir * 10) + "deg)" }
            ], { duration: 720, easing: "cubic-bezier(0.16,1,0.3,1)" }),
            core.animate([
                { opacity: 0, transform: "scale(0.6)" },
                { opacity: 0.6, offset: 0.3 },
                { opacity: 0, transform: "scale(1.35)" }
            ], { duration: 620, easing: "ease-out" })
        ];
    });
}

// Animate only the mini-sims currently on screen - when a long readout is
// scrolled, most of its cards sit off the viewport and need not redraw.
function observeSimCards(sims) {
    if (!("IntersectionObserver" in window)) { sims.forEach((s) => { s.vis = true; }); return; }
    const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
            for (let i = 0; i < sims.length; i++) {
                if (sims[i].canvas === e.target) { sims[i].vis = e.isIntersecting; break; }
            }
        }
    }, { rootMargin: "80px" });
    sims.forEach((s) => { s.vis = true; io.observe(s.canvas); });
}

/* ═══════════════════════════════════════════════════════════════════
   Per-tab scene loading.

   Every tab is a full physics scene: the galaxy alone allocates a couple of
   thousand stars plus ribbons and dust, the array several hundred more, and
   each scene builds a readout grid of live mini-simulations behind it. Building
   all four at DOMContentLoaded meant a visitor paid for Andromeda, the lens and
   the deep-space link before the first frame of the void they were actually
   looking at - and most visitors never open Contact at all.

   So each scene's heavy initialisers wait here until its tab is first shown.
   What stays eager is anything that must already be listening when a tab
   change happens: the warp transitions (a listener added while the tabchange
   event is mid-dispatch would miss that very event), and the shared chrome.
   ═══════════════════════════════════════════════════════════════════ */
const SCENE_INIT = {
    home: [
        renderResume, renderAccomplishments, renderEquations,
        initSpacetime, initTelemetry
    ],
    galaxy: [
        initProjectState, renderProjects, initProjectFilter,
        initProjectGalaxy, initGalaxyReadout, renderGalaxyEquations
    ],
    lens: [
        // Order matters here. initGalleryState adopts any ?sort/?tag from the
        // URL first, so renderPhotos draws the right grid and the chip row and
        // sort buttons are built already reflecting it; the lightbox and the
        // controls all read the grid renderPhotos builds.
        initGalleryState, renderPhotos, initLightbox, initPhotoFilter, initPhotoSort,
        initPhotoGlobe, initLensOptics, initOpticsReadout, renderOpticsEquations
    ],
    contact: [
        initTransmit, initSignalArray, initContactSky, initArrayReadout, renderArrayEquations
    ]
};

const sceneLoaded = Object.create(null);

function loadScene(tab) {
    if (!tab || sceneLoaded[tab] || !SCENE_INIT[tab]) return;
    sceneLoaded[tab] = true;
    for (const fn of SCENE_INIT[tab]) {
        // One scene failing must not take the rest of the page with it.
        try { fn(); } catch (err) { console.error("scene init failed:", tab, err); }
    }
    // The cards this scene just built need their scroll-reveal wiring.
    observeReveal();
    // ...and the fold above them now knows how many there are.
    refreshEquationFolds();
}

// Idle-time warm-up: once the first tab is up and interactive, quietly build
// the other three so a tab change is instant rather than paying the build cost
// on click. Anything the visitor opens sooner is built on demand by loadScene
// and simply skipped here.
function warmRemainingScenes() {
    const rest = TAB_NAMES.filter((t) => !sceneLoaded[t]);
    if (!rest.length) return;
    const idle = window.requestIdleCallback ||
        ((cb) => setTimeout(() => cb({ timeRemaining: () => 8 }), 260));
    idle(function step(deadline) {
        const next = TAB_NAMES.filter((t) => !sceneLoaded[t])[0];
        if (!next) return;
        loadScene(next);
        if (TAB_NAMES.some((t) => !sceneLoaded[t])) idle(step);
    }, { timeout: 4000 });
}

document.addEventListener("DOMContentLoaded", () => {
    // photos.js (generated from the images/ folder by build_photos.py) sets
    // window.PHOTOS. Use it when present; otherwise fall back to the themed
    // placeholder tiles below so the gallery still looks intentional when empty.
    if (window.PHOTOS && window.PHOTOS.length) profile.photos = window.PHOTOS;

    // Your name into the hero and your addresses into the contact block,
    // before anything is shown.
    renderIdentity();

    // initTabs establishes the opening tab and dispatches the first tabchange.
    // Everything below registers after it and so never hears that first event -
    // which is deliberate, and was true before scenes went lazy: arriving on a
    // tab must not play the transition for *entering* it.
    initTabs();

    initSceneTransition();
    initLensTransition();
    initSignalTransition();
    initCommandPalette();
    initScrollTriggers();
    initEquationFolds();
    initReveal();
    initHomeArrival();
    initSceneHints();

    // Every later tab change builds its scene on arrival; the opening tab is
    // built explicitly here, since its tabchange has already been and gone.
    window.addEventListener("portfolio:tabchange", (e) => loadScene(e.detail && e.detail.tab));
    loadScene(document.body.dataset.activeTab || TAB_NAMES[0]);

    window.addEventListener("load", warmRemainingScenes, { once: true });
    window.addEventListener("load", registerServiceWorker, { once: true });
});

/* Offline support and instant repeat visits (see sw.js). Registered after load
   so it never competes with first paint, and entirely optional - the site is
   static files and works exactly the same without it. Skipped on file:// and
   any other insecure origin, where service workers are unavailable. */
function registerServiceWorker() {
    if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
    navigator.serviceWorker.register("sw.js").catch(() => {});
}

/* The pieces of the page that are just you, spelled out.

   The hero name and tagline, and the three contact buttons, all come from
   SITE. Doing it here rather than in the markup means index.html carries no
   copy of your name to fall out of step, and means an address you have not
   filled in drops its button instead of rendering a link that goes nowhere.

   Not lazy like the scene initialisers: this spans two tabs and costs
   nothing, so it runs once at startup. */
function renderIdentity() {
    const set = (sel, text) => {
        const el = document.querySelector(sel);
        if (el && text) el.textContent = text;
    };
    set("#hero-tagline", SITE.tagline);
    set("#hero-first", SITE.firstName);
    set("#hero-last", SITE.lastName);

    const links = document.querySelector("#contact-links");
    if (!links) return;
    const add = (href, label, kind) => {
        if (!href) return;
        const a = document.createElement("a");
        a.className = "button " + kind;
        a.href = href;
        a.textContent = label;
        // Only the outbound ones open away from the page; mailto: must not.
        if (!href.startsWith("mailto:")) {
            a.target = "_blank";
            a.rel = "noreferrer";
        }
        links.appendChild(a);
    };
    add(SITE.email && "mailto:" + SITE.email, "Email", "primary");
    add(SITE.github, "GitHub", "secondary");
    add(SITE.linkedin, "LinkedIn", "secondary");
}

function renderResume() {
    const experienceList = document.querySelector("#experience-list");
    const educationList = document.querySelector("#education-list");
    const skillsList = document.querySelector("#skills-list");

    profile.experience.forEach((item) => {
        experienceList.appendChild(createTimelineItem(item.role, item.organization, item.date, item.description));
    });

    profile.education.forEach((item) => {
        educationList.appendChild(createTimelineItem(item.degree, item.school, item.date));
    });

    profile.skills.forEach((skill) => {
        const tag = document.createElement("span");
        tag.className = "skill-tag";
        tag.textContent = skill;
        skillsList.appendChild(tag);
    });
}

function createTimelineItem(title, meta, date, description = "") {
    const item = document.createElement("article");
    item.className = "timeline-item";

    const metaLine = document.createElement("div");
    metaLine.className = "meta";
    metaLine.innerHTML = `<span>${meta}</span><span>${date}</span>`;

    const heading = document.createElement("strong");
    heading.textContent = title;

    item.append(metaLine, heading);

    if (description) {
        const copy = document.createElement("p");
        copy.textContent = description;
        item.appendChild(copy);
    }

    return item;
}

function renderAccomplishments() {
    const grid = document.querySelector("#accomplishment-grid");

    profile.accomplishments.forEach((item, index) => {
        const card = document.createElement("article");
        card.className = "accomplishment-card";
        const titleHtml = item.link
            ? `<strong><a href="${item.link}" target="_blank" rel="noopener noreferrer">${item.title}</a></strong>`
            : `<strong>${item.title}</strong>`;
        // Where the work is also running somewhere, the card says so - the
        // title keeps pointing at the repository so both destinations stay
        // reachable from the one card.
        const demoHtml = item.demo
            ? `<a class="accomplishment-link" href="${item.demo}" target="_blank" rel="noopener noreferrer">Open the live version &rarr;</a>`
            : "";
        card.innerHTML = `
            <span class="number">${String(index + 1).padStart(2, "0")}</span>
            ${titleHtml}
            <p>${item.description}</p>
            ${demoHtml}
        `;
        grid.appendChild(card);
    });
}

/* ═══════════════════════════════════════════════════════════════════
   Project accents.

   The grid had no imagery and no way to get any - these are code projects,
   not photographs - so every card was a text box and the tab read as a list.
   Instead each project is given a colour drawn from what it actually is,
   keyed off its own tags, and the card renders a procedural plate from it.
   Related work therefore shares a family resemblance on sight: the embedded
   and robotics projects run warm amber, the simulation work runs violet, the
   software and data work runs pink, the chemical engineering work runs green.

   Anything unmatched falls through to a hash of the title, so a project added
   later still gets a stable colour of its own rather than a default grey.
   ═══════════════════════════════════════════════════════════════════ */
const PROJECT_FAMILIES = [
    { name: "embedded", hue: 32,  tags: ["STM32", "Embedded", "C", "C++", "Robotics", "Sensors", "Avionics", "Hardware", "Networking", "IT Ops"] },
    { name: "sim",      hue: 268, tags: ["Canvas 2D", "Simulation", "Physics", "JavaScript"] },
    { name: "software", hue: 330, tags: ["Python", "spaCy", "CLI", "Automation", "R", "Shiny", "ggplot2", "Data Viz", "Excel"] },
    { name: "cheme",    hue: 158, tags: ["ChemE", "Mass Transfer", "Modelling", "Biomedical", "LCA", "Optimisation", "Sustainability", "Systems"] }
];

function projectAccent(project) {
    const tags = project.tags || [];
    for (const fam of PROJECT_FAMILIES) {
        if (tags.some((t) => fam.tags.includes(t))) return fam;
    }
    // Stable per-title fallback - same project, same colour, every load.
    let h = 0;
    for (let i = 0; i < project.title.length; i++) h = (h * 31 + project.title.charCodeAt(i)) % 360;
    return { name: "other", hue: h };
}

function renderProjects(animate) {
    const grid = document.querySelector("#project-grid");
    if (!grid) return;
    grid.innerHTML = "";

    let shown = 0;
    profile.projects.forEach((project) => {
        if (projectFilter && !(project.tags || []).includes(projectFilter)) return;

        const card = document.createElement("article");
        card.className = "project-card";

        const accent = projectAccent(project);
        card.dataset.family = accent.name;
        card.style.setProperty("--accent-h", accent.hue);

        // The first card of an unfiltered grid runs full width. A portfolio
        // should lead with something rather than presenting eight equal
        // rectangles; under a filter every match is equally relevant, so the
        // grid goes back to being flat.
        if (!projectFilter && shown === 0) card.classList.add("is-featured");

        if (animate && !PERF.reduced) {
            card.classList.add("is-sorting");
            card.style.animationDelay = Math.min(shown, 10) * 26 + "ms";
        }
        shown++;

        // The tags are buttons now: clicking one narrows the grid to it, the
        // same gesture the photo gallery already uses.
        const tags = (project.tags || [])
            .map((tag) => `<button type="button" class="project-tag" data-tag="${escapeHtml(tag)}">${escapeHtml(tag)}</button>`)
            .join("");

        // A project that is actually running somewhere leads with the running
        // thing - the repository is the second-best destination, so it steps
        // down to a quieter label rather than competing with the live one.
        const links = [
            project.demo
                ? `<a class="project-link" href="${project.demo}" target="_blank" rel="noreferrer">Open the live version &rarr;</a>`
                : "",
            project.link
                ? `<a class="project-link${project.demo ? " is-source" : ""}" href="${project.link}" target="_blank" rel="noreferrer">${project.demo ? "Source" : "View"} on GitHub &rarr;</a>`
                : ""
        ].filter(Boolean).join("");
        const link = links ? `<div class="project-links">${links}</div>` : "";

        card.innerHTML = `
            <div class="project-plate" aria-hidden="true"><span class="project-plate-mark">${escapeHtml(projectInitials(project.title))}</span></div>
            <div class="project-body">
                <div class="project-meta">
                    <span>${project.org}</span>
                    <span>${project.date}</span>
                </div>
                <strong>${project.title}</strong>
                <p>${project.description}</p>
                <div class="project-tags">${tags}</div>
                ${link}
            </div>
        `;
        grid.appendChild(card);
    });
}

// Two letters off the title, for the plate. Enough to distinguish the cards
// at a glance without pretending to be a logo.
function projectInitials(title) {
    const words = title.split(/[\s&-]+/).filter(Boolean);
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
}

/* ═══════════════════════════════════════════════════════════════════
   Chip row overflow - shared by the project and gallery filters.

   Both rows were rendered flat: thirty chips over the projects, fifteen
   over the gallery, every one the same weight. Three rows of pills is not
   a filter, it is a wall, and it pushed the actual work off the first
   screen. The rows are ordered by how many items actually carry each tag
   (see tagsByFrequency) and everything past the first handful folds behind
   a single "+N more".
   ═══════════════════════════════════════════════════════════════════ */

// Every distinct tag across `items`, most-used first, ties broken A-Z. The
// count is the whole point: a tag one project carries is worth less as a
// filter than one that six do, and alphabetical order buried that.
function tagsByFrequency(items) {
    const counts = new Map();
    items.forEach((item) => (item.tags || []).forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
    return [...counts.keys()].sort((a, b) =>
        (counts.get(b) - counts.get(a)) ||
        a.localeCompare(b, undefined, { sensitivity: "base" }));
}

function syncMoreLabel(more, wrap) {
    const open = wrap.classList.contains("is-expanded");
    more.textContent = open ? "Fewer tags" : "+" + more.dataset.count + " more";
    more.setAttribute("aria-expanded", String(open));
}

// Fold every chip past the first `keep` tags away behind a toggle. Called
// once, after the row has been built. `keep` excludes the leading "All".
function foldChipRow(wrap, keep) {
    const chips = [...wrap.querySelectorAll(".photo-filter-chip")];
    const extra = chips.slice(keep + 1);
    // Hiding a single chip behind a chip-sized button saves nothing.
    if (extra.length < 2) return;
    extra.forEach((c) => c.classList.add("is-extra"));

    const more = document.createElement("button");
    more.type = "button";
    more.className = "photo-filter-more";
    more.dataset.count = String(extra.length);
    more.addEventListener("click", () => {
        wrap.classList.toggle("is-expanded");
        syncMoreLabel(more, wrap);
    });
    syncMoreLabel(more, wrap);
    wrap.appendChild(more);
    revealActiveChip(wrap);
}

// A shared link can arrive filtered by a tag that lives in the folded tail
// (?proj=Excel). Open the row rather than showing a filtered grid whose
// active chip is nowhere on screen.
function revealActiveChip(wrap) {
    if (!wrap || wrap.classList.contains("is-expanded")) return;
    if (!wrap.querySelector(".photo-filter-chip.is-extra.is-active")) return;
    wrap.classList.add("is-expanded");
    const more = wrap.querySelector(".photo-filter-more");
    if (more) syncMoreLabel(more, wrap);
}

/* ═══════════════════════════════════════════════════════════════════
   Project tag filter - the same chip row the gallery uses, over the
   project grid. Eight projects across twenty-odd technologies is exactly
   the size where "show me the embedded ones" is a real question, and the
   tags to answer it were already on every card doing nothing.

   Shares the gallery's URL convention so a filtered view is shareable:
   ?proj=Embedded.
   ═══════════════════════════════════════════════════════════════════ */
let projectFilter = null;

function initProjectFilter() {
    const wrap = document.querySelector(".project-filter");
    const label = document.querySelector("#project-filter-label");
    const grid = document.querySelector("#project-grid");
    if (!wrap || !grid) return;

    const tags = tagsByFrequency(profile.projects);
    if (!tags.length) return;
    wrap.hidden = false;
    if (label) label.hidden = false;

    const chip = (value, text) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "photo-filter-chip";
        btn.dataset.tag = value;            // "" is the "All" chip
        btn.textContent = text;
        const on = (value || null) === projectFilter;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", String(on));
        return btn;
    };

    wrap.appendChild(chip("", "All"));
    tags.forEach((t) => wrap.appendChild(chip(t, t)));
    foldChipRow(wrap, 8);

    wrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".photo-filter-chip");
        if (btn) setProjectFilter(btn.dataset.tag || null);
    });

    // A tag on a card is a shortcut to filtering by it; clicking the active one
    // again clears the filter, so the chips never trap you.
    grid.addEventListener("click", (e) => {
        const tag = e.target.closest(".project-tag");
        if (!tag) return;
        setProjectFilter(tag.dataset.tag === projectFilter ? null : tag.dataset.tag);
    });
}

function setProjectFilter(tag) {
    projectFilter = tag;
    document.querySelectorAll(".project-filter .photo-filter-chip").forEach((btn) => {
        const on = (btn.dataset.tag || null) === projectFilter;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", String(on));
    });
    // Clicking a tag on a card can select one that lives in the folded tail.
    revealActiveChip(document.querySelector(".project-filter"));
    renderProjects(true);
    writeProjectState();
}

function writeProjectState() {
    if (!projectStateReady) return;
    const params = new URLSearchParams(location.search);
    if (projectFilter) params.set("proj", projectFilter);
    else params.delete("proj");
    const qs = params.toString();
    history.replaceState(history.state, "",
        location.pathname + (qs ? "?" + qs : "") + location.hash);
}

let projectStateReady = false;

// Adopt ?proj=<tag> before the grid is built, so a shared link opens on the
// filtered view rather than correcting itself after paint. An unknown tag is
// ignored, so a stale link shows the full grid instead of an empty one.
function initProjectState() {
    const tag = new URLSearchParams(location.search).get("proj");
    const known = new Set(profile.projects.flatMap((p) => p.tags || []));
    if (tag && known.has(tag)) projectFilter = tag;
    projectStateReady = true;
}

// Small HTML escaper for author-supplied text (photo tags) injected via innerHTML.
function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}

// Escaping a URL stops it from breaking out of the attribute, but not from
// being a `javascript:` one - the quotes never have to be escaped for that to
// fire. Every URL the gallery renders is a map link built by build_photos.py
// from GPS EXIF, so anything that is not plain http(s) is a photo file lying
// about itself, and gets dropped rather than linked.
function safeHttpUrl(u) {
    return /^https?:\/\//i.test(String(u || "").trim()) ? String(u).trim() : "";
}

// "#rrggbb" -> "r, g, b" for use inside rgba(); "" for anything unparseable. The
// tag chips read this as --tag-rgb so each photo's tags echo its own colour.
function hexToRgb(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return "";
    const n = parseInt(m[1], 16);
    return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}

function renderPhotos(animate) {
    const grid = document.querySelector("#photo-grid");
    if (!grid) return;

    // Rebuild from scratch so re-sorting reflows the masonry columns. The
    // lightbox holds the same profile.photos array reference, so keeping the
    // tiles' data-index aligned with it here keeps the two in sync.
    grid.innerHTML = "";
    if (photoDarkroom) photoDarkroom.reset();

    // `shown` counts only the tiles that pass the active tag filter, so the
    // entrance stagger runs 0,1,2… over what's visible rather than over gaps.
    let shown = 0;
    profile.photos.forEach((photo, i) => {
        const tags = photo.tags || [];
        if (photoFilter && !tags.includes(photoFilter)) return;

        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "photo-tile";
        tile.dataset.index = i;
        tile.setAttribute("aria-label", photoTileLabel(photo, tags));
        if (photo.gradient) tile.style.setProperty("--photo-gradient", photo.gradient);
        if (photo.tilt) tile.style.setProperty("--tilt", photo.tilt);
        if (photo.aspect) tile.style.setProperty("--aspect", photo.aspect);
        const accentRgb = hexToRgb(photo.accent);
        if (accentRgb) tile.style.setProperty("--tag-rgb", accentRgb);

        if (photo.image) tile.classList.add("has-image");

        // On a user-triggered re-sort or filter change, fade each tile into its
        // new slot with a small stagger; honoured only when motion is allowed.
        if (animate && !PERF.reduced) {
            tile.classList.add("is-sorting");
            tile.style.animationDelay = Math.min(shown, 12) * 22 + "ms";
        }

        const tagsHtml = tags.length
            ? `<span class="photo-tags" aria-hidden="true">${
                  tags.map((t) => `<span class="photo-tag">${escapeHtml(t)}</span>`).join("")
              }</span>`
            : "";
        const hasText = photo.title || photo.detail;
        // Escaped for the same reason the tags above are: a photo's title and
        // caption are read out of its own EXIF by build_photos.py, so they are
        // whatever text the file happened to carry, not markup this page wrote.
        const caption = (hasText || tagsHtml)
            ? `<span class="photo-caption">${
                  hasText ? `<strong>${escapeHtml(photo.title || "")}</strong><span>${escapeHtml(photo.detail || "")}</span>` : ""
              }${tagsHtml}</span>`
            : "";
        tile.innerHTML =
            `<span class="photo-visual" aria-hidden="true">${photoTileImage(photo)}</span>${caption}`;
        grid.appendChild(tile);
        const img = tile.querySelector(".photo-img");
        if (img) fadeInWhenLoaded(img);
        if (photoDarkroom) photoDarkroom.watch(tile);
        shown++;
    });
}

/* ═══════════════════════════════════════════════════════════════════
   Photo geography - a slowly turning wireframe globe marking where every
   geotagged frame was made. Coordinates come from each photo's own GPS
   EXIF (meta.location.url). Orthographic projection, coarse continent
   outlines for orientation, a graticule, and a glowing pin per photo;
   hover reads the place, click opens the frame. Auto-rotation and the
   render loop pause off-screen and honour reduced motion; drag to spin.
   ═══════════════════════════════════════════════════════════════════ */
// Real coastlines (Natural Earth 110m, public domain), simplified with
// Ramer-Douglas-Peucker to a compact set of [lon,lat,…] outlines.
const GLOBE_LAND = [
    [107.0,77.0,114.1,75.8,109.4,74.2,127.0,73.6,131.3,70.8,132.3,71.8,139.9,71.5,139.1,72.4,140.5,72.8,159.0,70.9,160.9,69.4,169.6,68.7,170.5,70.1,175.7,69.9,180,69.0,180,65.0,177.4,64.6,179.2,62.3,170.3,59.9,163.5,59.9,162.0,58.2,163.1,56.2,156.8,51.0,155.9,56.8,164.5,62.6,160.1,60.5,159.3,61.8,156.7,61.4,154.2,59.8,155.0,59.1,142.2,59.0,135.1,54.7,139.9,54.2,141.4,52.2,140.1,48.4,136.9,45.1,127.5,39.8,129.5,36.8,129.1,35.1,126.5,34.4,126.9,36.9,124.7,38.1,125.3,39.6,121.1,38.9,121.6,40.9,118.0,39.2,118.9,37.4,122.4,37.5,119.2,34.9,121.9,31.7,121.7,28.2,115.9,22.8,110.4,20.3,108.1,21.6,105.9,19.8,108.9,15.3,109.2,11.7,105.2,8.6,100.1,13.4,99.2,9.2,103.4,4.9,104.2,1.3,101.4,2.8,98.3,7.8,98.8,11.4,97.2,16.9,94.2,16.0,93.7,19.7,91.4,22.8,87.0,21.5,80.3,15.9,79.9,10.4,77.5,8.0,73.5,16.0,72.6,21.4,70.5,20.9,66.4,25.4,57.4,25.7,57.0,27.0,53.5,26.8,50.1,30.1,48.0,30.0,51.8,24.0,54.0,24.1,56.4,26.4,56.8,24.2,59.8,22.3,55.3,17.2,43.5,12.6,42.3,17.5,34.6,28.1,35.0,29.4,33.9,27.6,32.4,29.9,37.5,18.6,43.1,12.7,42.7,11.7,44.6,10.4,51.1,12.0,51.0,10.6,48.6,5.3,39.2,-4.7,40.8,-14.7,34.8,-19.8,35.5,-24.1,32.6,-25.7,32.2,-28.8,25.8,-33.9,18.4,-34.1,11.8,-18.1,13.7,-10.7,11.9,-5.0,8.8,-1.1,9.8,3.1,8.5,4.8,5.9,4.3,4.3,6.3,-9.0,4.8,-16.7,12.4,-17.0,21.9,-5.9,35.8,-2.2,35.2,9.5,37.4,11.1,36.9,10.3,33.8,19.1,30.3,21.5,32.8,33.8,31.0,36.2,36.7,29.7,36.1,27.6,36.7,26.2,39.5,33.5,42.0,38.3,40.9,41.7,42.0,36.7,45.2,39.1,47.3,35.0,46.3,36.3,45.1,33.9,44.4,32.5,45.3,33.6,45.9,30.7,46.6,27.7,42.6,28.8,41.1,22.6,40.3,24.0,37.7,22.5,36.4,19.4,41.9,13.1,45.7,12.6,44.1,18.5,40.2,16.9,40.4,16.1,38.0,15.4,40.0,8.9,44.4,3.1,43.1,-2.1,36.7,-8.9,36.9,-9.4,43.0,-1.4,44.0,-1.2,46.0,-4.6,48.7,-1.6,48.6,-1.9,49.8,8.1,53.5,8.5,57.1,10.6,57.7,9.7,55.5,10.9,54.0,19.7,54.4,21.3,55.2,21.6,57.4,24.1,57.0,23.3,59.2,29.1,60.0,21.3,60.7,21.5,63.2,25.4,65.1,22.2,65.7,17.8,62.7,17.1,61.3,18.8,60.1,15.9,56.1,12.9,55.4,10.4,59.5,5.7,58.6,5.0,62.0,16.4,68.6,24.5,71.0,28.2,71.2,41.1,67.5,38.4,66.0,33.2,66.6,37.0,63.8,37.2,65.1,39.6,64.5,42.1,66.5,43.9,66.1,43.5,68.6,46.3,68.3,46.3,66.7,53.7,68.9,59.9,68.3,60.6,69.9,68.5,68.1,66.7,71.0,69.2,72.8,72.6,72.8,71.8,71.4,73.7,68.4,71.3,66.3,72.4,66.2,75.1,67.8,73.1,71.4,74.7,72.8,75.3,71.3,81.5,71.8,80.5,73.6,86.8,73.9,86.0,74.5,87.2,75.1,104.4,77.7,107.0,77.0],
    [-90.5,69.5,-87.4,67.2,-85.5,69.9,-82.6,69.7,-81.3,67.6,-85.8,66.6,-93.2,62.0,-94.7,58.9,-92.3,57.1,-82.3,55.1,-79.9,51.2,-78.6,52.6,-79.8,54.7,-76.5,56.5,-78.5,58.8,-77.3,59.9,-78.1,62.3,-73.8,62.4,-69.6,61.1,-69.3,59.0,-67.6,58.2,-64.6,60.3,-61.8,56.3,-57.3,54.6,-55.7,52.1,-60.0,50.2,-66.4,50.2,-71.1,46.8,-65.1,49.2,-64.5,46.2,-60.5,47.0,-59.8,45.9,-65.4,43.5,-66.2,44.5,-64.4,45.3,-70.1,43.7,-70.0,41.6,-74.0,40.8,-75.9,37.2,-76.3,39.2,-75.7,35.6,-81.3,31.4,-80.4,25.2,-84.1,30.1,-93.2,29.8,-96.6,28.3,-97.9,22.4,-96.3,19.3,-94.4,18.1,-91.4,18.9,-89.6,21.3,-86.8,21.3,-88.9,15.9,-83.1,15.0,-83.9,11.4,-82.2,9.0,-76.8,8.6,-71.8,12.4,-71.7,9.1,-69.9,12.2,-68.2,10.6,-61.9,10.7,-62.4,9.9,-58.5,6.8,-51.3,4.2,-50.4,-0.1,-44.6,-2.7,-40.0,-2.9,-35.6,-5.1,-34.7,-7.3,-39.0,-13.8,-40.9,-21.9,-47.6,-24.9,-48.9,-28.7,-53.8,-34.4,-58.4,-33.9,-56.8,-36.9,-57.7,-38.2,-62.3,-38.8,-62.1,-40.7,-65.1,-41.1,-63.5,-42.6,-67.6,-46.3,-66.0,-48.1,-69.1,-50.7,-68.2,-52.3,-71.4,-53.9,-74.9,-52.3,-75.6,-48.7,-74.1,-46.9,-75.6,-46.6,-72.7,-42.4,-74.3,-43.2,-71.4,-32.4,-70.2,-19.8,-70.4,-18.3,-76.0,-14.6,-81.2,-6.1,-79.8,-2.7,-80.9,-1.1,-77.1,3.8,-78.2,8.3,-79.6,8.9,-80.9,7.2,-85.7,9.9,-87.5,13.3,-103.5,18.3,-105.5,19.9,-106.0,22.8,-114.8,31.8,-109.4,23.2,-112.2,24.7,-115.1,27.7,-114.2,28.6,-117.3,33.0,-120.6,34.6,-124.4,40.3,-124.7,48.2,-122.6,47.1,-122.8,49.0,-127.4,50.8,-134.1,58.1,-147.1,60.9,-151.7,59.2,-150.6,61.3,-158.4,56.0,-164.8,54.4,-157.0,58.9,-162.0,58.7,-166.1,61.5,-160.8,64.8,-165.0,64.4,-168.1,65.7,-161.7,66.1,-166.8,68.4,-156.6,71.4,-136.5,68.9,-124.4,70.2,-108.9,67.4,-106.2,68.8,-101.5,67.6,-97.7,68.6,-96.1,67.3,-94.2,69.1,-96.5,70.1,-95.2,71.9,-90.5,69.5],
    [-58.6,-64.2,-62.0,-64.8,-62.1,-66.2,-65.7,-68.0,-61.8,-70.7,-60.8,-73.7,-70.6,-76.6,-77.2,-76.7,-73.7,-77.9,-78.0,-79.2,-58.2,-83.2,-28.5,-80.3,-35.6,-79.5,-35.8,-78.3,-17.5,-75.1,-15.4,-73.1,-6.9,-70.9,27.1,-70.5,33.9,-68.5,38.6,-69.8,54.5,-65.8,61.4,-68.0,68.9,-67.9,69.6,-69.7,67.8,-70.3,69.1,-70.7,67.9,-71.9,69.9,-72.3,73.9,-69.9,88.0,-66.2,95.8,-67.4,102.8,-65.6,107.2,-67.0,113.6,-65.9,119.8,-67.3,135.1,-65.3,137.5,-67.0,145.5,-66.9,171.2,-71.7,163.6,-76.2,164.7,-78.2,167.0,-78.8,161.8,-79.2,159.8,-80.9,169.4,-83.8,180,-84.7,180,-90,-180,-90,-179.1,-84.1,-143.1,-85.0,-153.6,-83.7,-152.9,-82.0,-156.8,-81.1,-146.4,-80.3,-155.3,-79.1,-158.4,-76.9,-151.3,-77.4,-146.1,-76.5,-146.2,-75.4,-135.2,-74.3,-113.9,-73.7,-107.6,-75.2,-100.1,-74.9,-103.7,-72.6,-74.9,-73.9,-67.4,-72.5,-68.5,-69.7,-67.3,-66.9,-57.2,-63.5,-58.6,-64.2],
    [-27.1,83.5,-20.8,82.7,-31.9,82.2,-12.2,81.3,-20.0,80.2,-17.7,80.1,-19.7,78.8,-18.5,77.0,-21.7,76.6,-19.8,76.1,-20.7,75.2,-19.4,74.3,-23.6,73.3,-22.3,72.2,-24.8,72.3,-21.8,70.7,-25.5,71.4,-26.4,70.2,-22.3,70.1,-39.8,65.5,-42.8,62.7,-43.4,60.1,-48.3,60.9,-51.6,63.6,-54.0,67.2,-50.9,69.9,-54.7,69.6,-54.4,70.8,-51.4,70.6,-55.8,71.7,-54.7,72.6,-58.6,75.5,-68.5,76.1,-71.4,77.0,-66.8,77.4,-73.3,78.0,-65.7,79.4,-68.0,80.1,-62.7,81.8,-44.5,81.7,-46.8,82.6,-27.1,83.5],
    [143.6,-13.8,145.4,-15.0,146.4,-19.0,152.9,-25.3,153.1,-30.9,150.0,-37.4,146.3,-39.0,140.6,-38.0,138.2,-34.4,136.8,-35.3,137.8,-32.9,136.0,-34.9,131.3,-31.5,118.0,-35.1,115.0,-34.2,115.7,-31.6,113.3,-26.1,114.2,-26.3,114.1,-21.8,120.9,-19.7,125.7,-14.2,129.6,-15.0,132.4,-11.1,136.5,-11.9,135.5,-15.0,140.2,-17.7,142.5,-10.7,143.6,-13.8],
    [-86.6,73.2,-82.3,73.8,-80.7,72.1,-72.2,71.6,-67.0,69.2,-68.8,68.7,-61.9,66.9,-63.9,65.0,-68.0,66.3,-64.7,63.4,-68.8,63.7,-66.2,61.9,-74.8,64.7,-77.7,64.2,-77.9,65.3,-74.0,65.5,-72.9,67.7,-79.0,70.2,-89.9,71.2,-89.4,73.1,-85.8,73.8,-86.6,73.2],
    [134.1,-1.2,135.5,-3.4,138.3,-1.7,144.6,-3.9,150.7,-10.6,144.7,-7.6,142.6,-9.3,137.6,-8.4,138.7,-7.3,137.9,-5.4,133.0,-4.1,132.0,-2.8,133.7,-2.2,130.5,-0.9,134.1,-1.2],
    [-3.0,58.6,-4.1,57.6,-2.0,57.7,-3.1,56.0,1.7,52.7,1.4,51.3,-5.2,50.0,-3.4,51.4,-5.3,52.0,-4.6,53.5,-2.9,54.0,-6.1,56.8,-5.0,58.6,-3.0,58.6],
    [-68.5,83.1,-61.9,82.4,-76.9,79.3,-75.4,78.5,-80.6,76.2,-89.5,76.5,-88.3,77.9,-85.0,77.5,-88.0,78.4,-85.1,79.3,-86.9,80.3,-81.8,80.5,-91.6,81.9,-68.5,83.1],
    [125.2,1.4,120.2,0.2,120.9,-1.4,123.3,-0.6,121.5,-1.9,123.2,-5.3,121.7,-4.9,121.0,-2.6,120.4,-5.5,119.4,-5.4,120.0,0.6,125.2,1.4],
    [117.9,1.8,119.0,0.9,117.8,0.8,116.1,-4.0,110.2,-2.9,109.1,-0.5,109.7,2.0,113.0,3.1,116.7,6.9,119.2,5.4,117.3,3.2,117.9,1.8],
    [141.0,37.1,140.3,35.1,135.8,33.5,135.1,34.6,131.0,33.9,132.0,33.1,130.2,31.4,129.4,33.3,132.6,35.4,135.7,35.5,141.4,41.4,141.0,37.1],
    [-114.2,73.1,-108.2,71.7,-108.4,73.1,-106.5,73.1,-101.1,69.6,-113.3,68.5,-117.3,70.0,-112.4,70.4,-119.4,71.6,-114.2,73.1],
    [-14.5,66.5,-13.6,65.1,-18.7,63.5,-22.8,64.0,-21.8,64.4,-24.0,64.9,-22.2,65.4,-24.3,65.6,-14.5,66.5],
    [121.3,18.5,122.5,17.1,121.7,14.3,124.0,13.8,124.1,12.5,120.6,13.9,119.9,16.4,121.3,18.5],
    [-56.1,50.7,-56.8,49.8,-53.1,48.7,-53.1,46.7,-54.2,47.8,-59.3,47.6,-55.4,51.6,-56.1,50.7],
    [143.6,50.7,144.7,49.0,143.2,49.3,143.5,46.1,142.1,46.0,141.6,51.9,142.7,54.4,143.6,50.7],
    [-100.4,73.8,-97.4,73.8,-98.1,73.0,-96.7,71.7,-102.5,72.5,-100.4,72.7,-101.5,73.4,-100.4,73.8],
    [-67.8,-53.9,-65.0,-54.7,-69.2,-55.5,-74.7,-52.8,-71.1,-54.1,-68.6,-52.6,-67.8,-53.9],
    [174.6,-36.2,178.5,-37.7,175.2,-41.7,173.8,-39.5,174.7,-37.4,172.6,-34.5,174.6,-36.2],
    [50.1,-13.6,47.1,-24.9,44.0,-25.0,44.4,-16.2,47.7,-14.6,49.2,-12.0,50.1,-13.6],
    [105.8,-5.9,102.6,-4.2,95.3,5.5,97.5,5.2,103.8,0.1,106.1,-3.1,105.8,-5.9],
    [-79.7,22.8,-74.2,20.3,-77.8,19.9,-78.7,21.6,-81.8,22.6,-85.0,21.9,-79.7,22.8],
    [-175.0,66.6,-169.9,66.0,-173.0,64.3,-178.7,66.1,-180,65.0,-180,69.0,-175.0,66.6],
    [57.5,70.7,51.5,72.0,55.6,75.1,68.9,76.5,58.5,74.3,55.4,72.4,57.5,70.7],
    [-68.5,-71.0,-68.8,-72.2,-75.0,-72.1,-72.1,-71.2,-71.2,-69.0,-68.5,-71.0],
    [173.0,-40.9,174.2,-41.3,173.1,-43.9,169.3,-46.6,166.7,-46.2,173.0,-40.9],
    [-120.5,71.4,-125.9,71.9,-123.9,73.7,-124.9,74.3,-115.5,73.5,-120.5,71.4],
    [-108.2,76.2,-105.7,75.5,-112.2,74.4,-117.7,75.2,-115.4,76.5,-108.2,76.2],
    [-87.0,79.7,-85.8,79.3,-92.9,78.3,-96.7,80.2,-92.4,81.3,-87.0,79.7],
    [-45.2,-78.0,-43.3,-80.0,-54.2,-80.6,-48.7,-78.0,-45.2,-78.0],
    [108.6,-6.8,115.7,-8.4,105.4,-6.9,106.1,-5.9,108.6,-6.8],
    [-72.6,19.9,-68.3,18.6,-74.5,18.3,-72.3,18.7,-72.6,19.9],
    [-94.7,77.1,-79.8,74.9,-89.8,74.5,-97.1,76.8,-94.7,77.1],
    [18.3,79.7,21.5,79.0,15.9,76.8,10.4,79.7,18.3,79.7],
    [99.9,78.9,91.2,80.3,95.9,81.3,100.2,79.8,99.9,78.9],
    [-59.6,-80.0,-60.2,-81.0,-66.3,-80.3,-59.6,-80.0],
    [-99.0,-71.9,-96.2,-72.5,-102.3,-71.9,-99.0,-71.9],
    [-85.2,65.7,-80.1,63.7,-87.2,63.5,-85.2,65.7],
    [105.1,78.3,99.4,77.9,102.1,79.3,105.1,78.3],
    [25.4,80.4,27.4,80.1,17.4,80.3,25.4,80.4],
];


function initPhotoGlobe() {
    const section = document.querySelector("#photo-geo");
    const canvas = document.querySelector("#photo-globe");
    const tip = document.querySelector("#globe-tip");
    const countEl = document.querySelector("#globe-count");
    if (!section || !canvas) return;

    // Pull lat/lon out of each geotagged frame's GPS EXIF.
    const pins = [];
    (profile.photos || []).forEach((p, i) => {
        const loc = p.meta && p.meta.location;
        const m = loc && loc.url && /mlat=(-?[\d.]+)&mlon=(-?[\d.]+)/.exec(loc.url);
        if (!m) return;
        pins.push({
            lat: +m[1], lon: +m[2], index: i,
            title: (p.title && p.title.trim()) || (p.tags && p.tags[0]) || "Untitled frame",
            place: (loc.text || "").replace(/\s+/g, " ").trim(),
            accent: p.accent || "#7fe3ff",
            sx: 0, sy: 0, vis: false
        });
    });
    if (!pins.length) { section.hidden = true; return; }
    section.hidden = false;
    countEl.textContent = pins.length + (pins.length === 1 ? " geotagged frame" : " geotagged frames");

    const DEG = Math.PI / 180;
    const ctx = canvas.getContext("2d");
    const dpr = PERF.dpr;

    // Orient at the centroid of the pins (they cluster, so a plain mean is fine).
    let lon0 = 0, lat0 = 0;
    pins.forEach((p) => { lon0 += p.lon; lat0 += p.lat; });
    lon0 /= pins.length; lat0 /= pins.length;
    lat0 = Math.max(-55, Math.min(55, lat0));
    const homeLon = lon0, homeLat = lat0;

    let size = 0, cx = 0, cy = 0, Rg = 0;
    function resize() {
        const cssW = Math.max(200, Math.min(canvas.clientWidth || 420, 460));
        size = cssW;
        canvas.width = Math.round(size * dpr);
        canvas.height = Math.round(size * dpr);
        canvas.style.height = size + "px";
        cx = size / 2; cy = size / 2; Rg = size * 0.42;
    }

    // Orthographic projection about (lon0, lat0). Returns screen x/y and whether
    // the point sits on the near hemisphere (cosc >= 0).
    function project(lon, lat, out) {
        const λ = lon * DEG, φ = lat * DEG, dλ = λ - lon0 * DEG;
        const s0 = Math.sin(lat0 * DEG), c0 = Math.cos(lat0 * DEG);
        const cosc = s0 * Math.sin(φ) + c0 * Math.cos(φ) * Math.cos(dλ);
        out.x = cx + Rg * Math.cos(φ) * Math.sin(dλ);
        out.y = cy - Rg * (c0 * Math.sin(φ) - s0 * Math.cos(φ) * Math.cos(dλ));
        out.vis = cosc >= 0;
        out.cosc = cosc;
        return out;
    }

    // Draw a lon/lat polyline, breaking the stroke at the limb so the far side
    // is hidden. `flat` is [lon,lat,…]; `close` re-appends the first vertex.
    const pp = { x: 0, y: 0, vis: false, cosc: 0 };
    function strokePath(flat, close) {
        let started = false;
        const n = flat.length;
        for (let k = 0; k <= n; k += 2) {
            const idx = k % n;
            project(flat[idx], flat[idx + 1], pp);
            if (k === n && !close) break;
            if (pp.vis) {
                if (started) ctx.lineTo(pp.x, pp.y);
                else { ctx.moveTo(pp.x, pp.y); started = true; }
            } else { started = false; }
        }
    }

    function draw(now) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, size, size);

        // Ocean disc + atmosphere limb.
        const oc = ctx.createRadialGradient(cx - Rg * 0.3, cy - Rg * 0.35, Rg * 0.1, cx, cy, Rg);
        oc.addColorStop(0, "rgba(24,42,86,0.95)");
        oc.addColorStop(0.7, "rgba(9,16,42,0.95)");
        oc.addColorStop(1, "rgba(4,7,22,0.98)");
        ctx.fillStyle = oc;
        ctx.beginPath(); ctx.arc(cx, cy, Rg, 0, Math.PI * 2); ctx.fill();

        const halo = ctx.createRadialGradient(cx, cy, Rg * 0.92, cx, cy, Rg * 1.14);
        halo.addColorStop(0, "rgba(120,200,255,0)");
        halo.addColorStop(0.55, "rgba(110,190,255,0.22)");
        halo.addColorStop(1, "rgba(110,190,255,0)");
        ctx.fillStyle = halo;
        ctx.beginPath(); ctx.arc(cx, cy, Rg * 1.14, 0, Math.PI * 2); ctx.fill();

        // Graticule.
        ctx.save();
        ctx.beginPath(); ctx.arc(cx, cy, Rg, 0, Math.PI * 2); ctx.clip();
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(130,180,255,0.16)";
        ctx.beginPath();
        for (let lon = -180; lon < 180; lon += 30) {
            let started = false;
            for (let lat = -90; lat <= 90; lat += 3) {
                project(lon, lat, pp);
                if (pp.vis) { started ? ctx.lineTo(pp.x, pp.y) : (ctx.moveTo(pp.x, pp.y), started = true); }
                else started = false;
            }
        }
        for (let lat = -60; lat <= 60; lat += 30) {
            let started = false;
            for (let lon = -180; lon <= 180; lon += 3) {
                project(lon, lat, pp);
                if (pp.vis) { started ? ctx.lineTo(pp.x, pp.y) : (ctx.moveTo(pp.x, pp.y), started = true); }
                else started = false;
            }
        }
        ctx.stroke();

        // Continents.
        ctx.strokeStyle = "rgba(150,215,255,0.6)";
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (let c = 0; c < GLOBE_LAND.length; c++) strokePath(GLOBE_LAND[c], true);
        ctx.stroke();
        ctx.restore();

        // Pins.
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.004);
        for (let i = 0; i < pins.length; i++) {
            const p = pins[i];
            project(p.lon, p.lat, pp);
            p.sx = pp.x; p.sy = pp.y; p.vis = pp.vis;
            if (!pp.vis) continue;
            const fade = Math.min(1, pp.cosc * 3);
            const hot = (i === hovered);
            const r = (hot ? 5.5 : 3.5) + (hot ? 1.2 : 0.6) * pulse;
            const g = ctx.createRadialGradient(pp.x, pp.y, 0, pp.x, pp.y, r * 3.4);
            g.addColorStop(0, "rgba(255,255,255," + (0.9 * fade) + ")");
            g.addColorStop(0.4, "rgba(150,225,255," + (0.55 * fade) + ")");
            g.addColorStop(1, "rgba(150,225,255,0)");
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.arc(pp.x, pp.y, r * 3.4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "rgba(255,255,255," + fade + ")";
            ctx.beginPath(); ctx.arc(pp.x, pp.y, hot ? 2.6 : 1.8, 0, Math.PI * 2); ctx.fill();
            if (hot) {
                ctx.strokeStyle = "rgba(190,230,255,0.9)";
                ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.arc(pp.x, pp.y, r + 3, 0, Math.PI * 2); ctx.stroke();
            }
        }
    }

    // ─── State + loop ───
    let hovered = -1, raf = 0, vis = true, dragging = false;
    let dragLastX = 0, dragLastY = 0, dragMoved = 0, resumeAt = 0;
    function now() { return performance.now ? performance.now() : Date.now(); }
    let lastT = now(), t0Globe = lastT;

    function frame(t) {
        raf = 0;
        const dt = Math.min(0.05, (t - lastT) / 1000); lastT = t;
        // Idle: gently survey the cluster rather than spinning fully away from
        // it (every pin sits in one region), easing back after any drag.
        if (!dragging && !PERF.reduced && t > resumeAt) {
            const targetLon = homeLon + 42 * Math.sin((t - t0Globe) * 0.00016);
            lon0 += (targetLon - lon0) * Math.min(1, dt * 2.2);
            lat0 += (homeLat - lat0) * Math.min(1, dt * 2.2);
        }
        draw(t);
        if (shouldRun()) raf = requestAnimationFrame(frame);
    }
    function shouldRun() {
        return vis && !document.hidden && document.body.dataset.activeTab === "lens"
            && (!PERF.reduced || dragging);
    }
    function kick() { if (!raf && shouldRun()) { lastT = now(); raf = requestAnimationFrame(frame); } }
    function drawOnce() { draw(now()); }

    // ─── Interaction ───
    function localXY(e) {
        const r = canvas.getBoundingClientRect();
        return [e.clientX - r.left, e.clientY - r.top];
    }
    function pickPin(mx, my) {
        let best = -1, bd = 15 * 15;
        for (let i = 0; i < pins.length; i++) {
            if (!pins[i].vis) continue;
            const dx = pins[i].sx - mx, dy = pins[i].sy - my, d = dx * dx + dy * dy;
            if (d < bd) { bd = d; best = i; }
        }
        return best;
    }
    function showTip(i, mx, my) {
        const p = pins[i];
        tip.hidden = false;
        tip.innerHTML = "<strong>" + escapeHtml(p.title) + "</strong>" +
            (p.place ? "<span>" + escapeHtml(p.place) + "</span>" : "");
        tip.style.left = mx + "px";
        tip.style.top = (my - 14) + "px";
    }
    canvas.addEventListener("pointermove", (e) => {
        const [mx, my] = localXY(e);
        if (dragging) {
            const dx = e.clientX - dragLastX, dy = e.clientY - dragLastY;
            dragMoved += Math.abs(dx) + Math.abs(dy);
            lon0 -= dx * 0.35;
            lat0 = Math.max(-80, Math.min(80, lat0 + dy * 0.35));
            dragLastX = e.clientX; dragLastY = e.clientY;
            if (PERF.reduced) drawOnce();
            return;
        }
        const i = pickPin(mx, my);
        if (i !== hovered) {
            hovered = i;
            canvas.style.cursor = i >= 0 ? "pointer" : "grab";
            if (i >= 0) showTip(i, mx, my); else { tip.hidden = true; }
            if (PERF.reduced) drawOnce();
        } else if (i >= 0) { showTip(i, mx, my); }
    });
    canvas.addEventListener("pointerleave", () => { hovered = -1; tip.hidden = true; if (PERF.reduced) drawOnce(); });
    canvas.addEventListener("pointerdown", (e) => {
        dragging = true; dragMoved = 0; dragLastX = e.clientX; dragLastY = e.clientY;
        canvas.style.cursor = "grabbing";
        canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointerup", (e) => {
        dragging = false;
        canvas.style.cursor = "grab";
        resumeAt = now() + 2600;                       // pause auto-spin briefly
        const [mx, my] = localXY(e);
        if (dragMoved < 6) {
            const i = pickPin(mx, my);
            if (i >= 0) window.dispatchEvent(new CustomEvent("portfolio:openphoto", { detail: { index: pins[i].index } }));
        }
        kick();
    });
    // Keyboard: the canvas is focusable so the globe is operable without a mouse.
    canvas.tabIndex = 0;
    canvas.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") { lon0 -= 8; resumeAt = now() + 2600; drawOnce(); }
        else if (e.key === "ArrowRight") { lon0 += 8; resumeAt = now() + 2600; drawOnce(); }
        else return;
        e.preventDefault();
    });

    // ─── Lifecycle ───
    window.addEventListener("resize", () => { resize(); drawOnce(); });
    window.addEventListener("portfolio:tabchange", (e) => {
        if (e.detail && e.detail.tab === "lens") { lon0 = homeLon; lat0 = homeLat; resize(); kick(); drawOnce(); }
    });
    if ("IntersectionObserver" in window) {
        new IntersectionObserver((es) => {
            vis = es[0].isIntersecting;
            if (vis) kick();
        }, { rootMargin: "120px" }).observe(canvas);
    }
    resize();
    drawOnce();
    kick();
}

// How wide a tile renders, mirroring the .photo-grid column counts in style.css:
// 3 columns above 1020px, 2 down to 680px, 1 below. The browser multiplies these
// by the device pixel ratio before picking a srcset tier, so a 2x display asks
// for roughly double and lands on the next tier up.
const PHOTO_TILE_SIZES = "(max-width: 680px) 92vw, (max-width: 1020px) 45vw, 30vw";

// The widest tier a *tile* may offer. The ladder runs past this for the
// lightbox's benefit, but a grid of three dozen tiles must not: on a 5K desktop
// 30vw at 2x resolves above 1600, and letting every tile take the 2400 tier
// would turn a scroll through the gallery into a multi-megabyte download for
// pixels a thumbnail never shows.
const PHOTO_TILE_MAX_W = 1600;

// The <img> for one tile. Tiles load the thumbnail ladder build_photos.py
// generates - never `photo.image`, which is the full-size frame (up to 6000px,
// ~1.5MB) that only the lightbox should ever fetch. srcset/sizes pick one tier
// per device and `loading="lazy"` keeps off-screen tiles from loading at all.
//
// alt is empty by design: .photo-visual is aria-hidden and the tile <button>
// already carries the descriptive label (see photoTileLabel), so a filled alt
// here would just make screen readers say everything twice.
function photoTileImage(photo) {
    if (!photo.image) return "";
    // No thumbs means build_photos.py couldn't write them for this photo; fall
    // back to the full image so the gallery still renders rather than going blank.
    const all = photo.thumbs || [];
    // Keep the tile ladder; if a photo is small enough that every tier is above
    // the cap, keep the narrowest rather than ending up with nothing to offer.
    const thumbs = all.filter((t) => t.w <= PHOTO_TILE_MAX_W);
    if (!thumbs.length && all.length) thumbs.push(all[0]);
    if (!thumbs.length) {
        return `<img class="photo-img" src="${escapeHtml(photo.image)}" alt=""` +
               ` loading="lazy" decoding="async">`;
    }
    const srcset = thumbs.map((t) => `${escapeHtml(t.href)} ${t.w}w`).join(", ");
    // src is only for browsers that ignore srcset; prefer the middle tier there.
    const fallback = thumbs[Math.min(1, thumbs.length - 1)];
    return `<img class="photo-img" src="${escapeHtml(fallback.href)}"` +
           ` srcset="${srcset}" sizes="${PHOTO_TILE_SIZES}" alt=""` +
           ` loading="lazy" decoding="async">`;
}

// How wide the *viewer* renders a frame. The lightbox lays the image out beside
// a fixed-width info panel inside a 1400px cap (see .lightbox-content), and
// stacks them below 900px where the image runs nearly full-bleed.
const PHOTO_VIEW_SIZES = "(max-width: 900px) 94vw, min(1040px, 68vw)";

// The intrinsic width of the original frame, needed so it can be offered as the
// top srcset candidate. build_photos.py writes it two ways; prefer the download
// ladder's own number and fall back to parsing `meta.dimensions` ("3840 × 2160").
function photoFullWidth(photo) {
    const dls = photo.downloads || [];
    for (let i = dls.length - 1; i >= 0; i--) if (dls[i].w) return dls[i].w;
    const dims = (photo.meta && photo.meta.dimensions) || "";
    const m = dims.match(/(\d+)/);
    return m ? +m[1] : 0;
}

// The <img> the lightbox shows. Historically this was `photo.image` - the
// untouched original, up to 6000px and several megabytes - which meant opening
// a handful of frames on a phone cost tens of megabytes for pixels the screen
// cannot resolve. It now offers the whole WebP ladder plus the original as the
// widest candidate, so `sizes` lets each device pick honestly: a phone takes an
// 800px WebP, a retina desktop takes the 2400px one, and only a display genuinely
// wider than the top tier ever reaches for the original.
function lightboxImageSources(photo) {
    const thumbs = photo.thumbs || [];
    if (!thumbs.length) return null;
    const candidates = thumbs.map((t) => `${t.href} ${t.w}w`);
    const fullW = photoFullWidth(photo);
    // Only worth listing if it actually beats the widest thumb, otherwise the
    // browser could pick a 3MB JPEG over an identically-sized WebP.
    if (fullW > thumbs[thumbs.length - 1].w) candidates.push(`${photo.image} ${fullW}w`);
    // src is for browsers that ignore srcset; the middle of the ladder is the
    // safest guess when we cannot know the viewport.
    return {
        src: thumbs[Math.min(2, thumbs.length - 1)].href,
        srcset: candidates.join(", ")
    };
}

// Lazy loading means tiles arrive as you scroll; fade each one in so it doesn't
// pop. Cached images are already complete on arrival and are marked immediately
// so they never flash. On error we still mark it - better a visibly broken tile
// than one that stays invisible forever.
function fadeInWhenLoaded(img) {
    if (img.complete) {
        img.classList.add("is-loaded");
        return;
    }
    const done = () => img.classList.add("is-loaded");
    img.addEventListener("load", done, { once: true });
    img.addEventListener("error", done, { once: true });
}

/* ── The darkroom: photographs resolve into focus as they are scrolled to ──
   A gallery of thirty-six frames that all simply appear is a contact sheet.
   Here each one arrives the way a print does in a tray - dim, flat and soft,
   then finding its contrast and its edge over about a second.

   Two conditions have to be met before that starts, and the order matters:
   the frame has to be ON SCREEN, and its image has to have DECODED. Firing
   on load alone would develop the whole gallery while the visitor is still
   reading the page above it, and they would scroll down to find it already
   over. Firing on visibility alone would blur an empty box and then snap the
   picture in at the end. Whichever lands second starts the develop. ── */
const photoDarkroom = (() => {
    if (typeof IntersectionObserver !== "function") return null;
    let seen = 0;
    const develop = (tile) => {
        if (!tile.classList.contains("is-developing")) return;
        // The stagger is deliberately capped and counted over frames actually
        // developed, so a fast scroll into the middle of the gallery doesn't
        // queue up a second of dead time before anything moves.
        tile.style.setProperty("--develop-delay", Math.min(seen, 5) * 70 + "ms");
        seen++;
        tile.classList.remove("is-developing");
    };
    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const tile = e.target;
            io.unobserve(tile);
            const img = tile.querySelector(".photo-img");
            if (!img || img.complete) { develop(tile); return; }
            img.addEventListener("load", () => develop(tile), { once: true });
            img.addEventListener("error", () => develop(tile), { once: true });
        });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    return {
        watch(tile) {
            if (PERF.reduced) return;      // no develop; the frame is simply there
            tile.classList.add("is-developing");
            io.observe(tile);
        },
        // Re-sorting and filtering rebuild every tile, so the run of stagger
        // delays has to start over with them.
        reset() { seen = 0; }
    };
})();

// A useful button label for screen readers: prefer the title, fall back to the
// tags (the only descriptive text an untitled photo carries), else a plain label.
function photoTileLabel(photo, tags) {
    if (photo.title) return `Open photo: ${photo.title}`;
    if (tags.length) return `Open photo tagged ${tags.join(", ")}`;
    return "Open photo";
}

/* ═══════════════════════════════════════════════════════════════════
   Gallery sorting - reorders profile.photos in place (so the lightbox,
   which shares that array, stays consistent) then re-renders the grid.
   ═══════════════════════════════════════════════════════════════════ */
let photoOrigOrder = null;   // photos in the order photos.js delivered them
let photoFilter = null;      // active tag to filter the gallery by, or null for "All"

function sortPhotos(mode, animate) {
    const photos = profile.photos;
    if (!photoOrigOrder) photoOrigOrder = photos.slice();
    const origIndex = new Map(photoOrigOrder.map((p, i) => [p, i]));

    // Gallery date (from photo_dates.json) as a number, or null if absent.
    const takenAt = (p) => {
        const t = p.sortTs ? Date.parse(p.sortTs) : NaN;
        return Number.isNaN(t) ? null : t;
    };
    // Aspect ratio (w/h): < 1 portrait, ~1 square, > 1 landscape.
    const aspectRatio = (p) => {
        const m = /^\s*([\d.]+)\s*\/\s*([\d.]+)\s*$/.exec(p.aspect || "");
        const w = m ? parseFloat(m[1]) : 1;
        const h = m ? parseFloat(m[2]) : 1;
        return h ? w / h : 1;
    };

    let ordered;
    if (mode === "shuffle") {
        ordered = photos.slice();
        for (let i = ordered.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [ordered[i], ordered[j]] = [ordered[j], ordered[i]];
        }
    } else {
        ordered = photoOrigOrder.slice().sort((a, b) => {
            if (mode === "orientation") {
                return aspectRatio(a) - aspectRatio(b) || origIndex.get(a) - origIndex.get(b);
            }
            // Date modes: undated photos always sink to the end, in original order.
            const ta = takenAt(a), tb = takenAt(b);
            if (ta === null || tb === null) {
                if (ta === tb) return origIndex.get(a) - origIndex.get(b);
                return ta === null ? 1 : -1;
            }
            if (ta !== tb) return mode === "oldest" ? ta - tb : tb - ta;
            return origIndex.get(a) - origIndex.get(b);
        });
    }

    photos.splice(0, photos.length, ...ordered);
    renderPhotos(animate);
}

function initPhotoSort() {
    const group = document.querySelector(".photo-sort");
    if (!group) return;
    const buttons = [...group.querySelectorAll(".photo-sort-btn")];
    if (!buttons.length) return;

    function select(btn, focus) {
        buttons.forEach((b) => {
            const on = b === btn;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-checked", String(on));
            b.tabIndex = on ? 0 : -1;
        });
        if (focus) btn.focus();
        photoSort = btn.dataset.sort;
        // Re-picking Shuffle reshuffles; other modes are idempotent.
        sortPhotos(photoSort, true);
        writeGalleryState();
    }

    group.addEventListener("click", (e) => {
        const btn = e.target.closest(".photo-sort-btn");
        if (btn) select(btn);
    });

    // Reflect the opening sort (which initGalleryState has already read off the
    // URL) in the button row, and apply it if it is not the default order the
    // grid was rendered in.
    const opening = buttons.find((b) => b.dataset.sort === photoSort);
    if (opening && photoSort !== "newest") {
        buttons.forEach((b) => {
            const on = b === opening;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-checked", String(on));
            b.tabIndex = on ? 0 : -1;
        });
        sortPhotos(photoSort, false);
    }
    galleryStateReady = true;

    // Arrow keys move the selection within the radiogroup (roving tabindex).
    group.addEventListener("keydown", (e) => {
        const i = buttons.indexOf(document.activeElement);
        if (i === -1) return;
        let next = i;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % buttons.length;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + buttons.length) % buttons.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = buttons.length - 1;
        else return;
        e.preventDefault();
        select(buttons[next], true);
    });
}

/* ═══════════════════════════════════════════════════════════════════
   Gallery tag filter - a chip row (built from the tags the photos carry)
   that narrows the grid to one tag. Filtering only hides tiles; it never
   touches profile.photos, so sorting and the lightbox stay intact.
   ═══════════════════════════════════════════════════════════════════ */
function initPhotoFilter() {
    // Scoped to the panel: the Projects tab has a chip row of its own, built
    // from the same chip class, and an unscoped ".photo-filter" would find it.
    const wrap = document.querySelector("#panel-lens .photo-filter");
    const label = document.querySelector("#photo-filter-label");
    if (!wrap) return;

    // Every distinct tag across the gallery, most-photographed subject first.
    const tags = tagsByFrequency(profile.photos);

    // No photo is tagged yet -> leave the whole filter row out of the layout.
    if (!tags.length) return;
    wrap.hidden = false;
    if (label) label.hidden = false;

    const chip = (value, text) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "photo-filter-chip";
        btn.dataset.tag = value;            // "" is the "All" chip
        btn.textContent = text;
        const on = (value || null) === photoFilter;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", String(on));
        return btn;
    };

    wrap.appendChild(chip("", "All"));
    tags.forEach((t) => wrap.appendChild(chip(t, t)));
    foldChipRow(wrap, 8);

    wrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".photo-filter-chip");
        if (btn) setPhotoFilter(btn.dataset.tag || null);
    });
}

// Apply a tag filter (null clears it), reflect it in the chip row, and re-render.
// Safe to call from anywhere - the lightbox tags use it too.
function setPhotoFilter(tag) {
    photoFilter = tag;
    document.querySelectorAll("#panel-lens .photo-filter-chip").forEach((btn) => {
        const on = (btn.dataset.tag || null) === photoFilter;
        btn.classList.toggle("is-active", on);
        btn.setAttribute("aria-pressed", String(on));
    });
    // The lightbox tags can select one that lives in the folded tail.
    revealActiveChip(document.querySelector("#panel-lens .photo-filter"));
    renderPhotos(true);
    writeGalleryState();
}

/* ═══════════════════════════════════════════════════════════════════
   Shareable gallery state.

   Narrowing the gallery to "Astro, oldest first" and sending someone the link
   used to send them the unfiltered gallery, newest first - the view existed
   only in memory. Sort and filter now live in the query string, so the URL in
   the address bar is always the view on screen and can be pasted, bookmarked
   or reloaded.

   Query string rather than the hash, because the hash already names the tab.
   replaceState rather than pushState: changing a filter is refining a view, not
   navigating, and it should not take four Back presses to leave the page.
   ═══════════════════════════════════════════════════════════════════ */
const PHOTO_SORT_MODES = ["newest", "oldest", "orientation", "shuffle"];
let photoSort = "newest";
let galleryStateReady = false;   // suppressed until the opening state is applied

function writeGalleryState() {
    if (!galleryStateReady) return;
    const params = new URLSearchParams(location.search);
    // Defaults stay out of the URL, so an untouched gallery shares a clean link.
    if (photoSort && photoSort !== "newest") params.set("sort", photoSort);
    else params.delete("sort");
    if (photoFilter) params.set("tag", photoFilter);
    else params.delete("tag");

    const qs = params.toString();
    history.replaceState(history.state, "",
        location.pathname + (qs ? "?" + qs : "") + location.hash);
}

// Adopt the view the URL asks for. Runs before the grid, the chip row and the
// sort buttons are built, so each of them is constructed already showing the
// right state rather than being corrected afterwards - a shared link never
// flashes the default gallery first.
//
// An unknown sort, or a tag no photo carries, is ignored rather than applied:
// a stale link degrades to the normal gallery instead of an empty one.
function initGalleryState() {
    const params = new URLSearchParams(location.search);
    const sort = params.get("sort");
    const tag = params.get("tag");
    const known = new Set(profile.photos.flatMap((p) => p.tags || []));

    if (PHOTO_SORT_MODES.includes(sort)) photoSort = sort;
    if (tag && known.has(tag)) photoFilter = tag;
}

/* ── Addressing one photograph ────────────────────────────────────────────
   A frame is named by the stem of its file: images/img-4634.jpg -> img-4634.
   Nothing else on a photo is usable as an identifier - the titles are empty,
   and a grid position would break the moment the sort changed or a frame was
   added - whereas the file name is already unique, already stable across
   re-exports of the same shot, and legible in a pasted link.

   It rides in the query string next to ?sort and ?tag rather than in the hash,
   because the hash is the tab router (#lens) and the gallery's other
   two pieces of shareable state are already query params. writeGalleryState()
   reads and rewrites the live search string, so the three never clobber each
   other whichever one changes. ── */
function photoSlug(p) {
    return ((p && p.image) || "").split("/").pop().replace(/\.[a-z0-9]+$/i, "");
}

// The photo the URL currently names, as an index into profile.photos, or -1.
// An unknown slug resolves to -1 and is simply ignored, so a link to a frame
// that has since been removed lands on the gallery instead of on an error.
function photoIndexFromUrl() {
    const slug = new URLSearchParams(location.search).get("photo");
    if (!slug) return -1;
    return (profile.photos || []).findIndex((p) => p.image && photoSlug(p) === slug);
}

/* ═══════════════════════════════════════════════════════════════════
   Tabs, addressable by URL hash (#galaxy, #lens, #contact).
   Without this every share of the site - and every browser Back press
   after switching tabs - lands the reader back on Home.
   ═══════════════════════════════════════════════════════════════════ */
const TAB_NAMES = SITE.tabs.map((t) => t.slug);

/* What each tab calls itself. The document title and description follow the
   active tab so a bookmark, a browser-history entry and a pasted #lens
   link all say what they actually point at, instead of four identical
   "Your Name | Portfolio" rows.

   Both are derived from SITE.tabs, so renaming a tab there renames it here,
   in the nav, and in the command palette at the same time. Home is titled
   "<name> | Portfolio" rather than "Home | <name>", because the landing tab
   is the site. */
const TAB_META = Object.fromEntries(SITE.tabs.map((t, i) => [t.slug, {
    title: i === 0 ? `${SITE.name} | Portfolio` : `${t.label} | ${SITE.name}`,
    description: t.description
}]));

function applyTabMeta(tab) {
    const meta = TAB_META[tab] || TAB_META.home;
    document.title = meta.title;
    for (const sel of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
        const el = document.querySelector(sel);
        if (el) el.setAttribute("content", meta.description);
    }
    for (const sel of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
        const el = document.querySelector(sel);
        if (el) el.setAttribute("content", meta.title);
    }
    const url = document.querySelector('meta[property="og:url"]');
    if (url) url.setAttribute("content", SITE.url + (tab === TAB_NAMES[0] ? "" : "#" + tab));
}

// The tab a URL asks for, or null. Home is the bare URL (no #home), so a shared
// link stays clean.
/* The page scrolls on the document (see the note on `body` in style.css), so
   everything that reads or drives scroll goes through these two helpers rather
   than reaching for a panel's own scrollTop. */
function pageScroller() {
    return document.scrollingElement || document.documentElement;
}

// How far down the page we are, 0-1. Shared by the progress bar and the void's
// dive depth so the two can never disagree.
function pageScrollFraction() {
    const el = pageScroller();
    const max = el.scrollHeight - el.clientHeight;
    return max > 8 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0;
}

function tabFromHash() {
    const name = (location.hash || "").replace(/^#/, "");
    return TAB_NAMES.includes(name) ? name : null;
}

function initTabs() {
    const triggers = document.querySelectorAll(".tab-trigger[data-tab-target]");
    const panels = document.querySelectorAll(".tab-panel[data-panel]");
    const navTabs = document.querySelectorAll('[role="tab"][data-tab-target]');

    /* Name the nav from SITE.tabs. The buttons ship carrying their slug, so
       there is something readable if this never runs; every label the reader
       actually sees comes from the one list. */
    SITE.tabs.forEach((t) => {
        const btn = document.querySelector('.main-nav [data-tab-target="' + t.slug + '"]');
        if (btn && t.label) btn.textContent = t.label;
    });
    const logo = document.querySelector(".logo");
    if (logo) {
        logo.textContent = SITE.initials;
        logo.setAttribute("aria-label", SITE.name + " home");
    }

    // Each tab is a different document height, so the browser's own scroll
    // restoration would drop us at an offset that meant something on the tab we
    // came from. Tabs open at the top, as they always have.
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    function activateTab(target) {
        panels.forEach((panel) => {
            const isActive = panel.dataset.panel === target;
            panel.hidden = !isActive;
            panel.classList.toggle("active", isActive);
        });
        // Jump, never glide: a smooth scroll here would race the incoming
        // panel's entrance animation. "instant" is required rather than "auto",
        // which defers to the CSS scroll-behavior - and that is `smooth`.
        pageScroller().scrollTo({ top: 0, behavior: "instant" });

        triggers.forEach((trigger) => {
            trigger.classList.toggle("active", trigger.dataset.tabTarget === target);
        });

        navTabs.forEach((tab) => {
            tab.setAttribute("aria-selected", String(tab.dataset.tabTarget === target));
        });

        document.body.dataset.activeTab = target;
        applyTabMeta(target);
        window.dispatchEvent(new CustomEvent("portfolio:tabchange", { detail: { tab: target } }));
    }

    // Switching tabs pushes a history entry, so Back returns to the previous tab
    // rather than leaving the site.
    function goToTab(target) {
        if (document.body.dataset.activeTab === target) return;
        const url = target === TAB_NAMES[0] ? location.pathname + location.search : `#${target}`;
        history.pushState({ tab: target }, "", url);
        activateTab(target);
    }

    triggers.forEach((trigger) => {
        trigger.addEventListener("click", () => goToTab(trigger.dataset.tabTarget));
    });

    // Back/forward fire popstate; editing the #hash directly in the address bar
    // fires only hashchange. Both mean "the URL *may* now name a different tab".
    //
    // The guard matters because the hash is no longer the only part of the URL
    // that history entries differ by: opening a photograph pushes a ?photo=
    // entry on the same tab, so stepping back off it fires popstate with the
    // hash unchanged. Without the guard that re-ran the whole tab entrance -
    // scrolling the gallery back to the top and replaying the warp - just for
    // closing the viewer.
    const syncFromUrl = () => {
        const target = tabFromHash() || TAB_NAMES[0];
        if (document.body.dataset.activeTab === target) return;
        activateTab(target);
    };
    window.addEventListener("popstate", syncFromUrl);
    window.addEventListener("hashchange", syncFromUrl);

    navTabs.forEach((tab, index) => {
        tab.addEventListener("keydown", (event) => {
            if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;

            event.preventDefault();
            let nextIndex = index;
            if (event.key === "ArrowRight") nextIndex = (index + 1) % navTabs.length;
            if (event.key === "ArrowLeft") nextIndex = (index - 1 + navTabs.length) % navTabs.length;
            if (event.key === "Home") nextIndex = 0;
            if (event.key === "End") nextIndex = navTabs.length - 1;

            navTabs[nextIndex].focus();
            goToTab(navTabs[nextIndex].dataset.tabTarget);
        });
    });

    // Global shortcuts: the number keys jump straight to a tab from anywhere
    // on the page, no need to mouse up to the nav. One key per tab in
    // SITE.tabs order, so adding or removing a tab needs no change here.
    // Skipped while a field has focus, while the photo lightbox is open, and
    // for modified presses (Cmd+1 etc. must keep switching browser tabs, not
    // portfolio tabs).
    window.addEventListener("keydown", (event) => {
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        const idx = /^[1-9]$/.test(event.key) ? Number(event.key) - 1 : -1;
        if (idx < 0 || idx >= TAB_NAMES.length) return;
        const el = document.activeElement;
        if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
        if (document.querySelector(".lightbox.open")) return;
        goToTab(TAB_NAMES[idx]);
    });

    // Open on whatever tab the URL names, so a shared #galaxy link lands there.
    // A ?photo= link is a link to a photograph, so it opens the gallery even
    // when the #lens half has been lost - which is what happens every
    // time someone's chat client or CMS strips the fragment off a pasted URL.
    const hashTab = tabFromHash();
    if (!hashTab && photoIndexFromUrl() >= 0) {
        // Put the fragment back, so that from here on the URL says where we are.
        // Without this the address bar keeps describing Home for the rest of the
        // visit, and closing the viewer or reloading would land there.
        history.replaceState(history.state, "", location.pathname + location.search + "#lens");
        activateTab("lens");
    } else {
        activateTab(hashTab || TAB_NAMES[0]);
    }
}

function initScrollTriggers() {
    document.querySelectorAll(".scroll-trigger[data-scroll-target]").forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const target = document.getElementById(trigger.dataset.scrollTarget);
            if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });
}

/* ═══════════════════════════════════════════════════════════════════
   Equation folds.

   Each scene ends with a grid of derivations - eight of them on Home alone,
   and they are the longest single stretch of the page. Left open they pushed
   the resume, the accomplishments and the work itself behind two screens of
   algebra, so they now sit behind a disclosure.

   Two details matter. The markup ships *open* (no `open` attribute is needed
   because we close them here), so a visitor without JavaScript still gets the
   whole page rather than four collapsed stubs. And cards inside a closed
   <details> are never laid out, so the scroll-reveal observer cannot see them
   - they would open at opacity 0 and stay there. Opening a fold therefore
   clears the reveal state on whatever is inside it.
   ═══════════════════════════════════════════════════════════════════ */
function initEquationFolds() {
    for (const fold of document.querySelectorAll(".eq-fold")) {
        // Closed here rather than in the markup: if this script never runs,
        // the derivations are simply visible.
        fold.open = false;

        fold.addEventListener("toggle", () => {
            const label = fold.querySelector(".eq-fold-label");
            if (label) label.textContent = fold.open ? "Hide the derivations" : "Show the derivations";
            if (!fold.open) return;
            // Reveal-on-scroll never fired for these; show them immediately.
            for (const el of fold.querySelectorAll(".sr")) {
                el.classList.remove("sr", "sr-in");
                el.style.animationDelay = "";
            }
        });
    }
}

// Card counts are only known once a scene has built its grid, which happens
// lazily per tab - so the summary is filled in after each scene loads.
function refreshEquationFolds() {
    for (const fold of document.querySelectorAll(".eq-fold")) {
        const n = fold.querySelectorAll(".equation-card").length;
        const count = fold.querySelector(".eq-fold-count");
        if (count) count.textContent = n ? String(n) : "";
        const summary = fold.querySelector(".eq-fold-summary");
        if (summary && n) {
            summary.setAttribute("aria-label", `Show the ${n} derivations behind this simulation`);
        }
    }
}

/* Per-page scroll choreography - content rises into view with a motion themed
   to each tab's physics: the black hole pulls content up from below, the galaxy
   warps it in from a swirl, the lens racks it from blur into focus, and the
   contact array sweeps it in like an incoming signal. Cards within a grid
   cascade in sequence. Elements animate once, then shed their reveal classes so
   their native hover transitions are left untouched. */
const REVEAL_SELECTOR = [
    "#panel-home .home-section .section-heading",
    "#panel-home .home-section .wide-copy",
    "#panel-home .timeline-item",
    "#panel-home .accomplishment-card",
    "#panel-home .telemetry-card",
    "#panel-home .equation-card",
    "#panel-galaxy .project-card",
    "#panel-galaxy .galaxy-readout .section-heading",
    "#panel-galaxy .galaxy-equations .section-heading",
    "#panel-galaxy .galaxy-readout > .wide-copy",
    "#panel-galaxy .galaxy-equations > .wide-copy",
    "#panel-galaxy .telemetry-card",
    "#panel-galaxy .equation-card",
    "#panel-lens .photo-tile",
    "#panel-lens .optics-readout .section-heading",
    "#panel-lens .optics-equations .section-heading",
    "#panel-lens .optics-readout > .wide-copy",
    "#panel-lens .optics-equations > .wide-copy",
    "#panel-lens .telemetry-card",
    "#panel-lens .equation-card",
    "#panel-contact .contact-links",
    "#panel-contact .array-readout .section-heading",
    "#panel-contact .array-equations .section-heading",
    "#panel-contact .array-readout > .wide-copy",
    "#panel-contact .array-equations > .wide-copy",
    "#panel-contact .telemetry-card",
    "#panel-contact .equation-card"
].join(",");

// Scenes build their cards lazily now (see SCENE_INIT), so the reveal observer
// cannot be a one-shot sweep of the document - it has to be re-runnable as each
// tab's content appears. These live at module scope so the stagger counters
// survive between sweeps and an element is only ever bound once.
let revealIO = null;
const revealGroupIndex = new Map();

function observeReveal() {
    if (!revealIO) return;
    for (const el of document.querySelectorAll(REVEAL_SELECTOR)) {
        if (el.dataset.srBound) continue;
        el.dataset.srBound = "1";
        const parent = el.parentElement;
        const n = revealGroupIndex.get(parent) || 0;
        revealGroupIndex.set(parent, n + 1);
        el.dataset.srDelay = String(Math.min(n, 7) * 60);   // staggered cascade
        el.classList.add("sr");
        el.addEventListener("animationend", function done(ev) {
            if (ev.animationName.indexOf("sr-") !== 0) return;
            // Drop the reveal styling so hover transforms behave normally.
            el.classList.remove("sr", "sr-in");
            el.style.animationDelay = "";
            el.removeEventListener("animationend", done);
        });
        revealIO.observe(el);
    }
}

function initReveal() {
    // Hero blocks animate with their panel's entrance; show them straight away.
    document.querySelectorAll(".reveal").forEach((item) => item.classList.add("visible"));

    initScrollProgress();

    // Reduced motion or no observer support: leave everything plainly visible.
    if (PERF.reduced || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
            if (!e.isIntersecting) continue;
            const el = e.target;
            el.style.animationDelay = (el.dataset.srDelay || 0) + "ms";
            el.classList.add("sr-in");
            io.unobserve(el);
        }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    revealIO = io;
    observeReveal();
}

/* Slim progress line at the very top whose colour breathes with the active
   tab's palette (shares the --sb-hue used by the scrollbar). */
function initScrollProgress() {
    const bar = document.createElement("div");
    bar.id = "scroll-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);

    let ticking = false;
    function update() {
        ticking = false;
        bar.style.transform = "scaleX(" + pageScrollFraction().toFixed(4) + ")";
    }
    function onScroll() {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("portfolio:tabchange", () => requestAnimationFrame(update));
    update();
}

/* Returning from the galaxy or the signal array to the
   black hole (home) plays a gravitational implosion - light streaks across the
   whole screen rushing into the black hole - plus a collapse-inward animation
   on the home content. Photography instead racks focus back in. */
function initHomeArrival() {
    const homePanel = document.querySelector("#panel-home");
    if (!homePanel) return;

    // Full-screen overlay canvas for the implosion streaks
    const fx = document.createElement("canvas");
    fx.id = "transition-fx";
    fx.setAttribute("aria-hidden", "true");
    document.body.appendChild(fx);
    const ctx = fx.getContext("2d");
    const dprMax = PERF.dpr;

    let particles = [], fxStart = -1, fxRAF = 0;
    const DUR = 1000;

    function startImplosion() {
        const w = window.innerWidth, h = window.innerHeight;
        fx.width = Math.round(w * dprMax); fx.height = Math.round(h * dprMax);
        fx.style.opacity = "1";
        const diag = Math.hypot(w, h);
        particles = [];
        for (let i = 0; i < 240; i++) {
            particles.push({
                a: Math.random() * Math.PI * 2,
                r0: diag * (0.32 + Math.random() * 0.7),
                speed: 0.62 + Math.random() * 0.85,
                size: 0.6 + Math.random() * 1.9,
                warm: Math.random() < 0.72
            });
        }
        fxStart = performance.now();
        cancelAnimationFrame(fxRAF);
        fxRAF = requestAnimationFrame(drawImplosion);
    }

    function drawImplosion(now) {
        const p = Math.min(1, (now - fxStart) / DUR);
        const w = window.innerWidth, h = window.innerHeight;
        const cx = w * 0.54, cy = h * 0.42;            // the black hole's on-screen position
        const accel = p * p;                            // matter accelerates as it falls in
        ctx.setTransform(dprMax, 0, 0, dprMax, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";

        for (const pt of particles) {
            const cur = pt.r0 * (1 - accel * pt.speed);
            if (cur <= 0) continue;
            const ca = Math.cos(pt.a), sa = Math.sin(pt.a);
            const streak = pt.r0 * 0.16 * accel * pt.speed;
            const x = cx + ca * cur, y = cy + sa * cur;
            const ix = cx + ca * Math.max(0, cur - streak), iy = cy + sa * Math.max(0, cur - streak);
            const alpha = (1 - p * 0.85) * (0.35 + 0.65 * accel);
            ctx.strokeStyle = pt.warm ? "rgba(255,206,150," + alpha + ")" : "rgba(190,214,255," + alpha + ")";
            ctx.lineWidth = pt.size;
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ix, iy); ctx.stroke();
        }

        // Bright collapse flash at the hole, peaking late
        const flash = Math.pow(Math.max(0, Math.sin(p * Math.PI)), 1.5);
        const fr = Math.min(w, h) * (0.05 + 0.3 * accel);
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, fr);
        g.addColorStop(0, "rgba(255,244,224," + (0.55 * flash) + ")");
        g.addColorStop(0.5, "rgba(255,180,105," + (0.22 * flash) + ")");
        g.addColorStop(1, "rgba(230,140,70,0)");
        ctx.fillStyle = g; ctx.fillRect(cx - fr, cy - fr, fr * 2, fr * 2);

        ctx.globalCompositeOperation = "source-over";
        if (p < 1) {
            fxRAF = requestAnimationFrame(drawImplosion);
        } else {
            ctx.clearRect(0, 0, w, h);
            fx.style.opacity = "0";
        }
    }

    let prev = document.body.dataset.activeTab || TAB_NAMES[0];
    let photoArriveTimer = 0;
    window.addEventListener("portfolio:tabchange", (e) => {
        const next = e.detail && e.detail.tab;
        if (next === "home" && (prev === "galaxy" || prev === "contact")) {
            homePanel.classList.remove("gravity-in");
            void homePanel.offsetWidth;                // reflow to restart the animation
            homePanel.classList.add("gravity-in");
            startImplosion();
        } else if (next === "home" && prev === "lens") {
            document.body.classList.remove("photo-arrive");
            void document.body.offsetWidth;            // reflow to restart the rack focus
            document.body.classList.add("photo-arrive");
            clearTimeout(photoArriveTimer);
            photoArriveTimer = setTimeout(() => document.body.classList.remove("photo-arrive"), 920);
        }
        prev = next;
    });
    homePanel.addEventListener("animationend", (e) => {
        if (e.animationName === "gravity-in") homePanel.classList.remove("gravity-in");
    });
}

/* Per-scene interaction hints - each simulation is a hands-on physics toy;
   a small pill appears shortly after a tab opens to say how to play, and
   disappears for good (this visit) once the visitor has tried it. Scenes
   announce interaction via the "portfolio:interacted" custom event. */
function initSceneHints() {
    // Touch devices have no cursor to "move" or "click", so the hints speak
    // the language of the screen: drag, tap, touch-and-hold.
    const touch = (window.matchMedia && window.matchMedia("(hover: none)").matches) ||
                  ("ontouchstart" in window) || navigator.maxTouchPoints > 0;
    const HINTS = touch ? {
        home: "drag to steer - scroll to dive - tap to fold space",
        galaxy: "tap - light a supernova",
        lens: "drag - pull the aperture",
        contact: "tap the sky - transmit"
    } : {
        home: "move to steer - scroll to dive - click to fold space",
        galaxy: "click - light a supernova",
        lens: "move - pull the aperture",
        contact: "click the sky - transmit"
    };
    const done = {};
    const pill = document.createElement("div");
    pill.className = "scene-hint";
    pill.setAttribute("aria-hidden", "true");
    document.body.appendChild(pill);

    let showTimer = 0;
    function showFor(tab) {
        clearTimeout(showTimer);
        pill.classList.remove("visible");
        if (!HINTS[tab] || done[tab]) return;
        showTimer = setTimeout(() => {
            pill.textContent = HINTS[tab];
            pill.dataset.scene = tab;
            pill.classList.add("visible");
        }, 1200);
    }

    // The hint describes the backdrop, which is only the thing you are looking
    // at on the first screen. Past that it is a fixed pill sitting on top of
    // the content, so park it until the visitor comes back up.
    let parked = false;
    function syncParked() {
        const next = window.scrollY > window.innerHeight * 0.5;
        if (next === parked) return;
        parked = next;
        pill.classList.toggle("is-parked", parked);
    }
    window.addEventListener("scroll", syncParked, { passive: true });
    syncParked();

    window.addEventListener("portfolio:tabchange", (e) => showFor(e.detail && e.detail.tab));
    window.addEventListener("portfolio:interacted", (e) => {
        const scene = e.detail && e.detail.scene;
        if (!scene || done[scene]) return;
        done[scene] = true;
        clearTimeout(showTimer);
        if (pill.dataset.scene === scene) pill.classList.remove("visible");
    });
    showFor(document.body.dataset.activeTab || TAB_NAMES[0]);
}

/* ═══════════════════════════════════════════════════════════════════
   Command palette - a navigation console. Ctrl/⌘+K (or /) opens a
   filterable list of every destination on the site: tabs, sections,
   individual photos (straight into the lightbox), and contact links.
   Fully keyboard driven; the ⌘K chip in the header opens it by touch.
   ═══════════════════════════════════════════════════════════════════ */
function initCommandPalette() {
    const overlay = document.createElement("div");
    overlay.id = "cmdk";
    overlay.hidden = true;
    overlay.innerHTML = `
        <div class="cmdk-panel" role="dialog" aria-modal="true" aria-label="Command palette">
            <div class="cmdk-head">
                <span class="cmdk-prompt" aria-hidden="true">&gt;</span>
                <input class="cmdk-input" type="text" placeholder="Where to? Try 'resume', 'galaxy', or a photo…"
                       aria-label="Search destinations" autocomplete="off" spellcheck="false">
                <kbd>esc</kbd>
            </div>
            <ul class="cmdk-list" role="listbox"></ul>
            <div class="cmdk-foot">
                <span><kbd>↑↓</kbd> navigate</span><span><kbd>↵</kbd> go</span><span><kbd>1–4</kbd> tabs, anywhere</span>
            </div>
        </div>`;
    document.body.appendChild(overlay);
    const input = overlay.querySelector(".cmdk-input");
    const list = overlay.querySelector(".cmdk-list");

    const goTab = (tab) => {
        const b = document.querySelector('.main-nav [data-tab-target="' + tab + '"]');
        if (b) b.click();
    };
    // "https://github.com/you/" -> "github.com/you", so the row reads as the
    // address rather than as a URL.
    const bareUrl = (u) => u.replace(/^https?:\/\//, "").replace(/\/+$/, "");

    /* Is this element, or anything it sits inside up to its panel, hidden?
       Panels themselves are hidden when inactive, which is why the walk stops
       at the panel rather than at the document. */
    const isHidden = (el, panel) => {
        for (let n = el; n && n !== panel; n = n.parentElement) {
            if (n.hasAttribute("hidden")) return true;
        }
        return false;
    };

    /* Every place in a panel worth jumping to.

       Sections announce themselves with aria-label, which is already what a
       screen reader reads, so that is the label - no second list to keep in
       step with the page. Two kinds opt out: .void-break and .observation are
       scenery rather than destinations.

       Anything else can opt in by carrying data-palette, which the panel-body
       wrappers and the two consoles do. Its value is the label; data-palette
       ="off" excludes a section that would otherwise be picked up. */
    function sectionsIn(panel) {
        const out = [];
        panel.querySelectorAll("section[aria-label], [data-palette]").forEach((el) => {
            const marked = el.getAttribute("data-palette");
            if (marked === "off") return;
            if (!marked && (el.classList.contains("void-break") ||
                            el.classList.contains("observation"))) return;
            const label = marked || el.getAttribute("aria-label");
            if (!label || isHidden(el, panel)) return;
            out.push({ label, el });
        });
        return out;
    }

    // Built fresh each open, so photo titles, optional commands (sound), and
    // any section that has since appeared reflect the page right now.
    function buildItems() {
        const items = [];

        // One row per tab, named and ordered by SITE.tabs - so renaming a tab
        // renames its row, and removing one removes it.
        SITE.tabs.forEach((t, i) => {
            items.push({
                icon: "◆", label: t.label, hint: String(i + 1),
                run: () => goTab(t.slug)
            });
        });

        // One row per destination inside each tab, read off the page itself.
        SITE.tabs.forEach((t) => {
            const panel = document.getElementById("panel-" + t.slug);
            if (!panel) return;
            sectionsIn(panel).forEach(({ label, el }) => {
                items.push({
                    icon: "§", label: `${t.label} - ${label}`,
                    run: () => {
                        goTab(t.slug);
                        setTimeout(() => el.scrollIntoView({
                            behavior: PERF.reduced ? "auto" : "smooth", block: "start"
                        }), 90);
                    }
                });
            });
        });

        // Contact. Each row appears only if SITE carries the address for it.
        if (SITE.email) {
            items.push({ icon: "✉", label: "Email " + SITE.firstName,
                run: () => { location.href = "mailto:" + SITE.email; } });
        }
        if (SITE.github) {
            items.push({ icon: "↗", label: "GitHub - " + bareUrl(SITE.github),
                run: () => window.open(SITE.github, "_blank", "noreferrer") });
        }
        if (SITE.linkedin) {
            items.push({ icon: "↗", label: "LinkedIn - " + SITE.name,
                run: () => window.open(SITE.linkedin, "_blank", "noreferrer") });
        }

        (profile.photos || []).forEach((p, i) => {
            if (!p || !p.title) return;
            items.push({
                icon: "▣", label: "Photo - " + p.title,
                run: () => {
                    goTab("lens");
                    setTimeout(() => window.dispatchEvent(
                        new CustomEvent("portfolio:openphoto", { detail: { index: i } })), 140);
                }
            });
        });
        return items;
    }

    let items = [], filtered = [], sel = 0, isOpen = false;

    // Every query token must appear; earlier and word-initial hits rank higher.
    function score(label, toks) {
        const L = label.toLowerCase();
        let s = 0;
        for (const tok of toks) {
            const at = L.indexOf(tok);
            if (at === -1) return -1;
            s += at === 0 ? 3 : (/[\s\-–]/.test(L[at - 1]) ? 2 : 1);
        }
        return s;
    }

    function refresh() {
        const toks = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
        filtered = !toks.length
            ? items.slice(0, 24)
            : items.map((it) => [score(it.label, toks), it]).filter((x) => x[0] >= 0)
                .sort((a, b) => b[0] - a[0]).map((x) => x[1]).slice(0, 24);
        sel = 0;
        render();
    }

    function render() {
        list.innerHTML = "";
        if (!filtered.length) {
            const li = document.createElement("li");
            li.className = "cmdk-empty";
            li.textContent = "No match in this universe.";
            list.appendChild(li);
            return;
        }
        filtered.forEach((it, i) => {
            const li = document.createElement("li");
            li.className = "cmdk-item" + (i === sel ? " is-active" : "");
            li.setAttribute("role", "option");
            li.setAttribute("aria-selected", String(i === sel));
            li.innerHTML = `<span class="cmdk-icon" aria-hidden="true">${it.icon}</span><span class="cmdk-label"></span>` +
                (it.hint ? `<kbd>${it.hint}</kbd>` : "");
            li.querySelector(".cmdk-label").textContent = it.label;
            li.addEventListener("pointermove", () => { if (sel !== i) { sel = i; render(); } });
            li.addEventListener("click", () => { close(); it.run(); });
            list.appendChild(li);
        });
        const active = list.children[sel];
        if (active && active.scrollIntoView) active.scrollIntoView({ block: "nearest" });
    }

    function openPal() {
        if (isOpen) return;
        isOpen = true;
        items = buildItems();
        overlay.hidden = false;
        requestAnimationFrame(() => overlay.classList.add("open"));
        input.value = "";
        refresh();
        input.focus();
    }
    function close() {
        if (!isOpen) return;
        isOpen = false;
        overlay.classList.remove("open");
        setTimeout(() => { if (!isOpen) overlay.hidden = true; }, 170);
    }

    input.addEventListener("input", refresh);
    overlay.addEventListener("pointerdown", (e) => { if (e.target === overlay) close(); });
    overlay.addEventListener("keydown", (e) => {
        if (e.key === "Escape") { e.preventDefault(); close(); }
        else if (e.key === "ArrowDown") { e.preventDefault(); if (filtered.length) { sel = (sel + 1) % filtered.length; render(); } }
        else if (e.key === "ArrowUp") { e.preventDefault(); if (filtered.length) { sel = (sel - 1 + filtered.length) % filtered.length; render(); } }
        else if (e.key === "Enter") { e.preventDefault(); const it = filtered[sel]; if (it) { close(); it.run(); } }
        else if (e.key === "Tab") { e.preventDefault(); }   // focus stays on the input
        e.stopPropagation();   // typing digits must not trip the global tab keys
    });

    const trigger = document.getElementById("palette-trigger");
    if (trigger) trigger.addEventListener("click", openPal);

    window.addEventListener("keydown", (e) => {
        const mod = e.metaKey || e.ctrlKey;
        if (mod && !e.altKey && (e.key === "k" || e.key === "K")) {
            e.preventDefault();
            isOpen ? close() : openPal();
            return;
        }
        if (!isOpen && e.key === "/" && !mod && !e.altKey) {
            const el = document.activeElement;
            if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
            if (document.querySelector(".lightbox.open")) return;
            e.preventDefault();
            openPal();
        }
    });
}

/* ═══════════════════════════════════════════════════════════════════
   Transmit console (Contact) - the message actually rides the beam.
   Submitting encodes the text into a pulse train the signal array fires
   at the spacecraft, then the visitor's own mail client opens with the
   message ready to send. Pure theatre over mailto: - nothing is posted
   anywhere else, and offline it still ends at the mail client.
   ═══════════════════════════════════════════════════════════════════ */
function initTransmit() {
    const form = document.getElementById("transmit-console");
    if (!form) return;
    const input = document.getElementById("transmit-input");
    const status = document.getElementById("transmit-status");
    const button = form.querySelector("button");
    let busy = false;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (busy) return;
        const msg = input.value.trim();
        if (!msg) { input.focus(); return; }
        const mailto = "mailto:" + SITE.email + "?subject=" +
            encodeURIComponent("Transmission via the array") +
            "&body=" + encodeURIComponent(msg);

        if (PERF.reduced) { location.href = mailto; return; }

        busy = true;
        button.disabled = true;
        const pulses = Math.max(3, Math.min(10, 3 + Math.round(msg.length / 24)));
        window.dispatchEvent(new CustomEvent("portfolio:transmit", { detail: { pulses } }));
        window.dispatchEvent(new CustomEvent("portfolio:interacted", { detail: { scene: "contact" } }));
        status.textContent = "Encoding " + msg.length + " characters into " + pulses + " pulses…";
        setTimeout(() => { status.textContent = "Uplink in progress - watch the beam."; }, 900);
        setTimeout(() => {
            status.textContent = "Acknowledged. Handing off to your mail client…";
            location.href = mailto;
            busy = false;
            button.disabled = false;
        }, 2300);
    });
}

/* ── Pre-rendered sprite helpers - stamping a cached bitmap with drawImage is
   far cheaper than per-frame arc/fill + gradient creation, and the baked
   gaussian falloff gives stars and glows a softer, more photographic look. ── */
const SPRITE_CACHE = new Map();

function bakeSprite(key, size, paint) {
    let s = SPRITE_CACHE.get(key);
    if (!s) {
        s = document.createElement("canvas");
        s.width = s.height = size;
        paint(s.getContext("2d"), size);
        SPRITE_CACHE.set(key, s);
    }
    return s;
}

// Soft star: white-hot core falling off into the star's colour
function starSprite(col) {
    return bakeSprite("star:" + col.join(","), 32, (g, sz) => {
        const h = sz / 2;
        const grad = g.createRadialGradient(h, h, 0, h, h, h);
        grad.addColorStop(0, "rgba(255,255,255,1)");
        grad.addColorStop(0.28, "rgba(" + col[0] + "," + col[1] + "," + col[2] + ",0.85)");
        grad.addColorStop(0.62, "rgba(" + col[0] + "," + col[1] + "," + col[2] + ",0.22)");
        grad.addColorStop(1, "rgba(" + col[0] + "," + col[1] + "," + col[2] + ",0)");
        g.fillStyle = grad;
        g.fillRect(0, 0, sz, sz);
    });
}

// Generic radial glow with arbitrary colour stops: [[pos, "rgba(...)"], ...]
function glowSprite(key, stops, size) {
    return bakeSprite(key, size || 128, (g, sz) => {
        const h = sz / 2;
        const grad = g.createRadialGradient(h, h, 0, h, h, h);
        for (const st of stops) grad.addColorStop(st[0], st[1]);
        g.fillStyle = grad;
        g.fillRect(0, 0, sz, sz);
    });
}

// Stamp a sprite centred on (x, y) at diameter d
function stampSprite(ctx, spr, x, y, d, alpha) {
    ctx.globalAlpha = alpha;
    ctx.drawImage(spr, x - d * 0.5, y - d * 0.5, d, d);
}

/* ═══════════════════════════════════════════════════════════════════
   Bloom - the post-pass that makes light behave like light.

   Every scene here already glows per-element: each star, glint and mote
   is stamped from a baked radial sprite composited with "lighter". That
   gives each *object* a halo, but it can never make the frame as a whole
   bleed - a dense knot of lattice edges stays exactly as bright as one
   lonely edge, because nothing ever looks at the finished image.

   This does. After a scene has drawn, the frame is read back, its bright
   pixels are isolated, blurred wide, and added on top. Light spills into
   the dark around it, and brightness starts to accumulate the way it does
   through a real lens. It is the single largest visual difference between
   "a wireframe animation" and "something photographed".

   The whole pass runs on a mip chain at 1/4, 1/8 and 1/16 of the backing
   store, so three blurs and four composites together cost a fraction of
   one full-resolution operation. Chromatic split rides along on the widest
   (1/16) level, where it is close to free.
   ═══════════════════════════════════════════════════════════════════ */

/* Canvas-2D `filter` is what gives the mip levels a true gaussian falloff.
   Chrome and Firefox have had it for years; Safari only recently. Where it
   is missing the chain still runs - successive downscales are a crude box
   blur - so the bloom degrades in softness, never in correctness. */
const CANVAS_FILTER_OK = (() => {
    try {
        const probe = document.createElement("canvas").getContext("2d");
        if (!probe || !("filter" in probe)) return false;
        probe.filter = "blur(2px)";
        return probe.filter === "blur(2px)";
    } catch (err) { return false; }
})();

function createBloomPass(canvas, ctx) {
    // Every scratch surface is opaque (alpha: false). That matters: the
    // blurred draws below feather out to transparency at their edges, and
    // over a transparent canvas the later multiply-tint would then paint
    // solid colour into those margins. Backed by black instead, a feathered
    // edge just falls off to black - which is what a bloom should do anyway.
    const OPAQUE = { alpha: false };
    const mips = [];
    let bright = null, combo = null, tintA = null, tintB = null;
    let srcW = 0, srcH = 0;

    function surface(w, h) {
        const c = document.createElement("canvas");
        c.width = Math.max(2, w);
        c.height = Math.max(2, h);
        return { c: c, g: c.getContext("2d", OPAQUE), w: c.width, h: c.height };
    }

    // Reallocated only when the backing store actually changes size - the
    // quality governor rescales mid-flight and must not churn six canvases
    // every time it does.
    function ensure() {
        if (canvas.width === srcW && canvas.height === srcH) return;
        srcW = canvas.width;
        srcH = canvas.height;

        // The chain is capped in absolute pixels rather than pinned to a
        // fraction of the frame. A quarter of a 2560x1600 retina store is
        // 640x400, and blurring at that size cost more than everything else
        // here put together - for detail that three gaussians then destroy.
        // Bloom is low-frequency by definition: past roughly 420px on the long
        // edge there is nothing left for the extra resolution to describe, so
        // the pass now costs the same on a retina laptop as on a phone.
        const BASE_MAX = 420;
        const long = Math.max(srcW, srcH);
        const div = Math.max(4, long / BASE_MAX);

        mips.length = 0;
        for (let i = 0, d = div; i < 3; i++, d *= 2) {
            mips.push(surface(Math.round(srcW / d), Math.round(srcH / d)));
        }
        // The bright pass needs its own surface so the tightest mip can be
        // blurred out of it. Thresholding straight into mips[0] would leave
        // that level with no blur at all, and the tight level is the one that
        // produces the bleed you actually see hugging a bright edge.
        bright = surface(mips[0].w, mips[0].h);
        // Where the three radii are summed before they ever touch the frame.
        combo = surface(mips[0].w, mips[0].h);
        const widest = mips[2];
        tintA = surface(widest.w, widest.h);
        tintB = surface(widest.w, widest.h);
    }

    function clearBlack(m) {
        m.g.globalCompositeOperation = "source-over";
        if (CANVAS_FILTER_OK) m.g.filter = "none";
        m.g.fillStyle = "#000";
        m.g.fillRect(0, 0, m.w, m.h);
    }

    // Tint a mip by multiplying it with a flat colour. Safe only because the
    // scratch surfaces are opaque - see the note on OPAQUE above.
    function tint(dst, src, rgb) {
        dst.g.globalCompositeOperation = "source-over";
        dst.g.drawImage(src.c, 0, 0, dst.w, dst.h);
        dst.g.globalCompositeOperation = "multiply";
        dst.g.fillStyle = rgb;
        dst.g.fillRect(0, 0, dst.w, dst.h);
        dst.g.globalCompositeOperation = "source-over";
    }

    // Add a mip into the accumulator, scaled about its centre. Scaling the
    // two tinted copies apart is what fringes the halo at the edges and
    // leaves the middle clean - lateral chromatic aberration, which is
    // exactly where a real lens puts it.
    function add(m, alpha, k) {
        if (!(alpha > 0.004)) return;
        combo.g.globalAlpha = alpha > 1 ? 1 : alpha;
        if (k === 1) {
            combo.g.drawImage(m.c, 0, 0, combo.w, combo.h);
        } else {
            const dw = combo.w * k, dh = combo.h * k;
            combo.g.drawImage(m.c, (combo.w - dw) * 0.5, (combo.h - dh) * 0.5, dw, dh);
        }
        combo.g.globalAlpha = 1;
    }

    /* strength 0..2.4 - how hard the frame blooms. Up to 1 it rides the final
                        draw's alpha; past that it becomes gain on the layers,
                        and it saturates around 1.6 (a deliberate blow-out).
       chroma   0..1   - how far the widest halo splits into colour.
       w/h are the ctx's user-space dimensions (CSS px), not the backing store. */
    function render(w, h, strength, chroma) {
        if (!(strength > 0.02) || !canvas.width || !canvas.height) return;
        ensure();
        const l0 = mips[0], l1 = mips[1], l2 = mips[2];

        // ── Bright pass. Downsample the finished frame, then CUBE it.
        //    The obvious choice is to square, and squaring is not enough here.
        //    None of these scenes is line-art on black: the void has a nebula
        //    wash behind the lattice, the galaxy a whole lit disc. Squaring
        //    leaves a mid-tone at 0.4 sitting at 0.16, and once that is blurred
        //    and added back it lifts the entire frame - measured on the void,
        //    it doubled the mean luminance of a scene that is supposed to be
        //    deep space. Cubing drops the same mid-tone to 0.064 while a
        //    highlight at 0.9 only falls to 0.73, so the bloom stays on the
        //    lattice edges, the glints and the tunnel core, and the dark
        //    between them stays dark.
        //    The frame is read down to base size exactly once - that read is
        //    the single most expensive thing here, and everything after it
        //    happens on buffers a fraction of the area.
        bright.g.globalCompositeOperation = "source-over";
        if (CANVAS_FILTER_OK) bright.g.filter = "none";
        bright.g.imageSmoothingQuality = "low";
        bright.g.drawImage(canvas, 0, 0, bright.w, bright.h);

        // combo doubles as the scratch holding x; it is cleared before it is
        // used as the accumulator further down.
        combo.g.globalCompositeOperation = "source-over";
        if (CANVAS_FILTER_OK) combo.g.filter = "none";
        combo.g.drawImage(bright.c, 0, 0);       // scratch = x
        bright.g.globalCompositeOperation = "multiply";
        bright.g.drawImage(combo.c, 0, 0);       // bright = x²
        bright.g.drawImage(combo.c, 0, 0);       // bright = x³

        // Gain, applied after the threshold and before the blur. These scenes
        // are drawn almost entirely from hairlines and single-pixel glints: at
        // base resolution a 2px lattice edge is well under a pixel wide, and
        // cubing something that thin leaves nearly nothing to blur. Adding the
        // bright pass onto itself restores the level without touching the
        // rejection - any multiple of zero is still zero, so the black field
        // stays black no matter how much gain is applied.
        l0.g.globalCompositeOperation = "source-over";
        if (CANVAS_FILTER_OK) l0.g.filter = "none";
        l0.g.drawImage(bright.c, 0, 0);          // copy of x³
        bright.g.globalCompositeOperation = "lighter";
        bright.g.drawImage(l0.c, 0, 0);
        bright.g.drawImage(l0.c, 0, 0);
        bright.g.drawImage(l0.c, 0, 0);          // bright = 4x³
        bright.g.globalCompositeOperation = "source-over";

        // ── Blur chain. Halving the resolution is itself a blur; the gaussian
        //    on top turns a boxy average into a smooth falloff. Because the
        //    base is capped near 420px, these three radii land at roughly 15,
        //    25 and 75 screen px on a 1440-wide frame - a tight bleed, a mid
        //    halo and a wide atmospheric wash.
        clearBlack(l0);
        if (CANVAS_FILTER_OK) l0.g.filter = "blur(2.5px)";
        l0.g.drawImage(bright.c, 0, 0, l0.w, l0.h);

        clearBlack(l1);
        if (CANVAS_FILTER_OK) l1.g.filter = "blur(2px)";
        l1.g.drawImage(l0.c, 0, 0, l1.w, l1.h);

        clearBlack(l2);
        if (CANVAS_FILTER_OK) l2.g.filter = "blur(3px)";
        l2.g.drawImage(l1.c, 0, 0, l2.w, l2.h);
        if (CANVAS_FILTER_OK) l2.g.filter = "none";

        // ── Sum the three radii into one quarter-size buffer. Compositing
        //    each level straight onto the frame was the obvious way to write
        //    this and it cost three to five full-resolution blends per frame -
        //    on a 2560x1600 backing store, most of a 60fps budget on its own.
        //    Summing first is algebraically the same (addition commutes) and
        //    leaves exactly one full-resolution draw at the end.
        // Past 1.0 the final draw's alpha has nowhere left to go, so the extra
        // becomes gain on the layers instead. Without this the whole top half
        // of the strength range - diving hard, folding space - would look
        // identical to cruising.
        const lift = Math.min(2.4, strength);
        const gain = lift > 1 ? lift : 1;

        clearBlack(combo);
        combo.g.globalCompositeOperation = "lighter";
        add(l0, 0.62 * gain, 1);
        add(l1, 0.70 * gain, 1);

        if (chroma > 0.01 && tintA) {
            const off = 0.005 + chroma * 0.014;
            tint(tintA, l2, "rgb(90,215,255)");
            tint(tintB, l2, "rgb(255,95,205)");
            add(tintA, 0.47 * gain, 1 + off);
            add(tintB, 0.47 * gain, 1 - off);
            add(l2, 0.35 * gain, 1);
        } else {
            add(l2, 0.78 * gain, 1);
        }
        combo.g.globalCompositeOperation = "source-over";

        // ── One draw onto the frame.
        //    "medium", emphatically not "high". Measured on a 2560x1600 store,
        //    this single upscale costs 0.58ms at medium and 7.3ms at high -
        //    high drops onto a much slower resampling path and would eat half
        //    a frame budget by itself. The source here has already been through
        //    three gaussians, so there is no detail left for the better filter
        //    to preserve: it is 17x the cost for a difference nobody can see.
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "medium";
        ctx.globalAlpha = Math.min(1, lift);
        ctx.drawImage(combo.c, 0, 0, w, h);
        ctx.restore();
    }

    return { render: render };
}

/* ═══════════════════════════════════════════════════════════════════
   Projects tab - vibrant spiral galaxy (Canvas 2D particle system)
   with a hyperspace "warp-in" transition when the tab is entered
   ═══════════════════════════════════════════════════════════════════ */
function initProjectGalaxy() {
    const canvas = document.querySelector("#galaxy-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const bloomPass = PERF.reduced ? null : createBloomPass(canvas, ctx);

    const TAU = Math.PI * 2;
    const dprMax = PERF.dpr;
    const patternSpeed = 0.045;   // rigid pattern rotation - arms keep their shape

    // Andromeda (M31) - a strongly inclined SA(s)b spiral: large golden bulge,
    // tightly-wound multi-arm disk, a bright star-forming ring, bold dust lanes,
    // a double nucleus, and the companion galaxies M32 & M110.
    const diskCols = [
        [180, 205, 255],  // blue young stars (arms / ring)
        [220, 230, 255],  // blue-white
        [255, 252, 235],  // white
        [255, 224, 172],  // gold (Andromeda reads golden overall)
        [255, 165, 205]   // pink (H II region tint)
    ];
    const bulgeCols = [[255, 232, 190], [255, 212, 150], [255, 190, 120], [255, 168, 104]];
    const nebCols = [[255, 90, 150], [150, 80, 255], [120, 70, 230], [255, 80, 130]];

    const arms = 5, wind = 3.4;            // flocculent, tightly-wound multi-arm disk
    let disk = [], bulge = [], ring = [], hii = [], field = [], nebulae = [], companions = [];
    let mw = [];                           // the Milky Way, waiting on the merger timeline
    let distant = [];                      // background galaxies, lost to dark energy

    // How long a star lasts once nothing is left to replace it. Massive blue
    // stars burn out in a few million years, red dwarfs run for ten trillion,
    // so the timeline kills them in colour order and the galaxy visibly
    // reddens and dims. Indexed to match diskCols.
    const LIFE_BY_COL = [[0.02, 0.14], [0.15, 0.45], [0.4, 0.7], [0.62, 1.0], [0.05, 0.18]];
    const lifeOf = (ci) => LIFE_BY_COL[ci][0] + Math.random() * (LIFE_BY_COL[ci][1] - LIFE_BY_COL[ci][0]);
    let starCount = 0, minR = 0, maxR = 0, rRing = 0, W = 0, H = 0;
    let bgCanvas = null;

    function build(w, h) {
        W = w; H = h;
        // A galaxy has to fit in the frame to read as one. At 0.64 the disk was
        // 1.28x the shorter side of the viewport, so on any landscape screen it
        // overflowed top and bottom: the camera sat inside the disk, and a
        // spiral seen from inside has no silhouette and no arms to recognise -
        // only the part of it that happens to fall in the window. At 0.42 the
        // disk spans 84% of the shorter side, leaving dark sky on every edge in
        // both orientations. Everything else here is a fraction of maxR (the
        // ring, the dust lanes, the companions, the Milky Way on the merger
        // timeline), so the whole scene scales with this one number.
        //
        // Star count stays keyed to the viewport rather than to the disk, so the
        // same stars now occupy ~43% of the area and surface brightness rises
        // with the concentration - a smaller galaxy, but a brighter one.
        maxR = Math.min(w, h) * 0.42; minR = maxR * 0.05;
        rRing = maxR * 0.62;               // M31's bright ring of star formation

        // ── Disk: stars along several tightly-wound arms (warm, mostly old) ──
        disk = [];
        const count = Math.round(Math.min(2400, (w * h) / 800) * PERF.density);
        for (let i = 0; i < count; i++) {
            const rr = Math.pow(Math.random(), 0.5);
            const r = minR + rr * (maxR - minR);
            const arm = Math.floor(Math.random() * arms);
            const armAngle = arm * (TAU / arms) + Math.log(r / minR) * wind;
            const scatter = (Math.random() - 0.5) * (0.5 + 0.9 * rr);
            const theta = armAngle + scatter;
            const onArm = Math.abs(scatter) < 0.3;
            const rnd = Math.random();
            let ci;
            if (onArm && rnd < 0.28) ci = 0;       // some blue OB on the arms
            else if (rnd < 0.5) ci = 1;            // blue-white
            else if (rnd < 0.78) ci = 2;           // white
            else if (rnd < 0.95) ci = 3;           // gold
            else ci = 4;                           // pink
            disk.push({
                r, theta, col: diskCols[ci], spr: starSprite(diskCols[ci]),
                size: 0.5 + Math.pow(Math.random(), 2) * (ci === 0 ? 2.1 : 1.6),
                tw: Math.random() * TAU, tws: 0.6 + Math.random() * 1.8,
                bright: (ci === 0 ? 0.55 : 0.4) + Math.random() * 0.5,
                life: lifeOf(ci),
                j1: Math.random() * 2 - 1, j2: Math.random() * 2 - 1
            });
        }

        // ── Star-forming ring: annulus of young blue stars (M31's signature) ──
        ring = [];
        const ringCount = Math.round(count * 0.3);
        for (let i = 0; i < ringCount; i++) {
            const r = rRing + (Math.random() - 0.5) * maxR * 0.1;
            ring.push({
                r, theta: Math.random() * TAU,
                spr: starSprite(Math.random() < 0.7 ? diskCols[0] : diskCols[2]),
                size: 0.5 + Math.pow(Math.random(), 2) * 1.8,
                tw: Math.random() * TAU, tws: 0.7 + Math.random() * 1.8,
                bright: 0.5 + Math.random() * 0.5,
                life: lifeOf(0),                    // young and blue - the first to go
                j1: Math.random() * 2 - 1, j2: Math.random() * 2 - 1
            });
        }

        // ── Central bulge: large bright spheroid of old golden stars ──
        bulge = [];
        const bcount = Math.round(count * 0.7);
        for (let i = 0; i < bcount; i++) {
            bulge.push({
                r: Math.pow(Math.random(), 2.0) * maxR * 0.32, theta: Math.random() * TAU,
                spr: starSprite(bulgeCols[Math.floor(Math.random() * bulgeCols.length)]),
                size: 0.5 + Math.pow(Math.random(), 2) * 1.6,
                tw: Math.random() * TAU, tws: 0.4 + Math.random() * 1.4,
                bright: 0.45 + Math.random() * 0.5,
                life: lifeOf(3),                    // old and golden - the last to go
                j1: Math.random() * 2 - 1
            });
        }
        starCount = count + ringCount + bcount;

        // ── H II regions: small pink star-forming knots, concentrated on the ring ──
        hii = [];
        for (let i = 0; i < 18; i++) {
            const onRing = i % 2 === 0;
            const r = onRing ? rRing + (Math.random() - 0.5) * maxR * 0.08
                : minR + (0.35 + Math.random() * 0.5) * (maxR - minR);
            const arm = i % arms;
            const theta = onRing ? Math.random() * TAU
                : arm * (TAU / arms) + Math.log(r / minR) * wind + (Math.random() - 0.5) * 0.25;
            hii.push({ r, theta, rad: maxR * (0.005 + Math.random() * 0.01), a: 0.22 + Math.random() * 0.26, tw: Math.random() * TAU, tws: 0.5 + Math.random() });
        }

        // ── Faint nebulosity (gas glow) ──
        nebulae = [];
        for (let i = 0; i < 6; i++) {
            const r = minR + Math.random() * (maxR - minR) * 0.9;
            const arm = i % arms;
            const theta = arm * (TAU / arms) + Math.log(r / minR) * wind + (Math.random() - 0.5) * 0.6;
            const ncol = nebCols[i % nebCols.length];
            nebulae.push({
                r, theta, rad: maxR * (0.14 + Math.random() * 0.18), a: 0.04 + Math.random() * 0.045,
                spr: glowSprite("neb:" + ncol.join(","), [
                    [0, "rgba(" + ncol[0] + "," + ncol[1] + "," + ncol[2] + ",1)"],
                    [1, "rgba(" + ncol[0] + "," + ncol[1] + "," + ncol[2] + ",0)"]
                ], 128)
            });
        }

        // ── Companion galaxies, resolved into star swarms ──
        //  M32 - compact elliptical: small, dense, sharply concentrated old stars
        //  M110 - dwarf elliptical: larger, diffuse, elongated, a few blue young stars
        const mkCompanion = (dx, dy, type) => {
            const isM32 = type === "M32";
            const rad = (isM32 ? 0.075 : 0.13) * maxR;
            const flat = isM32 ? 0.82 : 0.55;
            const ang = isM32 ? 0.5 : 0.9;
            const conc = isM32 ? 2.3 : 1.4;        // higher = more centrally concentrated
            const n = isM32 ? 140 : 175;
            // Accurate palettes - M32: warm old metal-rich stars (no young pop.);
            // M110: old stars plus a few blue/pink young ones (rare recent star formation)
            const m32Cols = [[255, 240, 214], [255, 222, 172], [255, 204, 146], [255, 184, 130], [255, 162, 120]];
            const m110Cols = [[255, 232, 198], [255, 214, 170], [255, 196, 150], [190, 212, 255], [150, 186, 255], [255, 168, 192]];
            const stars = [];
            for (let i = 0; i < n; i++) {
                const r = Math.pow(Math.random(), conc) * rad;
                const a = Math.random() * TAU;
                let col;
                if (isM32) col = m32Cols[Math.floor(Math.random() * m32Cols.length)];
                else col = (Math.random() < 0.18 && r < rad * 0.45)
                    ? m110Cols[3 + Math.floor(Math.random() * 3)]     // young blue/pink, central only
                    : m110Cols[Math.floor(Math.random() * 3)];        // old golden
                stars.push({ r, a, spr: starSprite(col), size: 0.4 + Math.pow(Math.random(), 2) * (isM32 ? 1.5 : 1.2), tw: Math.random() * TAU, tws: 0.4 + Math.random() * 1.2, bright: 0.4 + Math.random() * 0.5 });
            }
            // M110's characteristic dark dust patches near the centre
            const dust = [];
            if (!isM32) {
                for (let i = 0; i < 3; i++) {
                    dust.push({ dx: (Math.random() - 0.5) * rad * 0.9, dy: (Math.random() - 0.5) * rad * 0.6, r: rad * (0.18 + Math.random() * 0.16), a: 0.18 + Math.random() * 0.14 });
                }
            }
            return { dx, dy, type, rad, flat, ang, glow: isM32 ? 0.5 : 0.32, stars, dust, rotSpeed: isM32 ? 0.05 : 0.028, sway: Math.random() * TAU, swayAmp: isM32 ? 0.012 : 0.02 };
        };
        companions = [mkCompanion(0.30, 0.26, "M32"), mkCompanion(-0.34, -0.33, "M110")];

        // ── Distant field stars ──
        field = [];
        const fcount = Math.round((w * h) / 4500 * PERF.density);
        for (let i = 0; i < fcount; i++) {
            field.push({ x: Math.random() * w, y: Math.random() * h, s: Math.random() * 1.1, tw: Math.random() * TAU, tws: 0.5 + Math.random() * 2 });
        }

        // ── Background galaxies - far outside the Local Group, and therefore
        //    not bound to it. Dark energy carries them off: on the timeline
        //    they redshift and vanish through the cosmic horizon. ──
        distant = [];
        const dR = Math.min(w, h);
        for (let i = 0; i < 7; i++) {
            const a = Math.random() * TAU, rr = dR * (0.4 + Math.random() * 0.18);
            distant.push({
                x: w / 2 + Math.cos(a) * rr, y: h / 2 + Math.sin(a) * rr * 0.9,
                rad: dR * (0.012 + Math.random() * 0.02), ang: Math.random() * TAU,
                flat: 0.28 + Math.random() * 0.45, a: 0.1 + Math.random() * 0.11
            });
        }

        // ── The Milky Way, waiting in the wings: a smaller, bluer, more
        //    face-on spiral the collision timeline flies in from the lower
        //    left. Completely invisible at T+0, so the default scene is
        //    exactly the untouched Andromeda. ──
        mw = [];
        const mwCount = Math.round(count * 0.5);
        const mwArms = 4, mwWind = 2.6, mwMaxR = maxR * 0.5, mwMinR = maxR * 0.03;
        for (let i = 0; i < mwCount; i++) {
            const rr = Math.pow(Math.random(), 0.55);
            const r = mwMinR + rr * (mwMaxR - mwMinR);
            const arm = Math.floor(Math.random() * mwArms);
            const theta = arm * (TAU / mwArms) + Math.log(r / mwMinR) * mwWind + (Math.random() - 0.5) * (0.4 + 0.8 * rr);
            const ci = Math.random() < 0.45 ? 0 : (Math.random() < 0.6 ? 1 : 2);
            mw.push({
                r, theta, spr: starSprite(diskCols[ci]),
                size: 0.4 + Math.pow(Math.random(), 2) * 1.5,
                tw: Math.random() * TAU, tws: 0.6 + Math.random() * 1.6,
                bright: 0.4 + Math.random() * 0.5,
                j1: Math.random() * 2 - 1, j2: Math.random() * 2 - 1
            });
        }

        // ── Pre-rendered deep-space backdrop (a per-frame full-screen radial
        //    gradient is one of the most expensive Canvas-2D operations) ──
        bgCanvas = document.createElement("canvas");
        bgCanvas.width = w; bgCanvas.height = h;
        const bctx = bgCanvas.getContext("2d");
        const bg = bctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.75);
        bg.addColorStop(0, "#100a14"); bg.addColorStop(0.5, "#070311"); bg.addColorStop(1, "#02010a");
        bctx.fillStyle = bg; bctx.fillRect(0, 0, w, h);
    }

    // Fixed-palette glows, baked once and stamped every frame
    const haloSpr = glowSprite("m31-halo", [
        [0, "rgba(255,224,176,1)"], [0.45, "rgba(255,188,128,0.36)"], [1, "rgba(170,115,90,0)"]
    ], 256);
    const bulgeSpr = glowSprite("m31-bulge", [
        [0, "rgba(255,243,212,1)"], [0.22, "rgba(255,224,165,0.73)"], [0.5, "rgba(255,190,120,0.35)"],
        [0.78, "rgba(255,150,95,0.12)"], [1, "rgba(180,90,80,0)"]
    ], 256);
    const bloomSpr = glowSprite("m31-bloom", [
        [0, "rgba(255,250,232,1)"], [1, "rgba(255,240,200,0)"]
    ], 128);
    const compGlowSpr = glowSprite("comp-glow", [
        [0, "rgba(255,224,180,1)"], [0.5, "rgba(255,200,150,0.44)"], [1, "rgba(255,190,140,0)"]
    ], 128);
    const nucleusSpr = glowSprite("comp-nucleus", [
        [0, "rgba(255,243,212,1)"], [1, "rgba(255,224,180,0)"]
    ], 64);
    const dustSpr = glowSprite("comp-dust", [
        [0, "rgba(16,8,10,1)"], [1, "rgba(16,8,10,0)"]
    ], 64);
    const hiiSpr = glowSprite("hii", [
        [0, "rgba(255,160,205,0.7)"], [0.55, "rgba(255,90,160,0.28)"], [1, "rgba(255,60,130,0)"]
    ], 64);
    const p1Spr = glowSprite("m31-p1", [
        [0, "rgba(255,236,200,1)"], [1, "rgba(255,236,200,0)"]
    ], 32);
    const novaSpr = glowSprite("nova", [
        [0, "rgba(215,232,255,0.95)"], [0.3, "rgba(150,190,255,0.42)"], [1, "rgba(120,160,255,0)"]
    ], 64);
    const meteorSpr = starSprite([224, 236, 255]);
    // Deep-time additions: distant galaxies before and after their redshift,
    // the cooling remnants that outlive every star, and the faint Hawking
    // glow of the one black hole left at the end.
    const farSpr = glowSprite("far-galaxy", [
        [0, "rgba(236,240,255,0.95)"], [0.35, "rgba(190,206,255,0.4)"], [1, "rgba(150,175,255,0)"]
    ], 64);
    const farRedSpr = glowSprite("far-galaxy-z", [
        [0, "rgba(255,150,110,0.9)"], [0.35, "rgba(200,80,70,0.34)"], [1, "rgba(140,40,50,0)"]
    ], 64);
    const remnantSpr = starSprite([206, 224, 255]);
    const hawkSpr = glowSprite("hawking", [
        [0, "rgba(214,196,255,0.8)"], [0.32, "rgba(150,120,240,0.26)"], [1, "rgba(90,70,190,0)"]
    ], 128);

    // The scene is built on Projects' first activation, so this listener is
    // registered while that tabchange is still dispatching and never hears it.
    // Seed the warp directly when we are already on Projects, so the very first
    // arrival gets the same streak-in as every later one.
    let warpStart = document.body.dataset.activeTab === "galaxy" ? performance.now() : -1;
    window.addEventListener("portfolio:tabchange", (e) => {
        if (e.detail && e.detail.tab === "galaxy") warpStart = performance.now();
    });

    /* ── Collision timeline ──────────────────────────────────────────────
       A scrubber over the entire future of the Local Group, not just the
       collision. The slider is warped in three pieces so the merger itself
       keeps real resolution while the far end still reaches the evaporation
       of the last black hole:
         u ≤ 0.42   linear       0 → 12 Gyr        (approach, passages, merger)
         u ≤ 0.78   logarithmic  12 Gyr → 10¹⁵ yr  (isolation, the stars dying)
         u ≤ 1.00   logarithmic  10¹⁵ → 10¹⁰⁰ yr   (degenerate, black-hole, dark)
       Orbit and merger times: van der Marel et al. (2012). Black-hole
       coalescence: Schiavi et al. (2020). The odds the collision happens at
       all: Sawala et al. (2025). Everything past 12 Gyr: Adams & Laughlin
       (1997) and Loeb (2002). ── */
    const T_KNEE = 1.2e10;                       // years where linear hands over to log
    const LG_KNEE = Math.log10(T_KNEE);          // ≈ 10.079
    function tAt(u) {
        if (u <= 0.42) return (u / 0.42) * T_KNEE;
        if (u <= 0.78) return Math.pow(10, LG_KNEE + ((u - 0.42) / 0.36) * (15 - LG_KNEE));
        return Math.pow(10, 15 + ((u - 0.78) / 0.22) * 85);
    }

    const SUPS = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
    const supStr = (n) => String(n).split("").map((c) => SUPS[c] || c).join("");
    function tLabel(T) {
        if (T < 1e9) return "T + " + Math.round(T / 1e6) + " Myr";
        if (T < 1e12) return "T + " + (T / 1e9).toFixed(T < 1e11 ? 2 : 1) + " Gyr";
        if (T < 1e15) return "T + " + (T / 1e12).toFixed(1) + " Tyr";
        let e = Math.floor(Math.log10(T)), m = Math.round(T / Math.pow(10, e));
        if (m >= 10) { m = 1; e += 1; }               // 10 × 10⁹⁹ is 10¹⁰⁰
        return "T + " + (m === 1 ? "" : m + " × ") + "10" + supStr(e) + " yr";
    }

    // Each entry holds the time it runs up to (years), the headline, and the
    // detail line beneath it.
    const MERGER_STAGES = [
        [1.5e8, "Today - Andromeda is 2.5 million light-years out, closing at 110 km/s.",
            "Its sideways drift is what decides the outcome, and even Gaia measures that to only a few tens of km/s."],
        [2.0e9, "Approach - the gap narrows as gravity beats the expansion of space.",
            "On the newest Gaia and Hubble data the collision is not certain: about a 2% chance in the next 5 billion years, and roughly 50/50 within 10."],
        [3.4e9, "The halos touch - the dark-matter envelopes overlap and begin dragging on each other.",
            "Each halo runs out about a million light-years, so the two galaxies feel one another long before the disks meet."],
        [4.4e9, "First passage - the disks sweep past at about 31 kpc, 3.87 billion years from now.",
            "Tides raise long tails and bridges of stars. In 41% of the simulated orbits it is a direct hit inside 25 kpc."],
        [5.2e9, "Between passes - the pair swings apart, trailing streams of stars and gas.",
            "The Sun leaves the main sequence around now and swells into a red giant; Earth's oceans are long gone."],
        [5.86e9, "Second passage - dynamical friction has drained the orbit and they fall back together.",
            "Triangulum (M33) is drawn in too - most likely into orbit around the remnant, with a 9% chance of hitting the Milky Way first."],
        [6.6e9, "Coalescence - the two disks dissolve into one swarm, 5.86 billion years from now.",
            "Shocked gas ignites a starburst and feeds both nuclei. The ordered spiral pattern is gone for good."],
        [7.4e9, "The black holes merge - Sagittarius A* and M31's 140-million-sun hole spiral in and coalesce.",
            "Within about 17 million years of the galaxies merging, in a burst of gravitational waves."],
        [1.0e10, "Quenched - the gas is spent or blown out and star formation shuts down.",
            "The Sun is a cooling white dwarf by roughly 8 billion years from now. Every massive blue star has already died."],
        [3.0e10, "Milkomeda - a relaxed golden elliptical, red and dead.",
            "One smooth spheroid of old stars, with M32, M110 and M33 digested into its halo."],
        [1.5e11, "Island universe - the Local Group has finished collapsing into this one galaxy.",
            "Everything outside it is carried off by dark energy faster than its light can close the gap."],
        [1.0e13, "Extragalactic astronomy ends - the last outside galaxies cross the cosmic horizon.",
            "Within about 100 billion years nothing beyond Milkomeda is observable, and the microwave background redshifts away with them."],
        [1.0e14, "Late twilight - only the slowest red dwarfs are still burning.",
            "The smallest stars fuse for some ten trillion years, and there is no gas left to make new ones."],
        [1.0e15, "The last star goes out - the Stelliferous Era ends at about 10¹⁴ years.",
            "The galaxy now shines only by the residual heat of white dwarfs, neutron stars and black holes."],
        [1.0e20, "Degenerate Era - dead remnants drifting in the dark.",
            "Passing stars have stripped most planets from their orbits; the sky is lit by nothing but cooling embers."],
        [1.0e40, "The galaxy comes apart - encounters fling most remnants into intergalactic space.",
            "The rest spiral into the central black hole as gravitational radiation drains their orbits."],
        [1.0e92, "Black Hole Era - if protons decay, even the dead stars have evaporated with them.",
            "Nothing is left but black holes and a thin haze of particles. Stellar-mass holes go first, around 10⁶⁷ years."],
        [1.0e96, "The last black hole evaporates - about 10⁹² years for a 150-million-sun hole.",
            "Hawking radiation finishes what gravity started, in a final flicker after an unimaginable wait."],
        [Infinity, "The Dark Era - cold, empty, and expanding forever.",
            "This is where every current model of the far future stops. Everything above is one plausible reading of the physics we have."]
    ];

    let mergerT = 0, mergerTarget = 0;
    const mSlider = document.getElementById("merger-slider");
    const mClock = document.getElementById("merger-clock");
    const mStage = document.getElementById("merger-stage");
    const mNote = document.getElementById("merger-note");
    function mergerUI() {
        if (!mClock) return;
        const T = tAt(mergerTarget);
        mClock.textContent = tLabel(T);
        for (const [top, head, note] of MERGER_STAGES) {
            if (T < top) {
                if (mStage) mStage.textContent = head;
                if (mNote) mNote.textContent = note;
                break;
            }
        }
    }
    if (mSlider) {
        mSlider.addEventListener("input", () => {
            mergerTarget = mSlider.value / 1000;
            mergerUI();
            window.dispatchEvent(new CustomEvent("portfolio:interacted", { detail: { scene: "galaxy" } }));
        });
        mergerUI();
    }

    // ── Shape of the future, all keyed on time-from-now ──
    const smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
    const ramp = (v, a, b) => smooth((v - a) / (b - a));
    const bell = (v, c, wd) => Math.exp(-((v - c) / wd) * ((v - c) / wd));

    // Separation of the two galaxies in units of today's 770 kpc, keyframed
    // from the orbit integration of van der Marel et al. (2012): pericentre
    // of 31 kpc at 3.87 Gyr, a wide swing back out, a second pass, and the
    // merger at 5.86 Gyr. Angle sweeps fastest through each pericentre.
    const SEP_KEYS = [[0, 1], [1, 0.88], [2, 0.71], [3, 0.45], [3.5, 0.24], [3.87, 0.04],
        [4.3, 0.21], [4.7, 0.3], [5.1, 0.22], [5.45, 0.05], [5.65, 0.12], [5.86, 0]];
    const ANG_KEYS = [[0, 0], [3.4, -0.5], [3.87, -1.9], [4.4, -3.0], [5.1, -3.4],
        [5.45, -4.9], [5.86, -6.0], [12, -6.6]];
    function keyed(tab, x) {
        if (x <= tab[0][0]) return tab[0][1];
        for (let i = 1; i < tab.length; i++) {
            if (x <= tab[i][0]) {
                const a = tab[i - 1], b = tab[i];
                return a[1] + (b[1] - a[1]) * smooth((x - a[0]) / (b[0] - a[0]));
            }
        }
        return tab[tab.length - 1][1];
    }

    // Cinematic extras: pointer parallax, shooting stars, the odd supernova
    const par = { x: 0, y: 0, tx: 0, ty: 0 };
    window.addEventListener("pointermove", (e) => {
        par.tx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
        par.ty = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
    });
    let meteors = [], nextMeteor = 4;
    let novae = [], nextNova = 14;

    const incDisk = 0.26, incBulge = 0.55;   // ~77° inclined, like Andromeda
    const posAngle = -0.6;                    // major-axis tilt (diagonal ellipse)
    const cosPA = Math.cos(posAngle), sinPA = Math.sin(posAngle);

    // Camera state cached each frame so the click handler can find which
    // disk star sits under the pointer (the projection lives inside draw).
    let camX = 0, camY = 0, camScale = 1, camRot = 0;

    // Click to light a supernova - detonates the disk star nearest the click,
    // so the blast is a real member of the disk and rotates with the pattern.
    window.addEventListener("click", (e) => {
        if (document.body.dataset.activeTab !== "galaxy") return;
        if (e.target.closest("a, button, .telemetry-card, .equation-card, .project-card, .scroll-cue, input")) return;
        if (!disk.length) return;
        let best = null, bestD = Infinity;
        for (const s of disk) {
            const a = s.theta + camRot;
            const px = Math.cos(a) * s.r, py = Math.sin(a) * s.r * incDisk;
            const sx = camX + (px * cosPA - py * sinPA) * camScale;
            const sy = camY + (px * sinPA + py * cosPA) * camScale;
            const d = (sx - e.clientX) * (sx - e.clientX) + (sy - e.clientY) * (sy - e.clientY);
            if (d < bestD) { bestD = d; best = s; }
        }
        if (!best) return;
        if (novae.length >= 3) novae.shift();
        novae.push({ s: best, born: performance.now() / 1000 });
        window.dispatchEvent(new CustomEvent("portfolio:interacted", { detail: { scene: "galaxy" } }));
    });
    let last = 0;
    function draw(now) {
        requestAnimationFrame(draw);
        if (now - last < PERF.frame) return;
        last = now;
        if (document.body.dataset.activeTab !== "galaxy" || document.hidden) return;

        const cw = canvas.clientWidth, ch = canvas.clientHeight;
        if (!cw || !ch) return;
        const bw = Math.round(cw * dprMax), bh = Math.round(ch * dprMax);
        if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
        if (cw !== W || ch !== H || disk.length === 0) build(cw, ch);
        ctx.setTransform(dprMax, 0, 0, dprMax, 0, 0);

        const t = now / 1000, rot = t * patternSpeed;

        // Camera: pointer parallax + a slow breathing zoom give the still
        // scene a gentle, cinematic drift
        par.x += (par.tx - par.x) * 0.05;
        par.y += (par.ty - par.y) * 0.05;
        const cx = cw / 2 - par.x * 26, cy = ch / 2 - par.y * 18;

        // publish live state for the galaxy telemetry readout
        window.__galaxyState = { rot: ((rot % TAU) + TAU) % TAU, rotations: rot / TAU, stars: starCount, arms: arms, novae: novae.length, merger: mergerTarget, epoch: tAt(mergerTarget) };

        // Hyperspace warp-in: zoom + radial streaks settling into the galaxy
        let scale = 1, streak = 0, fade = 1;
        if (warpStart >= 0) {
            const wp = Math.min(1, (now - warpStart) / 1100);
            const e = 1 - Math.pow(1 - wp, 3);             // easeOutCubic
            scale = 1 + (1 - e) * 2.2;
            streak = (1 - e) * 70;
            fade = Math.min(1, 0.2 + e);
            if (wp >= 1) warpStart = -1;
        }
        scale *= 1 + 0.018 * Math.sin(t * 0.045);
        camX = cx; camY = cy; camScale = scale; camRot = rot;

        // ── Where on the timeline we are, and what that does to the scene.
        // The scrubbed position eases toward the slider, then everything below
        // is derived from the epoch it lands on rather than from the slider,
        // so each effect fires at its real date. ──
        mergerT += (mergerTarget - mergerT) * 0.06;
        const T = tAt(mergerT);                       // years from now
        const Gyr = T / 1e9, lg = Math.log10(Math.max(T, 1));

        // Merger: `tide` spikes at each pericentre and shreds the disks;
        // `coal` takes over late and melts everything into the relic.
        const tide = Math.min(1,
            (bell(Gyr, 3.87, 0.5) + 0.85 * bell(Gyr, 5.45, 0.42)
                + 0.28 * ramp(Gyr, 3.2, 4.2)) * (1 - ramp(Gyr, 6.0, 7.2)));
        const coal = ramp(Gyr, 5.0, 6.8);
        const survive = 1 - coal * 0.92;              // what is left of the old disks
        const burst = bell(Gyr, 5.9, 0.4);            // merger-driven starburst
        const gw = bell(Gyr, 5.95, 0.13);             // the black holes coalescing

        // Deep time: stars burn out in colour order once nothing replaces
        // them (quenching first, then the long attrition out to ~10¹⁴ yr),
        // the remnants cool and scatter, and a single black hole is left.
        const attrition = Math.min(1, 0.42 * ramp(Gyr, 6.0, 10) + 0.58 * ramp(lg, 12, 14));
        const starlight = 1 - ramp(lg, 12.5, 14);     // ordinary starlight, dying out
        const remA = ramp(lg, 13.3, 14.2) * (1 - ramp(lg, 15.5, 19.5));
        const scatterOut = ramp(lg, 15, 20);          // remnants flung out of the galaxy
        const isolate = ramp(lg, 10.3, 11.2);         // the rest of the universe leaving
        const bhA = ramp(lg, 13.8, 15.2) * (1 - ramp(lg, 90, 92.5));
        const emptied = ramp(lg, 13, 15.5);           // the sky itself going dark

        // Inclined-disk projection: tilt by inclination, then rotate major axis
        const proj = (r, a, incl) => {
            const px = Math.cos(a) * r, py = Math.sin(a) * r * incl;
            return [cx + (px * cosPA - py * sinPA) * scale, cy + (px * sinPA + py * cosPA) * scale];
        };

        // Opaque deep-space base (covers the black-hole canvas behind the panel)
        ctx.drawImage(bgCanvas, 0, 0, cw, ch);
        // ...which itself fades toward flat black as the universe empties out
        if (emptied > 0.005) {
            ctx.fillStyle = "rgba(0,0,0," + (emptied * 0.88) + ")";
            ctx.fillRect(0, 0, cw, ch);
        }

        ctx.globalCompositeOperation = "lighter";

        // Distant field stars (fixed, twinkling, barely parallaxed - depth);
        // they burn out on the same schedule as the rest of the sky
        ctx.fillStyle = "rgba(220,224,255,1)";
        const fpx = par.x * 6, fpy = par.y * 4;
        for (const f of field) {
            const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * f.tws + f.tw));
            ctx.globalAlpha = 0.32 * tw * fade * starlight;
            ctx.fillRect(f.x - fpx, f.y - fpy, f.s, f.s);
        }
        ctx.globalAlpha = 1;

        // Background galaxies outside the Local Group. Dark energy accelerates
        // them away: they redshift out of the visible and are gone through the
        // cosmic event horizon within ~100 Gyr (Loeb 2002).
        if (isolate < 0.995) {
            const zA = (1 - isolate) * fade;
            for (const g of distant) {
                ctx.save();
                ctx.translate(g.x - fpx * 1.4, g.y - fpy * 1.4);
                ctx.rotate(g.ang); ctx.scale(1, g.flat);
                stampSprite(ctx, farSpr, 0, 0, g.rad * 2.6, g.a * zA * (1 - isolate));
                stampSprite(ctx, farRedSpr, 0, 0, g.rad * 2.6 * (1 + isolate * 0.5), g.a * zA * isolate * 1.6);
                ctx.restore();
            }
            ctx.globalAlpha = 1;
        }

        // Shooting stars - brief meteor streaks with a bright head
        if (t > nextMeteor) {
            nextMeteor = t + 5 + Math.random() * 8;
            const goingRight = Math.random() < 0.5;
            meteors.push({
                x: Math.random() * cw, y: Math.random() * ch * 0.45,
                a: (goingRight ? 0 : Math.PI) + (goingRight ? 1 : -1) * (0.35 + Math.random() * 0.5),
                v: (0.55 + Math.random() * 0.5) * Math.max(cw, ch),
                born: t, life: 0.7 + Math.random() * 0.5
            });
        }
        if (meteors.length) {
            meteors = meteors.filter((m) => t - m.born < m.life);
            ctx.lineCap = "round";
            for (const m of meteors) {
                const age = (t - m.born) / m.life;
                const d = m.v * (t - m.born);
                const hx = m.x + Math.cos(m.a) * d, hy = m.y + Math.sin(m.a) * d;
                const tail = 80 + m.v * 0.12;
                const tx2 = hx - Math.cos(m.a) * tail, ty2 = hy - Math.sin(m.a) * tail;
                const al = Math.sin(Math.PI * age) * 0.8 * fade * starlight;
                const grad = ctx.createLinearGradient(tx2, ty2, hx, hy);
                grad.addColorStop(0, "rgba(190,214,255,0)");
                grad.addColorStop(1, "rgba(238,246,255," + al + ")");
                ctx.strokeStyle = grad; ctx.lineWidth = 1.6;
                ctx.beginPath(); ctx.moveTo(tx2, ty2); ctx.lineTo(hx, hy); ctx.stroke();
                stampSprite(ctx, meteorSpr, hx, hy, 10, al);
            }
            ctx.lineCap = "butt";
            ctx.globalAlpha = 1;
        }

        // The incoming Milky Way, on the orbit of van der Marel et al. (2012):
        // it falls in from the lower left, whips through a 31 kpc pericentre
        // at 3.87 Gyr, swings back out, passes a second time, and merges at
        // 5.86 Gyr. Angle sweeps fastest through each close pass, and the same
        // tides that shred M31 shred it.
        const sep = keyed(SEP_KEYS, Gyr);             // in units of today's 770 kpc
        const orb = keyed(ANG_KEYS, Gyr) + 2.5;       // 2.5 rad puts today's M31 low-left
        const tphi = orb;                             // direction of the tidal pull
        if (mw.length) {
            // How far off-centre the Milky Way sits at today's separation.
            // Keyed to the galaxy rather than to the viewport: `sep` is in units
            // of the real 770 kpc, so the approach has to stay in proportion to
            // the disks it is closing on, or shrinking Andromeda would leave the
            // two of them drifting toward each other across an empty screen.
            // 1.7 is the ratio the old viewport-based figure worked out to at
            // 16:9, so the merger keeps the framing it was tuned with - and now
            // holds it in portrait too, where it used to start much further out.
            const d0 = maxR * 1.7;
            const mwcx = cx + Math.cos(orb) * sep * d0, mwcy = cy + Math.sin(orb) * sep * d0 * 0.62;
            const grow = 1.3 - 0.62 * sep;            // closer reads bigger
            const mwRot = t * 0.06;
            const mwA = ramp(Gyr, 0.05, 0.55) * (1 - coal) * fade;
            const cB = Math.cos(0.45), sB = Math.sin(0.45);
            if (mwA > 0.01) {
                for (const s of mw) {
                    let r = s.r * grow, th = s.theta + mwRot;
                    if (tide > 0.004) {
                        // m = 2 tidal mode: M31 lies back along the orbit, so the
                        // disk stretches along that axis - a bridge toward it and
                        // a tail out the far side - plus a shear that trails them.
                        const rr = s.r / (maxR * 0.5), ph = 2 * (th - (tphi + Math.PI));
                        r *= 1 + tide * (0.85 * rr * rr * Math.cos(ph) + s.j1 * 0.34 * rr);
                        th -= tide * (0.4 * rr * Math.sin(ph) - s.j2 * 0.42 * rr);
                    }
                    const px = Math.cos(th) * r, py = Math.sin(th) * r * 0.52;
                    const x = mwcx + (px * cB - py * sB) * scale, y = mwcy + (px * sB + py * cB) * scale;
                    const tw2 = Math.min(1, s.bright * (0.6 + 0.4 * Math.sin(t * s.tws + s.tw)));
                    stampSprite(ctx, s.spr, x, y, s.size * 4.4, tw2 * mwA);
                }
                ctx.globalAlpha = 1;
                stampSprite(ctx, nucleusSpr, mwcx, mwcy, maxR * 0.09 * grow * scale * 2, 0.7 * mwA);
                ctx.globalAlpha = 1;
            }
        }

        // Companion galaxies - M32 & M110, resolved into swarms of old stars,
        // each with a soft diffuse glow, a bright nucleus, and a slow orbital
        // sway; they too are swallowed as the merger completes
        const compFade = fade * (1 - coal) * (1 - ramp(lg, 12, 13.8));
        for (const c of companions) {
            const swayA = c.sway + t * 0.03;
            const ccx = cx + (c.dx * maxR + Math.cos(swayA) * c.swayAmp * maxR) * scale;
            const ccy = cy + (c.dy * maxR + Math.sin(swayA) * c.swayAmp * maxR) * scale;
            const ca = Math.cos(c.ang), sa = Math.sin(c.ang), rad = c.rad * scale;

            // diffuse elliptical glow
            ctx.save();
            ctx.translate(ccx, ccy); ctx.rotate(c.ang); ctx.scale(1, c.flat);
            stampSprite(ctx, compGlowSpr, 0, 0, rad * 3.4, c.glow * compFade);
            ctx.restore();

            // resolved member stars (twinkling + slow internal rotation)
            const spin = t * c.rotSpeed;
            for (const s of c.stars) {
                const aa = s.a + spin;
                const px = Math.cos(aa) * s.r, py = Math.sin(aa) * s.r * c.flat;
                const x = ccx + (px * ca - py * sa) * scale, y = ccy + (px * sa + py * ca) * scale;
                const tw = Math.min(1, s.bright * (0.6 + 0.4 * Math.sin(t * s.tws + s.tw)));
                stampSprite(ctx, s.spr, x, y, s.size * 4.4, tw * compFade);
            }
            ctx.globalAlpha = 1;

            // bright nucleus
            const nr = c.rad * (c.type === "M32" ? 0.4 : 0.3) * scale;
            stampSprite(ctx, nucleusSpr, ccx, ccy, nr * 2, (c.type === "M32" ? 0.85 : 0.5) * compFade);
            ctx.globalAlpha = 1;

            // M110 dust patches - extinction drawn over its stars
            if (c.dust && c.dust.length) {
                ctx.globalCompositeOperation = "source-over";
                for (const d of c.dust) {
                    const dxr = d.dx * Math.cos(spin) - d.dy * Math.sin(spin);
                    const dyr = (d.dx * Math.sin(spin) + d.dy * Math.cos(spin)) * c.flat;
                    const x = ccx + (dxr * ca - dyr * sa) * scale, y = ccy + (dxr * sa + dyr * ca) * scale;
                    stampSprite(ctx, dustSpr, x, y, d.r * 2 * scale, d.a * compFade);
                }
                ctx.globalAlpha = 1;
                ctx.globalCompositeOperation = "lighter";
            }
        }

        // Nebulosity (gas glow) - the gas is stripped early in the merger
        for (const n of nebulae) {
            const [x, y] = proj(n.r, n.theta + rot, incDisk);
            stampSprite(ctx, n.spr, x, y, n.rad * 2 * scale, n.a * fade * survive);
        }
        ctx.globalAlpha = 1;

        // Extended stellar halo - faint diffuse golden light enveloping the
        // disk; the merger pumps stars into it, so it swells and rounds out,
        // and it dies away with the last stars that light it
        ctx.save();
        ctx.translate(cx, cy); ctx.rotate(posAngle);
        ctx.scale(1, (incBulge + 0.12) + (0.9 - incBulge - 0.12) * coal);
        const haloR = Math.min(cw, ch) * 0.52 * scale * (1 + coal * 0.8);
        stampSprite(ctx, haloSpr, 0, 0, haloR * 2, (0.14 + coal * 0.2) * fade * starlight);
        ctx.restore();
        ctx.globalAlpha = 1;

        // Central bulge - large golden spheroid of old stars. Coalescence
        // puffs it up and rounds it off: this swarm IS the relic elliptical.
        const bIncl = incBulge + (0.9 - incBulge) * coal;
        for (const s of bulge) {
            if (s.life <= attrition) continue;
            const [x, y] = proj(s.r * (1 + coal * (1.9 + s.j1 * 0.6)), s.theta + rot, bIncl);
            const tw = Math.min(1, s.bright * (0.65 + 0.35 * Math.sin(t * s.tws + s.tw)));
            stampSprite(ctx, s.spr, x, y, s.size * 4.4, tw * fade);
        }
        ctx.globalAlpha = 1;

        // Bulge glow - big, golden, inclined ellipse with a soft luminous bloom
        const coreR = Math.min(cw, ch) * 0.2 * scale * (1 + coal * 1.5);
        ctx.save();
        ctx.translate(cx, cy); ctx.rotate(posAngle); ctx.scale(1, bIncl);
        stampSprite(ctx, bulgeSpr, 0, 0, coreR * 2, 0.98 * fade * starlight);
        stampSprite(ctx, bloomSpr, 0, 0, coreR * 0.84, 0.9 * fade * starlight);
        ctx.restore();
        ctx.globalAlpha = 1;

        // Disk / arm stars (streaked during warp, points otherwise); the
        // tide flings them along per-star offsets, then coalescence fades
        // what remains of the ordered disk into the swarm
        for (const s of disk) {
            if (s.life <= attrition) continue;        // this one has burned out
            let sr = s.r, sth = s.theta + rot;
            if (tide > 0.004) {
                // m = 2 tidal mode along the line to the Milky Way: the disk is
                // pulled out on both sides of that axis and squeezed across it,
                // which is what raises the classic tail-and-bridge pair.
                const rr = s.r / maxR, ph = 2 * (sth - tphi);
                sr *= 1 + tide * (0.8 * rr * rr * Math.cos(ph) + s.j1 * 0.28 * rr);
                sth -= tide * (0.34 * rr * Math.sin(ph) - s.j2 * 0.38 * rr);
            }
            const [x, y] = proj(sr, sth, incDisk);
            const tw = Math.min(1, s.bright * (0.6 + 0.4 * Math.sin(t * s.tws + s.tw))) * survive;
            if (streak > 1) {
                const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1;
                ctx.globalAlpha = 1;
                ctx.strokeStyle = "rgba(" + s.col[0] + "," + s.col[1] + "," + s.col[2] + "," + (tw * fade) + ")";
                ctx.lineWidth = s.size;
                ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx / d * streak, y + dy / d * streak); ctx.stroke();
            } else {
                stampSprite(ctx, s.spr, x, y, s.size * 4.4, tw * fade);
            }
        }
        ctx.globalAlpha = 1;

        // Stars go supernova - on their own every so often, and wherever the
        // visitor clicks. A hard white flash blooms out, then a spherical
        // remnant shell expands and fades back into the disk. Once the disk
        // is quenched there are no massive stars left to explode.
        const novaEra = 1 - ramp(Gyr, 6, 9.5);
        if (t > nextNova && disk.length && novae.length < 3 && novaEra > 0.02) {
            novae.push({ s: disk[(Math.random() * disk.length) | 0], born: t });
            nextNova = t + 18 + Math.random() * 22;
        }
        if (novae.length) {
            novae = novae.filter((n) => t - n.born < 6);
            for (const n of novae) {
                const age = t - n.born;
                const [x, y] = proj(n.s.r, n.s.theta + rot, incDisk);
                const rise = Math.min(1, age / 0.3);
                const decay = Math.exp(-Math.max(0, age - 0.3) * 0.85);
                const I = rise * decay * novaEra;
                stampSprite(ctx, novaSpr, x, y, 12 + age * 30, I * 0.9 * fade);
                stampSprite(ctx, meteorSpr, x, y, 5 + I * 10, I * fade);
                // remnant shell - the ejecta front, spherical so drawn circular
                if (age > 0.25) {
                    const shellR = (age - 0.25) * 26 * scale;
                    const shellA = Math.max(0, 1 - (age - 0.25) / 5.5) * 0.4 * fade * novaEra;
                    ctx.globalAlpha = 1;
                    ctx.strokeStyle = "rgba(185,210,255," + shellA + ")";
                    ctx.lineWidth = 1.5;
                    ctx.beginPath(); ctx.arc(x, y, shellR, 0, TAU); ctx.stroke();
                    ctx.strokeStyle = "rgba(255,170,190," + (shellA * 0.5) + ")";
                    ctx.lineWidth = 3.5;
                    ctx.beginPath(); ctx.arc(x, y, shellR * 0.92, 0, TAU); ctx.stroke();
                }
            }
            ctx.globalAlpha = 1;
        }

        // Soft blue glow tracing the star-forming ring (M31's signature) -
        // the ordered ring is an early casualty of the merger
        if (survive > 0.05) {
            ctx.save();
            ctx.translate(cx, cy); ctx.rotate(posAngle); ctx.scale(1, incDisk);
            ctx.strokeStyle = "rgba(150,185,255," + (0.11 * fade * survive * (1 - tide * 0.6)) + ")";
            ctx.lineWidth = maxR * 0.05 * scale;
            ctx.beginPath(); ctx.arc(0, 0, rRing * scale, 0, TAU); ctx.stroke();
            ctx.restore();
        }

        // Star-forming ring - bright young blue stars, torn loose by the tide
        for (const s of ring) {
            if (s.life <= attrition) continue;
            let sr = s.r, sth = s.theta + rot;
            if (tide > 0.004) {
                const ph = 2 * (sth - tphi);
                sr *= 1 + tide * (0.5 * Math.cos(ph) + s.j1 * 0.24);
                sth -= tide * (0.3 * Math.sin(ph) - s.j2 * 0.34);
            }
            const [x, y] = proj(sr, sth, incDisk);
            const tw = Math.min(1, s.bright * (0.6 + 0.4 * Math.sin(t * s.tws + s.tw)));
            stampSprite(ctx, s.spr, x, y, s.size * 4.4, tw * fade * survive);
        }
        ctx.globalAlpha = 1;

        // H II regions - small pink star-forming knots embedded in the disk.
        // Star formation flares through the passes and again in the merger
        // starburst as shocked gas collapses, then shuts off for good.
        const sfBoost = 1 + tide * 0.8 + burst * 1.4;
        for (const k of hii) {
            const [x, y] = proj(k.r, k.theta + rot, incDisk);
            const pulse = 0.7 + 0.3 * Math.sin(t * k.tws + k.tw);
            stampSprite(ctx, hiiSpr, x, y, k.rad * 2 * scale * sfBoost, k.a * pulse * fade * survive * sfBoost);
            stampSprite(ctx, meteorSpr, x, y, 3.2, 0.45 * pulse * fade * survive);
        }
        ctx.globalAlpha = 1;

        // The two supermassive black holes coalesce within ~17 Myr of the
        // galaxies merging (Schiavi et al. 2020), ringing spacetime on the
        // way down. Drawn in the plane of the relic, so the rings read as
        // circles seen at the same tilt as everything else.
        if (gw > 0.01) {
            ctx.save();
            ctx.translate(cx, cy); ctx.rotate(posAngle); ctx.scale(1, 0.72);
            for (let i = 0; i < 3; i++) {
                const p = (t * 0.32 + i / 3) % 1, rr = p * Math.min(cw, ch) * 0.5 * scale;
                ctx.strokeStyle = "rgba(206,220,255," + (gw * (1 - p) * 0.45) + ")";
                ctx.lineWidth = 2.4 * (1 - p * 0.6);
                ctx.beginPath(); ctx.arc(0, 0, rr, 0, TAU); ctx.stroke();
            }
            ctx.restore();
            stampSprite(ctx, novaSpr, cx, cy, 34 + 70 * gw, gw * 0.85 * fade);
            ctx.globalAlpha = 1;
        }

        // Degenerate Era - once the last red dwarfs go out at ~10¹⁴ years the
        // galaxy shines only by the residual heat of its white dwarfs and
        // neutron stars. Encounters then scatter them outward, and the ones
        // that fall inward are swallowed. Reuses every fourth bulge star as a
        // remnant, so the corpse sits where the galaxy actually was.
        if (remA > 0.005) {
            const spread = 1 + scatterOut * 3.2;
            for (let i = 0; i < bulge.length; i += 4) {
                const s = bulge[i];
                const [x, y] = proj(s.r * (2.9 + s.j1 * 0.6) * spread, s.theta + rot * 0.3, 0.9);
                const tw = 0.35 + 0.3 * Math.sin(t * s.tws * 0.4 + s.tw);
                stampSprite(ctx, remnantSpr, x, y, 2.6, tw * remA * fade);
            }
            ctx.globalAlpha = 1;
        }

        // Black Hole Era - the merged central hole, ~150 million suns, is the
        // last structure standing. It glows ever more faintly by Hawking
        // radiation and finishes evaporating at around 10⁹² years.
        if (bhA > 0.01) {
            const hr = Math.min(cw, ch) * 0.035 * scale * (1 - 0.55 * ramp(lg, 55, 92));
            stampSprite(ctx, hawkSpr, cx, cy, hr * 6, bhA * 0.5 * fade);
            ctx.globalCompositeOperation = "source-over";
            ctx.fillStyle = "rgba(0,0,0," + (bhA * 0.95) + ")";
            ctx.beginPath(); ctx.arc(cx, cy, hr, 0, TAU); ctx.fill();
            ctx.globalCompositeOperation = "lighter";
            ctx.globalAlpha = 1;
        }

        ctx.globalCompositeOperation = "source-over";

        // Double nucleus (Tremaine 1995 eccentric-disk model):
        //  P1 - bright apoapsis pile-up of old stars, offset from the hole
        //  P2 - fainter nucleus marking the black hole itself
        //  P3 - compact cluster of hot blue young stars bound to the hole
        // The merger destroys the eccentric disk that makes P1 and P3, leaving
        // one nucleus where two used to be.
        const nucA = fade * (1 - coal);
        if (nucA > 0.01) {
            const nd = maxR * 0.03 * scale;
            const p1x = cx + cosPA * nd, p1y = cy + sinPA * nd;
            // soft glow under P1
            stampSprite(ctx, p1Spr, p1x, p1y, 12, 0.5 * nucA);
            ctx.globalAlpha = 1;
            ctx.fillStyle = "rgba(255,238,205," + (0.92 * nucA) + ")";    // P1
            ctx.beginPath(); ctx.arc(p1x, p1y, 2.1, 0, TAU); ctx.fill();
            ctx.fillStyle = "rgba(255,226,192," + (0.7 * nucA) + ")";     // P2 (black hole)
            ctx.beginPath(); ctx.arc(cx, cy, 1.4, 0, TAU); ctx.fill();
            ctx.fillStyle = "rgba(196,218,255," + (0.95 * nucA) + ")";    // P3 (hot blue stars)
            ctx.beginPath(); ctx.arc(cx, cy, 0.85, 0, TAU); ctx.fill();
        }

        // Dust lanes - subtle reddish-brown extinction threads in the outer
        // disk; the merger burns and scatters the dust with everything else
        if (streak < 1 && survive > 0.05) {
            ctx.lineWidth = Math.max(1, maxR * 0.006);
            ctx.strokeStyle = "rgba(20,9,11," + (0.22 * fade * survive) + ")";
            ctx.lineCap = "round";
            for (let arm = 0; arm < 3; arm++) {
                ctx.beginPath();
                let first = true;
                for (let rr = 0.42; rr <= 1.0; rr += 0.03) {
                    const r = minR + rr * (maxR - minR);
                    const a = arm * (TAU / 3) + Math.log(r / minR) * wind - 0.18 + rot;
                    const [x, y] = proj(r, a, incDisk);
                    first ? (ctx.moveTo(x, y), first = false) : ctx.lineTo(x, y);
                }
                ctx.stroke();
            }
            ctx.lineCap = "butt";
        }

        // ── Bloom. A galaxy is the case bloom was invented for: a hundred
        //    thousand point sources whose light is supposed to pile up into a
        //    continuous glow, drawn here as a hundred thousand separate dots
        //    that never knew about each other. It swells through the starburst
        //    and the black holes coalescing, and dies away with the starlight
        //    itself - by the end of the timeline there is nothing left to bloom.
        if (bloomPass) {
            const lit = Math.max(0, 1 - emptied);
            bloomPass.render(cw, ch, fade * lit * (0.62 + burst * 0.9 + gw * 1.1 + streak * 0.006),
                         Math.min(1, gw * 1.2 + streak * 0.008));
        }
    }
    requestAnimationFrame(draw);
}

// Galaxy readout sources
const GALAXY_SOURCES = [
    { name: "Bland-Hawthorn & Gerhard (2016)", url: "https://doi.org/10.1146/annurev-astro-081915-023441" },
    { name: "Sofue & Rubin (2001)", url: "https://doi.org/10.1146/annurev.astro.39.1.137" },
    { name: "Lin & Shu (1964)", url: "https://doi.org/10.1086/147955" },
    { name: "Reid et al. (2019)", url: "https://doi.org/10.3847/1538-4357/ab5b0c" },
    { name: "Rubin & Ford (1970)", url: "https://doi.org/10.1086/150317" },
    { name: "Tully & Fisher (1977)", url: "https://ui.adsabs.harvard.edu/abs/1977A%26A....54..661T" },
    { name: "Kormendy & Ho (2013)", url: "https://doi.org/10.1146/annurev-astro-082708-101811" },
    { name: "Binney & Tremaine (2008)", url: "https://press.princeton.edu/books/paperback/9780691130279/galactic-dynamics" },
    { name: "Bender et al. (2005)", url: "https://doi.org/10.1086/426679" },
    { name: "Tremaine (1995)", url: "https://doi.org/10.1086/117697" },
    { name: "Faber & Jackson (1976)", url: "https://doi.org/10.1086/154215" },
    { name: "Mateo (1998)", url: "https://doi.org/10.1146/annurev.astro.36.1.435" },
    { name: "van der Marel et al. (2012) - the M31-Milky Way collision", url: "https://doi.org/10.1088/0004-637X/753/1/9" },
    { name: "Sawala et al. (2025) - no certainty of a collision", url: "https://doi.org/10.1038/s41550-025-02563-1" },
    { name: "Schiavi et al. (2020) - fate of the two black holes", url: "https://doi.org/10.1051/0004-6361/202038674" },
    { name: "Cox & Loeb (2008) - Milkomeda", url: "https://doi.org/10.1111/j.1365-2966.2008.13048.x" },
    { name: "Adams & Laughlin (1997) - a dying universe", url: "https://doi.org/10.1103/RevModPhys.69.337" },
    { name: "Loeb (2002) - long-term future of extragalactic astronomy", url: "https://doi.org/10.1103/PhysRevD.65.047301" }
];

/* ═══════════════════════════════════════════════════════════════════
   Galaxy readout - live telemetry for the Projects-tab galaxy,
   modelled on Andromeda (M31) and computed from real structure data.
   ═══════════════════════════════════════════════════════════════════ */
function initGalaxyReadout() {
    const grid = document.querySelector("#galaxy-grid");
    const sourcesEl = document.querySelector("#galaxy-sources");
    if (!grid) return;

    const G = 6.674e-11, Msun = 1.989e30;
    const ly = 9.461e15, kms = 1000;
    const Rrep = 30000 * ly, vrot = 250 * kms;
    const Mwithin = (vrot * vrot * Rrep / G) / Msun;        // mass within 30,000 ly (M⊙)
    const pitch = Math.atan(1 / 3.4) * 180 / Math.PI;       // arm pitch - matches sim wind

    const metrics = [
        { label: "Galaxy", text: "Andromeda", unitName: "M31 · NGC 224 · SA(s)b spiral", src: 0,
          desc: "Andromeda (M31) is the nearest large galaxy to the Milky Way - an unbarred spiral with a big bright bulge and many tightly-wound arms wrapped in a famous ring of star formation." },
        { label: "Distance from Milky Way", unit: "ly", unitName: "light-years", src: 3, get: () => 2.5e6,
          desc: "Andromeda lies about 2.5 million light-years away - so close on the cosmic scale that it is one of the few galaxies visible to the naked eye, a faint smudge in the constellation Andromeda." },
        { label: "Stellar disk diameter", unit: "ly", unitName: "light-years", src: 0, get: () => 220000,
          desc: "At roughly 220,000 light-years across, Andromeda's disk is about twice the width of the Milky Way's - the largest galaxy in our Local Group." },
        { label: "Number of stars", unit: "", unitName: "stars", src: 0, get: () => 1e12,
          desc: "Andromeda holds around a trillion stars, several times more than the Milky Way's ~250 billion." },
        { label: "Total mass", unit: "M⊙", unitName: "solar masses (with dark halo)", src: 4, get: () => 1.5e12,
          desc: "Its full mass including the dark-matter halo - comparable to the Milky Way, so the two together dominate the Local Group." },
        { label: "Central black hole", unit: "M⊙", unitName: "solar masses", src: 8, get: () => 1.4e8,
          desc: "Andromeda's black hole weighs about 140 million suns - over 30 times the Milky Way's. It hides inside a striking double nucleus: P1, a bright off-centre pile-up of stars lingering at the slow far end of their lopsided orbits; P2, marking the hole itself; and P3, a tight cluster of hot blue stars bound to it." },
        { label: "Dark matter fraction", unit: "%", unitName: "of total mass", src: 4, get: () => 90,
          desc: "The share of mass that gives off no light. As in every spiral, it is the unseen majority - revealed only by how fast the disk rotates." },
        { label: "Rotation velocity", unit: "km/s", unitName: "kilometres per second", src: 1, get: () => 250,
          desc: "Stars orbit Andromeda's centre at about 250 km/s, and the curve stays flat to the edge - the signature of a massive dark-matter halo." },
        { label: "Mass within 30,000 ly", unit: "M⊙", unitName: "solar masses", src: 1, get: () => Mwithin,
          desc: "Mass enclosed within 30,000 light-years, computed from orbital speed and radius (M = v²r ⁄ G) - Newton's gravity used to weigh a galaxy." },
        { label: "Disk inclination", unit: "°", unitName: "degrees from face-on", src: 0, get: () => 77,
          desc: "We view Andromeda tilted about 77° - almost edge-on - which is why it appears as a long, narrow ellipse rather than a flat circle, throwing its dust lanes into sharp relief." },
        { label: "Approach velocity", unit: "km/s", unitName: "toward the Milky Way", src: 3, get: () => 110,
          desc: "Unusually, Andromeda is blueshifted - falling toward us at about 110 km/s, one of the few galaxies approaching rather than receding with cosmic expansion." },
        { label: "First close passage", unit: "Gyr", unitName: "billion years from now", src: 12, get: () => 3.87,
          desc: "Orbit integrations put the first pass at 3.87 billion years from now, sweeping by at about 31 kpc. In 41% of the simulated orbits it is a direct hit inside 25 kpc." },
        { label: "Merger complete", unit: "Gyr", unitName: "billion years from now", src: 12, get: () => 5.86,
          desc: "After a second passage the orbit has been drained by dynamical friction and the two disks dissolve into one elliptical galaxy - 'Milkomeda', named by Cox and Loeb." },
        { label: "Odds of merging in 10 Gyr", unit: "%", unitName: "probability, latest data", src: 13, get: () => 50,
          desc: "Not the certainty it is usually presented as. Feeding Gaia and Hubble astrometry through 100,000 Monte Carlo runs gives about a coin flip within 10 billion years, and only ~2% within the next 5." },
        { label: "Black holes coalesce", unit: "Myr", unitName: "after the galaxies merge", src: 14, get: () => 16.6,
          desc: "Sagittarius A* and M31's 140-million-sun hole sink to the centre by dynamical friction, pair up, and merge within about 17 million years - a burst of gravitational waves." },
        { label: "Last star burns out", unit: "yr", unitName: "when the sky goes dark", src: 16, get: () => 1e14,
          desc: "With no gas left to form new stars, the relic dims as its stars die in mass order. The smallest red dwarfs hold out for some ten trillion years; after that the galaxy shines only by the residual heat of its remnants." },
        { label: "Spiral-arm pitch angle", unit: "°", unitName: "degrees (arm tightness)", src: 2, get: () => pitch,
          desc: "Andromeda's arms are tightly wound at a small pitch angle, giving its multi-arm, almost ring-like structure. This value matches the spiral used to place the stars in the simulation." },
        { label: "Star formation rate", unit: "M⊙/yr", unitName: "solar masses per year", src: 0, get: () => 0.4,
          desc: "Andromeda forms only about half a sun's worth of new stars a year - fairly quiescent for its size, most of it concentrated in the bright star-forming ring." },
        { label: "Luminosity", unit: "L⊙", unitName: "solar luminosities", src: 5, get: () => 2.6e10,
          desc: "Andromeda shines with the light of tens of billions of suns, making it the brightest galaxy in the Local Group." },
        { label: "Age", unit: "Gyr", unitName: "billion years", src: 0, get: () => 10,
          desc: "Andromeda is roughly 10 billion years old and appears to have grown by swallowing smaller galaxies, leaving streams of stars in its halo." },
        { label: "Companion galaxies", unit: "", unitName: "satellites (M32 & M110)", src: 0, get: () => 2,
          desc: "The two bright blobs flanking the disk are M32 and M110, dwarf elliptical galaxies bound to Andromeda - visible in almost every photograph of it." },
        { label: "Disk rotation", unit: "°", unitName: "current pattern phase", src: 2, get: (s) => (s.rot || 0) * 180 / Math.PI,
          desc: "The simulation's live rotation phase. The whole spiral pattern turns rigidly, so the arms sweep around without ever winding up." },
        { label: "Pattern rotations", unit: "", unitName: "cycles since load", src: 2, get: (s) => s.rotations || 0,
          desc: "Full turns the simulated density-wave pattern has completed since the page loaded." },
        { label: "Timeline position", unit: "yr", unitName: "years from now (scrubber)", src: 17, get: (s) => s.epoch || 0,
          desc: "Where the collision timeline is parked. Drag it and everything in the scene above - the incoming Milky Way, the tides, the starburst, the dying stars - moves to that date." },

        // ─── Satellite: M32 (compact elliptical) ───
        { subject: "M32", label: "Satellite", text: "M32", unitName: "NGC 221 · compact elliptical cE2", src: 11,
          desc: "A compact elliptical - small but extraordinarily dense, one of the most concentrated galaxies known. It is likely the stripped-down core of a once-larger galaxy that ventured too close to Andromeda." },
        { subject: "M32", label: "Diameter", unit: "ly", unitName: "light-years", src: 11, get: () => 6500,
          desc: "Tiny by galaxy standards - only a few thousand light-years across, yet packed with billions of stars." },
        { subject: "M32", label: "Number of stars", unit: "", unitName: "stars", src: 11, get: () => 3e9,
          desc: "Around 3 billion stars, almost all old and metal-rich, giving M32 its smooth golden glow with no young blue population." },
        { subject: "M32", label: "Stellar mass", unit: "M⊙", unitName: "solar masses", src: 11, get: () => 3e9,
          desc: "Concentrated into a small volume, its stellar density near the core is among the highest of any galaxy." },
        { subject: "M32", label: "Central black hole", unit: "M⊙", unitName: "solar masses", src: 6, get: () => 2.5e6,
          desc: "Even this dwarf hosts a supermassive black hole - about 2.5 million suns, comparable to the Milky Way's Sagittarius A*." },
        { subject: "M32", label: "Separation from M31", unit: "ly", unitName: "light-years (projected)", src: 11, get: () => 22000,
          desc: "M32 sits only ~22,000 light-years from Andromeda's centre in projection - so close it is thought to be distorting M31's disk and spiral arms." },

        // ─── Satellite: M110 (dwarf elliptical) ───
        { subject: "M110", label: "Satellite", text: "M110", unitName: "NGC 205 · dwarf elliptical dE5", src: 11,
          desc: "A dwarf elliptical - larger but far more diffuse and elongated than M32, with a low surface brightness and a gentle, spread-out glow." },
        { subject: "M110", label: "Diameter", unit: "ly", unitName: "light-years", src: 11, get: () => 17000,
          desc: "About 17,000 light-years across - bigger than M32 but with its stars spread thinly, so it never looks as bright." },
        { subject: "M110", label: "Number of stars", unit: "", unitName: "stars", src: 11, get: () => 1e10,
          desc: "Roughly 10 billion stars, mostly old, threaded with patches of dark dust unusual for a dwarf elliptical." },
        { subject: "M110", label: "Stellar mass", unit: "M⊙", unitName: "solar masses", src: 11, get: () => 9e9,
          desc: "A few billion solar masses of mostly ancient stars, loosely bound and slowly being tugged on by Andromeda." },
        { subject: "M110", label: "Star formation", text: "Active", unitName: "rare for a dwarf elliptical", src: 11,
          desc: "Unusually for its type, M110 shows signs of recent star formation - a sprinkle of young blue stars and dust clouds near its centre, which the simulation renders." },
        { subject: "M110", label: "Separation from M31", unit: "ly", unitName: "light-years (projected)", src: 11, get: () => 37000,
          desc: "M110 lies a bit farther out, ~37,000 light-years from Andromeda's centre, on a wide orbit that leaves faint stellar streams in M31's halo." }
    ];

    function fmt(x) {
        if (!isFinite(x)) return "∞";
        const ax = Math.abs(x);
        if (ax !== 0 && (ax >= 1e5 || ax < 1e-3)) {
            const e = Math.floor(Math.log10(ax));
            return (x / Math.pow(10, e)).toFixed(2) + "×10<sup>" + e + "</sup>";
        }
        if (ax >= 100) return x.toFixed(0);
        if (ax >= 10) return x.toFixed(1);
        if (ax >= 1) return x.toFixed(2);
        return x.toFixed(3);
    }

    // ─── Per-card concept micro-animations (galaxy edition) ───
    const TAU = Math.PI * 2;
    const GC = { blue: [165, 200, 255], white: [235, 240, 255], pink: [255, 150, 210], orange: [255, 179, 97], purple: [199, 107, 255], yellow: [255, 210, 140], red: [255, 120, 110] };
    const rgba = (c, a) => "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")";
    const hashf = (i) => { const s = Math.sin(i * 127.1 + 0.5) * 43758.5453; return s - Math.floor(s); };
    const lerpCol = (a, b, p) => [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, a[2] + (b[2] - a[2]) * p];
    function miniSpiral(ctx, cx, cy, R, rot, incl, n) {
        for (let i = 0; i < n; i++) {
            const rr = Math.pow(i / n, 0.85);
            const r = R * 0.1 + rr * R * 0.9;
            const a = (i % 2) * Math.PI + Math.log(r / (R * 0.1)) * 2.4 + rot;
            const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * incl;
            const col = rr < 0.25 ? GC.yellow : (rr < 0.5 ? GC.white : (i % 7 === 0 ? GC.pink : GC.blue));
            ctx.fillStyle = rgba(col, 0.8);
            ctx.fillRect(x - 0.7, y - 0.7, 1.5, 1.5);
        }
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.3);
        g.addColorStop(0, rgba(GC.yellow, 0.9)); g.addColorStop(1, rgba(GC.yellow, 0));
        ctx.fillStyle = g; ctx.fillRect(cx - R * 0.3, cy - R * 0.3, R * 0.6, R * 0.6);
    }
    const SIMS = {
        spiralMini(ctx, w, h, t) {
            ctx.globalCompositeOperation = "lighter";
            miniSpiral(ctx, w / 2, h / 2, h * 0.42, t * 0.4, 0.34, 80);
            ctx.globalCompositeOperation = "source-over";
        },
        arms(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2, R = h * 0.42;
            ctx.globalCompositeOperation = "lighter";
            for (let arm = 0; arm < 2; arm++) {
                ctx.strokeStyle = rgba(arm ? GC.pink : GC.blue, 0.85); ctx.lineWidth = 1.6;
                ctx.beginPath();
                let first = true;
                for (let rr = 0.12; rr <= 1; rr += 0.04) {
                    const r = R * rr, a = arm * Math.PI + Math.log(r / (R * 0.1)) * 2.4 + t * 0.4;
                    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.34;
                    first ? (ctx.moveTo(x, y), first = false) : ctx.lineTo(x, y);
                }
                ctx.stroke();
            }
            ctx.fillStyle = rgba(GC.yellow, 0.95); ctx.beginPath(); ctx.arc(cx, cy, 2.2, 0, TAU); ctx.fill();
            ctx.globalCompositeOperation = "source-over";
        },
        diameter(ctx, w, h, t) {
            const cx = w / 2, cy = h * 0.42, R = h * 0.34;
            ctx.globalCompositeOperation = "lighter";
            miniSpiral(ctx, cx, cy, R, t * 0.3, 0.42, 50);
            ctx.globalCompositeOperation = "source-over";
            ctx.strokeStyle = rgba(GC.white, 0.6); ctx.lineWidth = 1;
            const y = h * 0.86;
            ctx.beginPath(); ctx.moveTo(cx - R, y); ctx.lineTo(cx + R, y);
            ctx.moveTo(cx - R, y - 3); ctx.lineTo(cx - R, y + 3);
            ctx.moveTo(cx + R, y - 3); ctx.lineTo(cx + R, y + 3); ctx.stroke();
        },
        starfield(ctx, w, h, t) {
            ctx.globalCompositeOperation = "lighter";
            for (let i = 0; i < 120; i++) {
                const x = hashf(i) * w, y = hashf(i + 99) * h;
                const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + i));
                ctx.fillStyle = rgba(i % 6 === 0 ? GC.orange : (i % 5 === 0 ? GC.blue : GC.white), 0.6 * tw);
                ctx.fillRect(x, y, 1.2, 1.2);
            }
            ctx.globalCompositeOperation = "source-over";
        },
        halo(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2;
            const g = ctx.createRadialGradient(cx, cy, h * 0.2, cx, cy, h * 0.52);
            g.addColorStop(0, "rgba(120,140,255,0.18)"); g.addColorStop(1, "rgba(120,140,255,0)");
            ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = "rgba(140,150,255,0.28)"; ctx.setLineDash([3, 4]); ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(cx, cy, h * 0.44, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
            ctx.globalCompositeOperation = "lighter";
            miniSpiral(ctx, cx, cy, h * 0.28, t * 0.4, 0.34, 50);
            ctx.globalCompositeOperation = "source-over";
        },
        stars(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2;
            ctx.globalCompositeOperation = "lighter";
            for (let i = 0; i < 40; i++) {
                const a = hashf(i) * TAU, r = Math.pow(hashf(i + 9), 0.7) * h * 0.42;
                const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.6;
                const s = 0.8 + hashf(i + 3) * 2.2, tw = 0.6 + 0.4 * Math.sin(t * 1.5 + i);
                ctx.fillStyle = rgba(i % 4 === 0 ? GC.orange : GC.white, 0.75 * tw);
                ctx.beginPath(); ctx.arc(x, y, s, 0, TAU); ctx.fill();
            }
            ctx.globalCompositeOperation = "source-over";
        },
        smbh(ctx, w, h, t) {
            // Andromeda's double nucleus: an eccentric disk of stars around the
            // black hole, piling up (brighter, denser) at apoapsis = P1
            const cx = w / 2, cy = h / 2, ex = h * 0.14, rx = h * 0.26, ry = h * 0.12;
            ctx.globalCompositeOperation = "lighter";
            for (let i = 0; i < 30; i++) {
                const a = (i / 30) * TAU + t * 0.5;
                const x = cx + ex + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
                const ap = 1 - (Math.cos(a) * 0.5 + 0.5);   // 1 at apoapsis (−x side)
                ctx.fillStyle = rgba(GC.yellow, 0.35 + 0.5 * ap);
                ctx.fillRect(x - 0.7, y - 0.7, 1.6, 1.6);
            }
            const p1x = cx - ex * 0.7, p1y = cy;
            const g = ctx.createRadialGradient(p1x, p1y, 0, p1x, p1y, 6);
            g.addColorStop(0, rgba(GC.yellow, 0.85)); g.addColorStop(1, rgba(GC.yellow, 0));
            ctx.fillStyle = g; ctx.fillRect(p1x - 6, p1y - 6, 12, 12);
            ctx.globalCompositeOperation = "source-over";
            ctx.fillStyle = rgba([255, 240, 205], 0.95); ctx.beginPath(); ctx.arc(p1x, p1y, 2, 0, TAU); ctx.fill();   // P1
            ctx.fillStyle = rgba([255, 228, 195], 0.8); ctx.beginPath(); ctx.arc(cx, cy, 1.4, 0, TAU); ctx.fill();     // P2
            ctx.fillStyle = rgba(GC.blue, 0.95); ctx.beginPath(); ctx.arc(cx, cy, 0.8, 0, TAU); ctx.fill();            // P3
        },
        darkfrac(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2, R = h * 0.3;
            ctx.lineWidth = 5;
            ctx.strokeStyle = "rgba(120,130,200,0.3)";
            ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2 + TAU * 0.15, -Math.PI / 2 + TAU); ctx.stroke();
            ctx.strokeStyle = rgba(GC.orange, 0.9 * (0.7 + 0.3 * Math.sin(t * 2)));
            ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + TAU * 0.15); ctx.stroke();
        },
        rotcurve(ctx, w, h, t) {
            const x0 = w * 0.16, y0 = h * 0.78, x1 = w * 0.9, amp = h * 0.46;
            ctx.strokeStyle = "rgba(160,170,210,0.4)"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(x0, h * 0.16); ctx.lineTo(x0, y0); ctx.lineTo(x1, y0); ctx.stroke();
            ctx.strokeStyle = rgba(GC.blue, 0.95); ctx.lineWidth = 1.6;
            ctx.beginPath();
            for (let i = 0; i <= 20; i++) { const fx = x0 + (x1 - x0) * i / 20, v = 1 - Math.exp(-i / 3), fy = y0 - amp * v; i ? ctx.lineTo(fx, fy) : ctx.moveTo(fx, fy); }
            ctx.stroke();
            ctx.strokeStyle = "rgba(255,120,120,0.6)"; ctx.setLineDash([3, 3]);
            ctx.beginPath();
            for (let i = 1; i <= 20; i++) { const fx = x0 + (x1 - x0) * i / 20, v = Math.min(1.1, 0.6 / Math.sqrt(i / 4)), fy = y0 - amp * v; i > 1 ? ctx.lineTo(fx, fy) : ctx.moveTo(fx, fy); }
            ctx.stroke(); ctx.setLineDash([]);
            const p = (t * 0.25) % 1, dx = x0 + (x1 - x0) * p, dv = 1 - Math.exp(-(p * 20) / 3);
            ctx.fillStyle = rgba(GC.white, 1); ctx.beginPath(); ctx.arc(dx, y0 - amp * dv, 2, 0, TAU); ctx.fill();
        },
        enclosed(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2, R = h * 0.34, ry = R * 0.5;
            ctx.fillStyle = "rgba(255,179,97,0.12)";
            ctx.beginPath(); ctx.ellipse(cx, cy, R, ry, 0, 0, TAU); ctx.fill();
            ctx.strokeStyle = rgba(GC.orange, 0.6); ctx.setLineDash([3, 3]); ctx.lineWidth = 1;
            ctx.beginPath(); ctx.ellipse(cx, cy, R, ry, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = rgba(GC.yellow, 0.95); ctx.beginPath(); ctx.arc(cx, cy, 3, 0, TAU); ctx.fill();
            const a = t * 1.0;
            ctx.fillStyle = rgba(GC.white, 1); ctx.beginPath(); ctx.arc(cx + Math.cos(a) * R, cy + Math.sin(a) * ry, 2, 0, TAU); ctx.fill();
        },
        galyear(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2, R = h * 0.34, ry = R * 0.5;
            ctx.strokeStyle = "rgba(160,170,210,0.3)"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.ellipse(cx, cy, R, ry, 0, 0, TAU); ctx.stroke();
            ctx.fillStyle = rgba(GC.yellow, 0.95); ctx.beginPath(); ctx.arc(cx, cy, 3, 0, TAU); ctx.fill();
            const a = t * 0.5;
            ctx.globalCompositeOperation = "lighter";
            for (let k = 0; k < 12; k++) {
                const aa = a - k * 0.12;
                ctx.fillStyle = rgba(GC.blue, 0.4 * (1 - k / 12));
                ctx.beginPath(); ctx.arc(cx + Math.cos(aa) * R, cy + Math.sin(aa) * ry, 2 * (1 - k / 16), 0, TAU); ctx.fill();
            }
            ctx.globalCompositeOperation = "source-over";
        },
        pitch(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2, R = h * 0.42;
            ctx.strokeStyle = "rgba(160,170,210,0.3)"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(cx, cy, R * 0.6, 0, TAU); ctx.stroke();
            ctx.strokeStyle = rgba(GC.pink, 0.9); ctx.lineWidth = 1.6;
            ctx.beginPath();
            let first = true;
            for (let rr = 0.1; rr <= 1; rr += 0.03) {
                // wind = 3.4, the same logarithmic spiral the main sim uses,
                // so this card really shows the quoted pitch angle
                const r = R * rr, a = Math.log(r / (R * 0.1)) * 3.4 + t * 0.25;
                const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.7;
                first ? (ctx.moveTo(x, y), first = false) : ctx.lineTo(x, y);
            }
            ctx.stroke();
        },
        sfr(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2;
            ctx.globalCompositeOperation = "lighter";
            for (let i = 0; i < 5; i++) {
                const a = hashf(i) * TAU + t * 0.3, r = h * (0.2 + hashf(i + 5) * 0.2);
                const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.6;
                const p = (t * 0.5 + hashf(i + 2)) % 1, rad = 4 + hashf(i + 1) * 4;
                const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
                g.addColorStop(0, rgba(GC.pink, 0.5 * (1 - p))); g.addColorStop(1, rgba(GC.pink, 0));
                ctx.fillStyle = g; ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
                if (p > 0.6) { ctx.fillStyle = rgba(GC.blue, (p - 0.6) / 0.4); ctx.beginPath(); ctx.arc(x, y, 1.6, 0, TAU); ctx.fill(); }
            }
            ctx.globalCompositeOperation = "source-over";
        },
        lum(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2, b = 0.6 + 0.4 * Math.sin(t * 2.5);
            ctx.globalCompositeOperation = "lighter";
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, h * 0.5);
            g.addColorStop(0, rgba(GC.white, b)); g.addColorStop(0.4, rgba(GC.orange, 0.4 * b)); g.addColorStop(1, "rgba(255,150,90,0)");
            ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = rgba(GC.yellow, 0.3 * b); ctx.lineWidth = 1;
            for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + t * 0.2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * h * 0.5 * b, cy + Math.sin(a) * h * 0.45 * b); ctx.stroke(); }
            ctx.globalCompositeOperation = "source-over";
        },
        age(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2, p = (t * 0.12) % 1;
            const col = p < 0.5 ? lerpCol(GC.blue, GC.yellow, p / 0.5) : lerpCol(GC.yellow, GC.red, (p - 0.5) / 0.5);
            const size = h * 0.12 * (1 + (p > 0.8 ? (p - 0.8) / 0.2 * 1.4 : 0));
            ctx.globalCompositeOperation = "lighter";
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, size * 1.6);
            g.addColorStop(0, rgba(col, 0.9)); g.addColorStop(1, rgba(col, 0));
            ctx.fillStyle = g; ctx.fillRect(cx - size * 1.6, cy - size * 1.6, size * 3.2, size * 3.2);
            ctx.fillStyle = rgba(col, 1); ctx.beginPath(); ctx.arc(cx, cy, size, 0, TAU); ctx.fill();
            ctx.globalCompositeOperation = "source-over";
        },
        diskrot(ctx, w, h, t, s) {
            const cx = w / 2, cy = h / 2, R = h * 0.42, rot = (s && s.rot) || t * 0.4;
            ctx.globalCompositeOperation = "lighter";
            miniSpiral(ctx, cx, cy, R, rot, 0.34, 60);
            ctx.globalCompositeOperation = "source-over";
            ctx.strokeStyle = rgba(GC.pink, 0.85); ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(rot) * R, cy + Math.sin(rot) * R * 0.5); ctx.stroke();
        },
        patternrot(ctx, w, h, t, s) {
            const cx = w / 2, cy = h / 2, R = h * 0.4, rot = (s && s.rot) || t * 0.4;
            ctx.globalCompositeOperation = "lighter";
            for (let arm = 0; arm < 2; arm++) {
                ctx.strokeStyle = rgba(arm ? GC.pink : GC.blue, 0.7); ctx.lineWidth = 1.4;
                ctx.beginPath();
                let first = true;
                for (let rr = 0.12; rr <= 1; rr += 0.05) {
                    const r = R * rr, a = arm * Math.PI + Math.log(r / (R * 0.1)) * 2.4 + rot;
                    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.34;
                    first ? (ctx.moveTo(x, y), first = false) : ctx.lineTo(x, y);
                }
                ctx.stroke();
            }
            ctx.globalCompositeOperation = "source-over";
            ctx.fillStyle = rgba(GC.white, 1); ctx.beginPath(); ctx.arc(cx + Math.cos(rot) * R * 0.7, cy + Math.sin(rot) * R * 0.35, 2, 0, TAU); ctx.fill();
        },
        distance(ctx, w, h, t) {
            const y = h / 2;
            ctx.globalCompositeOperation = "lighter";
            miniSpiral(ctx, w * 0.22, y, h * 0.24, t * 0.4, 0.4, 26);   // Milky Way
            miniSpiral(ctx, w * 0.78, y, h * 0.3, -t * 0.4, 0.3, 34);   // Andromeda
            ctx.globalCompositeOperation = "source-over";
            ctx.strokeStyle = "rgba(180,190,230,0.5)"; ctx.setLineDash([3, 3]); ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(w * 0.34, y); ctx.lineTo(w * 0.64, y); ctx.stroke(); ctx.setLineDash([]);
        },
        incline(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2, R = h * 0.42, pa = -0.6;
            const incl = 0.18 + 0.42 * (0.5 + 0.5 * Math.sin(t * 0.8));   // tilt face-on ↔ edge-on
            ctx.strokeStyle = rgba(GC.blue, 0.8); ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.ellipse(cx, cy, R, R * incl, pa, 0, TAU); ctx.stroke();
            ctx.globalCompositeOperation = "lighter";
            for (let i = 0; i < 16; i++) {
                const a = i / 16 * TAU, px = Math.cos(a) * R, py = Math.sin(a) * R * incl;
                const x = cx + px * Math.cos(pa) - py * Math.sin(pa), y = cy + px * Math.sin(pa) + py * Math.cos(pa);
                ctx.fillStyle = rgba(GC.white, 0.8); ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
            }
            ctx.globalCompositeOperation = "source-over";
            ctx.fillStyle = rgba(GC.yellow, 0.9); ctx.beginPath(); ctx.arc(cx, cy, 2.5, 0, TAU); ctx.fill();
        },
        approach(ctx, w, h, t) {
            const cx = w * 0.38, cy = h / 2;
            ctx.globalCompositeOperation = "lighter";
            miniSpiral(ctx, cx, cy, h * 0.3, t * 0.4, 0.34, 32);
            ctx.globalCompositeOperation = "source-over";
            const p = (t * 0.6) % 1;
            ctx.strokeStyle = rgba(GC.blue, 0.9); ctx.lineWidth = 1.6;   // blueshift arrows toward us
            for (let k = 0; k < 3; k++) {
                const x = w * 0.58 + ((p + k * 0.33) % 1) * w * 0.3;
                ctx.beginPath(); ctx.moveTo(x - 6, cy - 5); ctx.lineTo(x, cy); ctx.lineTo(x - 6, cy + 5); ctx.stroke();
            }
        },
        collision(ctx, w, h, t) {
            const p = (t * 0.22) % 1, cy = h / 2, gap = (1 - p) * w * 0.3;
            const x1 = w / 2 - gap, x2 = w / 2 + gap;
            ctx.globalCompositeOperation = "lighter";
            miniSpiral(ctx, x1, cy, h * 0.26 * (0.7 + p * 0.3), t * 0.5, 0.4, 24);
            miniSpiral(ctx, x2, cy, h * 0.24 * (0.7 + p * 0.3), -t * 0.5, 0.35, 22);
            if (p > 0.6) { ctx.strokeStyle = rgba(GC.pink, 0.5 * (p - 0.6) / 0.4); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x1, cy); ctx.lineTo(x2, cy); ctx.stroke(); }
            ctx.globalCompositeOperation = "source-over";
        },
        odds(ctx, w, h, t) {
            // Two futures out of the same start: one merges, one sails past
            const cy = h / 2, x0 = w * 0.16;
            ctx.globalCompositeOperation = "lighter";
            miniSpiral(ctx, x0, cy, h * 0.2, t * 0.4, 0.36, 20);
            ctx.globalCompositeOperation = "source-over";
            ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
            for (let k = 0; k < 2; k++) {
                ctx.strokeStyle = rgba(k ? GC.blue : GC.pink, 0.55);
                ctx.beginPath(); ctx.moveTo(x0 + h * 0.24, cy);
                ctx.quadraticCurveTo(w * 0.55, cy + (k ? -h * 0.3 : 0), w * 0.9, cy + (k ? -h * 0.34 : 0));
                ctx.stroke();
            }
            ctx.setLineDash([]);
            const p = (t * 0.35) % 1;
            const merges = Math.floor(t * 0.35) % 2 === 0;
            const px = x0 + h * 0.24 + p * (w * 0.9 - x0 - h * 0.24);
            const py = cy + (merges ? 0 : -h * 0.32 * p * p);
            ctx.fillStyle = rgba(merges ? GC.pink : GC.blue, 0.95);
            ctx.beginPath(); ctx.arc(px, py, 2.4, 0, TAU); ctx.fill();
        },
        relic(ctx, w, h, t) {
            // The finished elliptical - one smooth, round, golden swarm
            const cx = w / 2, cy = h / 2, R = h * 0.4, spin = t * 0.06;
            ctx.globalCompositeOperation = "lighter";
            for (let i = 0; i < 110; i++) {
                const r = Math.pow(hashf(i), 1.7) * R, a = hashf(i + 31) * TAU + spin;
                const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.85;
                const tw = 0.55 + 0.45 * Math.sin(t * 0.9 + i);
                ctx.fillStyle = rgba(i % 6 === 0 ? GC.orange : GC.yellow, 0.6 * tw);
                ctx.fillRect(x - 0.7, y - 0.7, 1.5, 1.5);
            }
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.7);
            g.addColorStop(0, rgba([255, 236, 200], 0.7)); g.addColorStop(1, rgba(GC.orange, 0));
            ctx.fillStyle = g; ctx.fillRect(cx - R * 0.7, cy - R * 0.7, R * 1.4, R * 1.4);
            ctx.globalCompositeOperation = "source-over";
        },
        bhmerge(ctx, w, h, t) {
            // Two holes spiralling in, then ringing spacetime as they meet
            const cx = w / 2, cy = h / 2, p = (t * 0.3) % 1;
            const sep = h * 0.3 * (1 - p), a = p * 14;
            ctx.globalCompositeOperation = "lighter";
            for (let k = 0; k < 3; k++) {
                const q = (p * 1.4 - k * 0.2);
                if (q <= 0 || q > 1) continue;
                ctx.strokeStyle = rgba(GC.white, 0.3 * (1 - q) * p);
                ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.arc(cx, cy, q * h * 0.45, 0, TAU); ctx.stroke();
            }
            ctx.globalCompositeOperation = "source-over";
            for (let k = 0; k < 2; k++) {
                const th = a + k * Math.PI;
                const x = cx + Math.cos(th) * sep, y = cy + Math.sin(th) * sep * 0.6;
                ctx.fillStyle = "#05060d";
                ctx.beginPath(); ctx.arc(x, y, k ? 4.2 : 2.4, 0, TAU); ctx.fill();
                ctx.strokeStyle = rgba(GC.purple, 0.8); ctx.lineWidth = 1;
                ctx.beginPath(); ctx.arc(x, y, k ? 4.2 : 2.4, 0, TAU); ctx.stroke();
            }
        },
        lastStar(ctx, w, h, t) {
            // A skyful of stars going out one by one, blue ones first
            const p = (t * 0.14) % 1;
            ctx.globalCompositeOperation = "lighter";
            for (let i = 0; i < 90; i++) {
                const life = hashf(i + 61);
                if (life < p) continue;
                const x = hashf(i) * w, y = hashf(i + 17) * h;
                const tw = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i));
                ctx.fillStyle = rgba(life < 0.4 ? GC.blue : (life < 0.72 ? GC.white : GC.orange), 0.72 * tw);
                ctx.fillRect(x, y, 1.3, 1.3);
            }
            ctx.globalCompositeOperation = "source-over";
        },
        epoch(ctx, w, h, t) {
            // The scrubber itself - a marker sweeping a warped time axis
            const y = h * 0.6, x0 = w * 0.1, x1 = w * 0.9;
            const g = ctx.createLinearGradient(x0, 0, x1, 0);
            g.addColorStop(0, rgba(GC.blue, 0.6)); g.addColorStop(0.35, rgba(GC.pink, 0.6));
            g.addColorStop(0.6, rgba(GC.orange, 0.55)); g.addColorStop(1, rgba(GC.purple, 0.25));
            ctx.strokeStyle = g; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
            for (let i = 0; i <= 4; i++) {
                const x = x0 + (x1 - x0) * (i / 4);
                ctx.strokeStyle = rgba(GC.white, 0.28); ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(x, y - 3); ctx.lineTo(x, y + 3); ctx.stroke();
            }
            const px = x0 + (x1 - x0) * ((t * 0.16) % 1);
            ctx.fillStyle = rgba(GC.white, 0.95);
            ctx.beginPath(); ctx.arc(px, y, 2.6, 0, TAU); ctx.fill();
        },
        companions(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2;
            ctx.globalCompositeOperation = "lighter";
            miniSpiral(ctx, cx, cy, h * 0.34, t * 0.4, 0.3, 40);
            const blobs = [[cx + h * 0.32, cy + h * 0.2, 3, GC.yellow], [cx - h * 0.34, cy - h * 0.24, 5, GC.white]];
            for (const b of blobs) {
                const g = ctx.createRadialGradient(b[0], b[1], 0, b[0], b[1], b[2] * 2.2);
                g.addColorStop(0, rgba(b[3], 0.8)); g.addColorStop(1, rgba(b[3], 0));
                ctx.fillStyle = g; ctx.fillRect(b[0] - b[2] * 2.2, b[1] - b[2] * 2.2, b[2] * 4.4, b[2] * 4.4);
            }
            ctx.globalCompositeOperation = "source-over";
        },
        ellipticalCompact(ctx, w, h, t) {
            // M32 - dense, sharply concentrated swarm of old golden stars, bright core
            const cx = w / 2, cy = h / 2, R = h * 0.34, spin = t * 0.25;
            ctx.globalCompositeOperation = "lighter";
            for (let i = 0; i < 60; i++) {
                const r = Math.pow(hashf(i), 2.3) * R, a = hashf(i + 7) * TAU + spin;
                const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.82;
                const tw = 0.6 + 0.4 * Math.sin(t * 1.4 + i);
                ctx.fillStyle = rgba(i % 5 === 0 ? GC.orange : GC.yellow, 0.75 * tw);
                ctx.fillRect(x - 0.7, y - 0.7, 1.5, 1.5);
            }
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.5);
            g.addColorStop(0, rgba([255, 243, 212], 0.95)); g.addColorStop(1, rgba(GC.yellow, 0));
            ctx.fillStyle = g; ctx.fillRect(cx - R * 0.5, cy - R * 0.5, R, R);
            ctx.globalCompositeOperation = "source-over";
        },
        ellipticalDwarf(ctx, w, h, t) {
            // M110 - diffuse, elongated swarm: old golden + a few central blue/pink
            const cx = w / 2, cy = h / 2, R = h * 0.42, spin = t * 0.16, pa = 0.7;
            const ca = Math.cos(pa), sa = Math.sin(pa);
            ctx.globalCompositeOperation = "lighter";
            for (let i = 0; i < 80; i++) {
                const rr = Math.pow(hashf(i), 1.4), r = rr * R, a = hashf(i + 11) * TAU + spin;
                const px = Math.cos(a) * r, py = Math.sin(a) * r * 0.5;
                const x = cx + px * ca - py * sa, y = cy + px * sa + py * ca;
                const tw = 0.55 + 0.45 * Math.sin(t * 1.2 + i);
                const young = i % 9 === 0 && rr < 0.45;
                ctx.fillStyle = rgba(young ? GC.blue : (i % 4 === 0 ? GC.orange : GC.yellow), 0.6 * tw);
                ctx.fillRect(x - 0.6, y - 0.6, 1.3, 1.3);
            }
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.55);
            g.addColorStop(0, rgba([255, 232, 196], 0.55)); g.addColorStop(1, rgba(GC.yellow, 0));
            ctx.fillStyle = g; ctx.fillRect(cx - R * 0.55, cy - R * 0.55, R * 1.1, R * 1.1);
            ctx.globalCompositeOperation = "source-over";
        }
    };
    // Positional - one entry per metric, in the same order
    const simNames = ["spiralMini", "distance", "diameter", "starfield", "halo", "smbh", "darkfrac", "rotcurve", "enclosed", "incline", "approach",
        "collision", "relic", "odds", "bhmerge", "lastStar",
        "pitch", "sfr", "lum", "age", "companions", "diskrot", "patternrot", "epoch",
        "ellipticalCompact", "diameter", "starfield", "stars", "smbh", "distance",
        "ellipticalDwarf", "diameter", "starfield", "stars", "sfr", "distance"];
    const sims = [];

    const valueEls = [];
    metrics.forEach((m, i) => {
        const card = document.createElement("div");
        card.className = "telemetry-card";
        const value = document.createElement("span");
        value.className = "t-value";
        if (m.text) { value.textContent = m.text; value.classList.add("t-text"); } else value.textContent = "-";
        const subj = m.subject || "M31";
        card.innerHTML = `<span class="t-subject" data-subject="${subj}">${subj}</span><span class="t-label">${m.label}</span>`;
        card.appendChild(value);
        const unitRow = document.createElement("div");
        unitRow.className = "t-unit-row";
        const unit = document.createElement("span");
        unit.className = "t-unit";
        unit.innerHTML = m.unit ? m.unit : "&nbsp;";
        const unitName = document.createElement("span");
        unitName.className = "t-unit-name";
        unitName.textContent = m.unitName || "";
        if (!m.text) unitRow.appendChild(unit);
        if (m.unitName) unitRow.appendChild(unitName);
        card.appendChild(unitRow);
        const simCanvas = document.createElement("canvas");
        simCanvas.className = "t-sim";
        simCanvas.setAttribute("aria-hidden", "true");
        card.appendChild(simCanvas);
        sims.push({ canvas: simCanvas, draw: SIMS[simNames[i]] || SIMS.spiralMini, ctx: null });
        if (m.desc) {
            const desc = document.createElement("p");
            desc.className = "t-desc";
            desc.textContent = m.desc;
            card.appendChild(desc);
        }
        grid.appendChild(card);
        valueEls.push(value);
    });

    if (sourcesEl) {
        sourcesEl.innerHTML = "Sources - " + GALAXY_SOURCES.map((s, i) => `<sup>${i + 1}</sup> <a href="${s.url}" target="_blank" rel="noreferrer">${s.name}</a>`).join(" · ");
    }
    metrics.forEach((m, i) => valueEls[i].parentElement.querySelector(".t-label").insertAdjacentHTML("beforeend", `<sup>${m.src + 1}</sup>`));

    let lastUpdate = 0;
    function update(now) {
        requestAnimationFrame(update);
        if (now - lastUpdate < 120) return;
        lastUpdate = now;
        if (document.body.dataset.activeTab !== "galaxy" || document.hidden) return;
        const s = window.__galaxyState || { arms: 2, rot: 0, rotations: 0 };
        for (let i = 0; i < metrics.length; i++) {
            if (metrics[i].text) continue;
            valueEls[i].innerHTML = fmt(metrics[i].get(s));
        }
    }
    requestAnimationFrame(update);

    // ─── Concept micro-animation loop (~30fps, only while visible) ───
    let simsVisible = true;
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((es) => { simsVisible = es[0].isIntersecting; }, { rootMargin: "150px" });
        io.observe(grid);
    }
    observeSimCards(sims);
    const dprMax = PERF.dpr;
    let simLast = 0;
    function drawSims(now) {
        requestAnimationFrame(drawSims);
        if (now - simLast < PERF.simFrame) return;
        simLast = now;
        if (document.body.dataset.activeTab !== "galaxy" || document.hidden || !simsVisible) return;
        const tt = now / 1000;
        const s = window.__galaxyState || { rot: 0, rotations: 0 };
        for (const sim of sims) {
            if (!sim.vis) continue;
            const c = sim.canvas, cw = c.clientWidth, ch = c.clientHeight;
            if (!cw || !ch) continue;
            const bw = Math.round(cw * dprMax), bh = Math.round(ch * dprMax);
            if (c.width !== bw || c.height !== bh) { c.width = bw; c.height = bh; sim.ctx = c.getContext("2d"); }
            const cx = sim.ctx; if (!cx) continue;
            cx.setTransform(dprMax, 0, 0, dprMax, 0, 0);
            cx.clearRect(0, 0, cw, ch);
            sim.draw(cx, cw, ch, tt, s);
        }
    }
    requestAnimationFrame(drawSims);
}

/* ═══════════════════════════════════════════════════════════════════
   Galaxy equations - the classical dynamics behind the spiral galaxy,
   rendered as formatted math with plain-language explanations.
   ═══════════════════════════════════════════════════════════════════ */
function renderGalaxyEquations() {
    const grid = document.querySelector("#galaxy-equation-grid");
    if (!grid) return;

    const F = (n, d) => `<span class="frac"><span class="frac-n">${n}</span><span class="frac-d">${d}</span></span>`;
    const R = (x) => `<span class="sqrt">&radic;<span class="rad">${x}</span></span>`;

    const equations = [
        {
            name: "Logarithmic Spiral Arm",
            formula: `<i>r</i>(<i>&theta;</i>) = <i>r</i><sub>0</sub>&thinsp;<i>e</i><sup><i>&theta;</i>&thinsp;tan&thinsp;<i>&phi;</i></sup>`,
            vars: [
                [`<i>r</i>`, "distance from the galactic centre"],
                [`<i>&theta;</i>`, "wind angle swept around the centre"],
                [`<i>r</i><sub>0</sub>`, "radius where the arm begins"],
                [`<i>&phi;</i>`, "pitch angle - how tightly the arm winds"]
            ],
            explain: "Spiral arms aren't drawn with a compass - they trace a logarithmic spiral, the same self-similar curve found in nautilus shells and hurricanes. The pitch angle φ sets the tightness: a small angle winds the arms tightly, a large one opens them up. The simulation places every disk star on exactly this curve; Andromeda's arms are tightly wound, at φ ≈ 16°.",
            src: 7
        },
        {
            name: "Circular Rotation Velocity",
            formula: `<i>v</i>(<i>r</i>) = ${R("<i>GM</i>(<i>r</i>) &frasl; <i>r</i>")}`,
            vars: [
                [`<i>v</i>`, "orbital speed at radius r"],
                [`<i>G</i>`, "gravitational constant"],
                [`<i>M</i>(<i>r</i>)`, "mass enclosed within radius r"],
                [`<i>r</i>`, "distance from the centre"]
            ],
            explain: "The speed a star needs to hold a circular orbit, balancing gravity against its tendency to fly outward. In the solar system outer planets crawl while inner ones race - but across a galaxy the speed stays almost flat all the way out, which only makes sense if unseen dark matter keeps adding mass at large radii.",
            src: 1
        },
        {
            name: "Enclosed Dynamical Mass",
            formula: `<i>M</i>(<i>r</i>) = ${F("<i>v</i><sup>2</sup><i>r</i>", "<i>G</i>")}`,
            vars: [
                [`<i>M</i>(<i>r</i>)`, "mass contained within radius r"],
                [`<i>v</i>`, "measured orbital speed at r"],
                [`<i>r</i>`, "radius"],
                [`<i>G</i>`, "gravitational constant"]
            ],
            explain: "Rearranging the orbital-velocity law lets you weigh a galaxy without ever seeing all of it: measure how fast stars orbit at some radius and gravity reveals how much mass lies inside. Do this for the Milky Way and the answer dwarfs its visible stars - the original evidence for dark matter. This is the formula behind the readout's 'mass within 30,000 ly'.",
            src: 4
        },
        {
            name: "Newton's Law of Gravitation",
            formula: `<i>F</i> = ${F("<i>Gm</i><sub>1</sub><i>m</i><sub>2</sub>", "<i>r</i><sup>2</sup>")}`,
            vars: [
                [`<i>F</i>`, "gravitational force between two bodies"],
                [`<i>G</i>`, "gravitational constant"],
                [`<i>m</i><sub>1</sub>, <i>m</i><sub>2</sub>`, "the two masses"],
                [`<i>r</i>`, "distance between their centres"]
            ],
            explain: "Every pair of masses pulls on the other with a force that grows with their masses and falls off with the square of their separation. The same law that drops an apple binds 250 billion stars into a spiral - on galactic scales gravity is the only force that matters.",
            src: 7
        },
        {
            name: "Density-Wave Pattern Speed",
            formula: `<i>&Omega;</i>(<i>r</i><sub>CR</sub>) = <i>&Omega;</i><sub>p</sub>`,
            vars: [
                [`<i>&Omega;</i>(<i>r</i><sub>CR</sub>)`, "orbital angular speed at the co-rotation radius"],
                [`<i>r</i><sub>CR</sub>`, "co-rotation radius"],
                [`<i>&Omega;</i><sub>p</sub>`, "rotation speed of the spiral pattern"]
            ],
            explain: "Spiral arms are a paradox: if they were fixed lines of stars they would wind up and vanish within a few rotations. Lin & Shu resolved it - the arms are a density wave that turns rigidly at its own pattern speed <i>Ω</i><sub>p</sub>, while stars drift through it like cars crawling through a traffic jam. At the co-rotation radius stars and pattern move together. The simulation rotates its whole pattern at a single <i>Ω</i><sub>p</sub> for exactly this reason.",
            src: 2
        },
        {
            name: "Tully–Fisher Relation",
            formula: `<i>L</i> &prop; <i>v</i><sub>max</sub><sup>4</sup>`,
            vars: [
                [`<i>L</i>`, "total luminosity of the galaxy"],
                [`<i>v</i><sub>max</sub>`, "maximum (flat) rotation speed"]
            ],
            explain: "A spiral's total brightness is tightly tied to how fast it spins - luminosity scales with rotation speed to the fourth power. Because spin is straightforward to measure from a spectrum, this relation turns rotation into a cosmic distance ladder, letting astronomers gauge how far away a galaxy lies.",
            src: 5
        },
        {
            name: "M–σ Relation",
            formula: `<i>M</i><sub>BH</sub> &prop; <i>&sigma;</i><sup>4</sup>`,
            vars: [
                [`<i>M</i><sub>BH</sub>`, "mass of the central supermassive black hole"],
                [`<i>&sigma;</i>`, "velocity dispersion - random speed spread of bulge stars"]
            ],
            explain: "The supermassive black hole at a galaxy's centre is far too small to grip its outer stars - yet its mass tracks the random speed of stars in the bulge, scaling as σ⁴. Black hole and galaxy somehow grew up together, one of the strongest clues that they co-evolve. The black hole on the home page sits at the centre of a galaxy just like this one.",
            src: 6
        },
        {
            name: "Faber–Jackson Relation",
            formula: `<i>L</i> &prop; <i>&sigma;</i><sup>4</sup>`,
            vars: [
                [`<i>L</i>`, "total luminosity of the elliptical galaxy"],
                [`<i>&sigma;</i>`, "stellar velocity dispersion - spread of random star speeds"]
            ],
            explain: "Elliptical galaxies like Andromeda's companions M32 and M110 aren't held up by rotation but by the random motions of their stars. The faster those stars buzz around (higher σ), the more luminous and massive the galaxy - luminosity scales with σ to the fourth power. It is the elliptical-galaxy cousin of the Tully–Fisher relation for spirals.",
            src: 10
        },
        {
            name: "Tidal (Roche) Radius",
            formula: `<i>r</i><sub>t</sub> &approx; <i>d</i> <span class="eq-big-delim">(</span>${F("<i>m</i>", "2<i>M</i>")}<span class="eq-big-delim">)</span><sup class="eq-quarter">1/3</sup>`,
            vars: [
                [`<i>r</i><sub>t</sub>`, "tidal radius - beyond it, stars are stripped away"],
                [`<i>d</i>`, "distance of the satellite from the host's centre"],
                [`<i>m</i>`, "mass of the satellite galaxy"],
                [`<i>M</i>`, "mass of the host galaxy"]
            ],
            explain: "A small galaxy orbiting a big one only keeps the stars inside its tidal radius; anything farther out is pulled away by the host's gravity into long streams. This is why M32 looks so unusually compact - Andromeda is thought to have stripped away its outer envelope - and why M110 trails faint streams of stars. The same physics sets the Roche limit that shatters comets and shepherds planetary rings.",
            src: 7
        }
    ];

    equations.forEach((eq) => {
        const card = document.createElement("article");
        card.className = "equation-card";
        const src = GALAXY_SOURCES[eq.src];
        const varsHtml = `<ul class="equation-vars">${eq.vars.map(([sym, def]) => `<li>${sym} - ${def}</li>`).join("")}</ul>`;
        card.innerHTML = `
            <span class="equation-name">${eq.name}</span>
            <div class="equation-formula">${eq.formula}</div>
            ${varsHtml}
            <p class="equation-explain">${eq.explain}</p>
            <a class="equation-source" href="${src.url}" target="_blank" rel="noreferrer">${src.name}</a>
        `;
        grid.appendChild(card);
    });
}

/* ═══════════════════════════════════════════════════════════════════
   Light & the lens - the Photography-tab background simulation.
   A cinematic optical scene: a deep field of polygonal bokeh with
   chromatic rims and cat's-eye vignetting, drifting sparkle points with
   sunstars, and a moving key light throwing an anamorphic streak and an
   iris-ghost lens-flare chain - all shaped by a breathing aperture.
   Live optics state is published on window.__lensState.
   ═══════════════════════════════════════════════════════════════════ */
function initLensOptics() {
    const canvas = document.querySelector("#lens-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const TAU = Math.PI * 2;
    const dprMax = PERF.dpr;
    const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const bloomPass = reduced ? null : createBloomPass(canvas, ctx);

    // The lens's defaults, used whenever no real photograph is loaded into it.
    const fMM = 50;           // focal length (mm) - a classic 50 mm prime
    const shutter = 1 / 250;  // shutter speed (s)
    const lambda = 550;       // wavelength (nm) - green
    const blades = 7;         // aperture blades → bokeh + sunstar shape

    // The iris can only be drawn between these stops; a loaded frame outside the
    // range still reads out its true f-number, the blades just sit at the end of
    // their travel.
    const N_MIN = 1.8, N_MAX = 16;

    // Night palette - deep navy blue through deep violet (was a warm gold
    // golden-hour set). GOLD keeps its name so the rest of the sim is
    // untouched; the colours are now cool.
    const GOLD = [[120, 145, 255], [110, 120, 240], [150, 110, 240], [165, 175, 255], [120, 95, 225]];
    const COOLPOP = [[150, 190, 255], [180, 120, 250], [125, 105, 235]];
    const rgba = (c, a) => "rgba(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + "," + a + ")";
    const wrap = (v) => ((v % 1) + 1) % 1;

    let W = 0, H = 0, bokeh = [], points = [], motes = [];

    // circle → polygon morph path (aperture blades) on an arbitrary context,
    // centred on that context's current origin
    function polyPath(g, r, sides, rot, poly) {
        const seg = 30, ang2 = TAU / sides;
        g.beginPath();
        for (let i = 0; i <= seg; i++) {
            const th = (i / seg) * TAU;
            const aa = (((th - rot) % ang2) + ang2) % ang2 - ang2 / 2;
            const rp = Math.cos(Math.PI / sides) / Math.cos(aa);
            const rr = r * (1 - poly) + r * rp * poly;
            const x = Math.cos(th) * rr, y = Math.sin(th) * rr;
            i ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.closePath();
    }

    /* ── Pre-baked sprites - every bokeh disk, sunstar, and flare ghost used
       to rebuild its gradients each frame (~150 gradient allocations); now
       they are rendered once and stamped with drawImage. The circle/polygon
       aperture morph is a cross-fade between the two baked shapes. ── */

    // Bokeh disk: bright-edged gradient profile, optional chromatic rim.
    // poly=0 bakes the wide-open circle, poly=0.9 the stopped-down heptagon.
    function bokehSprite(col, rim, poly) {
        const key = "bokeh:" + col.join(",") + ":" + (rim ? 1 : 0) + ":" + poly;
        const R = 42, sz = 96;
        return bakeSprite(key, sz, (g) => {
            g.translate(sz / 2, sz / 2);
            const grad = g.createRadialGradient(0, 0, 0, 0, 0, R);
            grad.addColorStop(0, rgba(col, 0.75));
            grad.addColorStop(0.7, rgba(col, 0.5));
            grad.addColorStop(0.9, rgba(col, 1));
            grad.addColorStop(1, rgba(col, 0));
            g.fillStyle = grad;
            polyPath(g, R, blades, 0, poly);
            g.fill();
            if (rim) {
                g.lineWidth = Math.max(1, R * 0.035);
                g.strokeStyle = rgba([190, 120, 255], 0.62);
                polyPath(g, R * 0.8, blades, 0, poly); g.stroke();
                g.strokeStyle = rgba([110, 185, 255], 0.4);
                polyPath(g, R * 0.98, blades, 0, poly); g.stroke();
            }
        });
    }
    const BOKEH_SPRITE_D = 96 / 42;   // stamp diameter per unit of bokeh radius

    // Diffraction sunstar: bright core + alternating long/short blade spikes.
    // Returns the sprite plus the factor mapping the sunstar "size" to the
    // stamp diameter. Two spike lengths are baked per light and cross-faded
    // as the aperture stops down.
    function sunstarSprite(col, spikeF, refS, lw) {
        const key = "sun:" + col.join(",") + ":" + spikeF.toFixed(2) + ":" + refS;
        const ext = Math.ceil(refS * Math.max(1.9 * spikeF, 1.8)) + 2;
        const spr = bakeSprite(key, ext * 2, (g) => {
            g.translate(ext, ext);
            const grad = g.createRadialGradient(0, 0, 0, 0, 0, refS * 1.8);
            grad.addColorStop(0, rgba([255, 255, 255], 1));
            grad.addColorStop(0.3, rgba(col, 0.55));
            grad.addColorStop(1, rgba(col, 0));
            g.fillStyle = grad;
            g.beginPath(); g.arc(0, 0, refS * 1.8, 0, TAU); g.fill();
            const ns = blades * 2;
            for (let i = 0; i < ns; i++) {
                const a = (i / ns) * TAU;
                const len = refS * spikeF * (i % 2 ? 1.0 : 1.9);
                const gr = g.createLinearGradient(0, 0, Math.cos(a) * len, Math.sin(a) * len);
                gr.addColorStop(0, rgba([255, 255, 255], 0.9));
                gr.addColorStop(0.5, rgba(col, 0.4));
                gr.addColorStop(1, rgba(col, 0));
                g.strokeStyle = gr; g.lineWidth = lw;
                g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * len, Math.sin(a) * len); g.stroke();
            }
        });
        return { spr, f: (ext * 2) / refS };
    }

    // Iris ghost: aperture-shaped internal reflection with a bright edge ring
    function ghostSprite(col) {
        const key = "ghost:" + col.join(",");
        const R = 58, sz = 128;
        return bakeSprite(key, sz, (g) => {
            g.translate(sz / 2, sz / 2);
            const grad = g.createRadialGradient(0, 0, R * 0.2, 0, 0, R);
            grad.addColorStop(0, rgba(col, 0.195));
            grad.addColorStop(0.82, rgba(col, 0.39));
            grad.addColorStop(1, rgba(col, 0));
            g.fillStyle = grad; polyPath(g, R, blades, 0, 0.85); g.fill();
            g.lineWidth = Math.max(1, R * 0.03);
            g.strokeStyle = rgba(col, 1);
            polyPath(g, R * 0.9, blades, 0, 0.9); g.stroke();
        });
    }
    const GHOST_D = 128 / 58;

    // Film grain tile - random luminance around neutral grey, overlaid faintly
    const grainTile = bakeSprite("grain", 128, (g, sz) => {
        const img = g.createImageData(sz, sz);
        for (let i = 0; i < img.data.length; i += 4) {
            const v = 108 + (Math.random() * 72) | 0;
            img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
            img.data[i + 3] = 255;
        }
        g.putImageData(img, 0, 0);
    });
    let grainPattern = null;

    // Cool light-leak blob that occasionally washes across the frame edge
    const leakSpr = glowSprite("leak", [
        [0, "rgba(150,160,255,0.55)"], [0.45, "rgba(120,120,255,0.28)"], [1, "rgba(90,80,255,0)"]
    ], 256);

    function build(w, h) {
        W = w; H = h;
        bokeh = [];
        const n = Math.round(Math.min(42, Math.max(18, (w * h) / 30000)) * PERF.density);
        for (let i = 0; i < n; i++) {
            const big = Math.random();
            const col = Math.random() < 0.24 ? COOLPOP[(Math.random() * COOLPOP.length) | 0] : GOLD[(Math.random() * GOLD.length) | 0];
            const rim = big > 0.5;
            bokeh.push({
                x: Math.random(), y: Math.random(),
                baseR: 0.012 + Math.pow(big, 1.7) * 0.10,
                alpha: 0.10 + (1 - big) * 0.20,
                vx: (Math.random() - 0.5) * 0.008,
                vy: (Math.random() - 0.5) * 0.005,
                ph: Math.random() * TAU,
                tws: 0.3 + Math.random() * 1.2,
                sprC: bokehSprite(col, rim, 0),
                sprP: bokehSprite(col, rim, 0.9)
            });
        }
        points = [];
        for (let i = 0; i < 9; i++) {
            const col = Math.random() < 0.3 ? COOLPOP[(Math.random() * COOLPOP.length) | 0] : GOLD[(Math.random() * GOLD.length) | 0];
            points.push({
                x: Math.random(), y: Math.random(),
                r: 0.004 + Math.random() * 0.006,
                ph: Math.random() * TAU,
                tws: 0.6 + Math.random() * 1.6,
                sunA: sunstarSprite(col, 1.0, 10, 1.6),   // wide open - short spikes
                sunB: sunstarSprite(col, 2.6, 10, 1.6)    // stopped down - long spikes
            });
        }
        // Dust motes drifting through the key light, like dust in a sunbeam
        motes = [];
        const mc = Math.round(44 * PERF.density);
        for (let i = 0; i < mc; i++) {
            motes.push({
                x: Math.random(), y: Math.random(),
                vx: (Math.random() - 0.5) * 0.010,
                vy: -0.004 - Math.random() * 0.008,
                s: 0.8 + Math.random() * 1.7,
                ph: Math.random() * TAU,
                tws: 0.5 + Math.random() * 1.4
            });
        }
        grainPattern = ctx.createPattern(grainTile, "repeat");
    }

    const moteSpr = starSprite([200, 208, 255]);
    const keySunA = sunstarSprite([210, 220, 255], 1.4, 48, 1.8);
    const keySunB = sunstarSprite([210, 220, 255], 3.4, 48, 1.8);
    const GHOST_DEFS = [[-0.5, 0.05, [140, 150, 255]], [-0.2, 0.10, [130, 120, 240]], [0.18, 0.14, [150, 110, 235]], [0.42, 0.06, [120, 165, 255]], [0.66, 0.18, [155, 130, 245]], [0.95, 0.09, [180, 115, 235]], [1.25, 0.12, [165, 175, 255]]];
    const ghostSprites = GHOST_DEFS.map((gh) => ghostSprite(gh[2]));

    // Aperture position on a log scale 0..1 (f/1.8 .. f/16). It breathes on
    // its own, but the visitor's pointer height overrides it: top of the
    // screen opens wide, bottom stops down. After ~5 s of stillness the
    // autonomous breathing takes back over.
    let manualS = -1, manualUntil = -1, curS = -1;
    function pull(clientY) {
        if (document.body.dataset.activeTab !== "lens") return;
        manualS = Math.min(1, Math.max(0, clientY / Math.max(window.innerHeight, 1)));
        const nowMs = performance.now();
        if (nowMs > manualUntil) {
            window.dispatchEvent(new CustomEvent("portfolio:interacted", { detail: { scene: "lens" } }));
        }
        manualUntil = nowMs + 5000;
    }
    window.addEventListener("pointermove", (e) => pull(e.clientY), { passive: true });
    // A tap - or the first contact of a drag - pulls the aperture immediately.
    // On touch there is no hover-move to nudge it, so this is the main way a
    // phone visitor drives the lens: tap high = wide open, tap low = stopped down.
    window.addEventListener("pointerdown", (e) => pull(e.clientY), { passive: true });

    function apertureN(t, nowMs) {
        // A loaded photograph takes the iris over: it racks to that frame's real
        // f-number and holds there, instead of breathing.
        const frame = window.__lensFrame;
        const autoS = frame
            ? Math.log(Math.min(N_MAX, Math.max(N_MIN, frame.fnum)) / N_MIN) / Math.log(N_MAX / N_MIN)
            : (Math.sin(t * 0.15) + 1) / 2;
        const wantS = (manualS >= 0 && nowMs < manualUntil) ? manualS : autoS;
        curS = curS < 0 ? wantS : curS + (wantS - curS) * 0.08;
        return N_MIN * Math.pow(N_MAX / N_MIN, curS);   // f/1.8 .. f/16
    }

    let last = 0;
    function draw(now) {
        requestAnimationFrame(draw);
        if (now - last < PERF.frame) return;
        last = now;
        if (document.body.dataset.activeTab !== "lens" || document.hidden) return;

        const cw = canvas.clientWidth, ch = canvas.clientHeight;
        if (!cw || !ch) return;
        const bw = Math.round(cw * dprMax), bh = Math.round(ch * dprMax);
        if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
        if (cw !== W || ch !== H || bokeh.length === 0) build(cw, ch);
        ctx.setTransform(dprMax, 0, 0, dprMax, 0, 0);

        const t = reduced ? 7.5 : now / 1000;
        const minDim = Math.min(cw, ch);
        const cx = cw * 0.5, cy = ch * 0.5, maxR = Math.hypot(cx, cy);

        const N = apertureN(t, now);
        const poly = Math.min(1, Math.max(0, (N - 1.8) / (16 - 1.8)));   // round (wide) → polygon (stopped)
        const bright = Math.max(0.55, Math.min(1.05, 0.6 + 0.5 * (16 - N) / 14));
        const blurScale = 0.5 + 0.5 * (1.8 / N);   // bokeh disks grow as the aperture opens (defocus ∝ ƒ⁄N)

        // ── background + soft cool glow ──
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = "#05060f";
        ctx.fillRect(0, 0, cw, ch);
        const bg = ctx.createRadialGradient(cw * 0.62, ch * 0.42, 0, cw * 0.62, ch * 0.42, maxR * 1.1);
        bg.addColorStop(0, "rgba(34,32,78,0.55)");
        bg.addColorStop(0.5, "rgba(20,17,48,0.32)");
        bg.addColorStop(1, "rgba(7,7,20,0)");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, cw, ch);

        // ── deep bokeh field - baked sprites, circle↔heptagon cross-fade ──
        ctx.globalCompositeOperation = "lighter";
        const polyW = poly * 0.9;
        for (const b of bokeh) {
            const x = wrap(b.x + b.vx * t) * cw, y = wrap(b.y + b.vy * t) * ch;
            const dx = x - cx, dy = y - cy, nd = Math.hypot(dx, dy) / maxR;
            const vig = Math.max(0.12, 1 - 0.9 * nd * nd);
            const tw = 0.7 + 0.3 * Math.sin(t * b.tws + b.ph);
            const r = b.baseR * minDim * blurScale * (0.92 + 0.08 * Math.sin(t * 0.3 + b.ph));
            const a = b.alpha * vig * tw * bright * 0.6;
            const d = r * BOKEH_SPRITE_D;
            const ang = Math.atan2(dy, dx);
            ctx.save();
            ctx.translate(x, y); ctx.rotate(ang); ctx.scale(1 - 0.5 * nd, 1);   // cat's-eye squash
            if (polyW < 0.999) stampSprite(ctx, b.sprC, 0, 0, d, a * (1 - polyW));
            if (polyW > 0.001) {
                ctx.rotate(b.ph + t * 0.03);                                    // blades twist slowly
                stampSprite(ctx, b.sprP, 0, 0, d, a * polyW);
            }
            ctx.restore();
        }
        ctx.globalAlpha = 1;

        // ── distant sparkle points with sunstars (short↔long spike fade) ──
        for (const pt of points) {
            const x = wrap(pt.x + 0.004 * Math.sin(t * 0.1 + pt.ph)) * cw;
            const y = wrap(pt.y + 0.003 * Math.cos(t * 0.12 + pt.ph)) * ch;
            const tw = 0.5 + 0.5 * Math.sin(t * pt.tws + pt.ph);
            const sz = pt.r * minDim * (0.8 + 0.5 * tw);
            const I = 0.5 * tw * bright;
            if (poly < 0.999) stampSprite(ctx, pt.sunA.spr, x, y, sz * pt.sunA.f, I * (1 - poly));
            if (poly > 0.001) stampSprite(ctx, pt.sunB.spr, x, y, sz * pt.sunB.f, I * poly);
        }
        ctx.globalAlpha = 1;

        // ── drifting key light: bloom + sunstar + anamorphic streak ──
        const kx = (0.5 + 0.30 * Math.sin(t * 0.05)) * cw;
        const ky = (0.34 + 0.16 * Math.sin(t * 0.041 + 1.3)) * ch;
        const keyCol = [175, 180, 255];
        const kInt = (0.7 + 0.3 * Math.sin(t * 0.7)) * bright;
        const bloom = ctx.createRadialGradient(kx, ky, 0, kx, ky, minDim * 0.24);
        bloom.addColorStop(0, rgba([255, 255, 255], 0.5 * kInt));
        bloom.addColorStop(0.25, rgba(keyCol, 0.26 * kInt));
        bloom.addColorStop(1, rgba(keyCol, 0));
        ctx.fillStyle = bloom; ctx.beginPath(); ctx.arc(kx, ky, minDim * 0.24, 0, TAU); ctx.fill();
        const ksz = minDim * 0.05, kI = 0.85 * kInt;
        if (poly < 0.999) stampSprite(ctx, keySunA.spr, kx, ky, ksz * keySunA.f, kI * (1 - poly));
        if (poly > 0.001) stampSprite(ctx, keySunB.spr, kx, ky, ksz * keySunB.f, kI * poly);
        ctx.globalAlpha = 1;

        // ── dust motes catching the key light, like dust in a sunbeam ──
        for (const m of motes) {
            const x = wrap(m.x + m.vx * t + 0.006 * Math.sin(t * 0.3 + m.ph)) * cw;
            const y = wrap(m.y + m.vy * t) * ch;
            const dk = Math.hypot(x - kx, y - ky) / (minDim * 0.55);
            const lit = Math.max(0, 1 - dk * dk);
            if (lit < 0.02) continue;
            const tw = 0.55 + 0.45 * Math.sin(t * m.tws + m.ph);
            stampSprite(ctx, moteSpr, x, y, m.s * 3.4, lit * tw * 0.34 * kInt);
        }
        ctx.globalAlpha = 1;
        const slen = cw * 0.42 * kInt;
        const an = ctx.createLinearGradient(kx - slen, ky, kx + slen, ky);
        an.addColorStop(0, "rgba(120,140,255,0)");
        an.addColorStop(0.5, rgba([150, 170, 255], 0.5 * kInt));
        an.addColorStop(1, "rgba(120,140,255,0)");
        ctx.fillStyle = an; ctx.fillRect(kx - slen, ky - 2.4, slen * 2, 4.8);
        const vlen = ch * 0.16 * kInt;
        const an2 = ctx.createLinearGradient(kx, ky - vlen, kx, ky + vlen);
        an2.addColorStop(0, "rgba(150,170,255,0)");
        an2.addColorStop(0.5, rgba([170, 180, 255], 0.2 * kInt));
        an2.addColorStop(1, "rgba(150,170,255,0)");
        ctx.fillStyle = an2; ctx.fillRect(kx - 1.6, ky - vlen, 3.2, vlen * 2);

        // ── spectral dispersion - the lens fans the flare into a faint spectrum ──
        const dlen = minDim * 0.34 * kInt, dy0 = ky + minDim * 0.14;
        const disp = ctx.createLinearGradient(kx - dlen * 0.5, dy0, kx + dlen * 0.5, dy0);
        disp.addColorStop(0.00, "rgba(90,120,255,0)");
        disp.addColorStop(0.18, rgba([100, 130, 255], 0.16 * kInt));
        disp.addColorStop(0.40, rgba([130, 125, 250], 0.16 * kInt));
        disp.addColorStop(0.58, rgba([150, 120, 250], 0.16 * kInt));
        disp.addColorStop(0.78, rgba([120, 145, 255], 0.16 * kInt));
        disp.addColorStop(1.00, "rgba(160,110,255,0)");
        ctx.fillStyle = disp;
        ctx.fillRect(kx - dlen * 0.5, dy0 - minDim * 0.012, dlen, minDim * 0.024);

        // ── iris-ghost lens-flare chain along the key-light → centre axis ──
        const ux = cx - kx, uy = cy - ky;
        for (let i = 0; i < GHOST_DEFS.length; i++) {
            const gh = GHOST_DEFS[i];
            const gx = cx + ux * gh[0], gy = cy + uy * gh[0], gr = gh[1] * minDim;
            ctx.save();
            ctx.translate(gx, gy); ctx.rotate(t * 0.04 + gh[0]);
            stampSprite(ctx, ghostSprites[i], 0, 0, gr * GHOST_D, 0.18 * kInt);
            ctx.restore();
        }
        ctx.globalAlpha = 1;

        // ── occasional light leak washing over the frame edge ──
        const leakPhase = (t % 17) / 17;
        if (leakPhase < 0.32) {
            const lp = leakPhase / 0.32;
            const env = Math.pow(Math.sin(Math.PI * lp), 2);
            const side = Math.floor(t / 17) % 2;                 // alternate corners
            const lx = side ? cw * (1.05 - lp * 0.25) : cw * (-0.05 + lp * 0.25);
            const ly = ch * (0.12 + lp * 0.5);
            stampSprite(ctx, leakSpr, lx, ly, minDim * 1.5, env * 0.30 * bright);
            ctx.globalAlpha = 1;
        }

        // ── bloom - veiling glare, and it belongs to the aperture ──
        // A lens wide open scatters far more light across the frame than the
        // same lens stopped down; so does its fringing. Both are driven off
        // the f-number here, which means racking the iris - or loading a real
        // photograph's EXIF into it - visibly changes how the scene glows.
        // Ahead of the grain and the vignette: those are the film and the
        // barrel, and they sit in front of the glare, not behind it.
        if (bloomPass) {
            const wide = Math.max(0, Math.min(1, (N_MAX - N) / (N_MAX - N_MIN)));
            bloomPass.render(cw, ch, bright * (0.5 + wide * 0.55), wide * 0.5);
        }

        // ── film grain - faint animated texture over the whole frame ──
        if (grainPattern) {
            ctx.globalCompositeOperation = "overlay";
            ctx.globalAlpha = 0.16;
            const gx = reduced ? 0 : (Math.random() * 128) | 0;
            const gy = reduced ? 0 : (Math.random() * 128) | 0;
            ctx.save();
            ctx.translate(-gx, -gy);
            ctx.fillStyle = grainPattern;
            ctx.fillRect(0, 0, cw + 128, ch + 128);
            ctx.restore();
            ctx.globalAlpha = 1;
        }

        // ── optical vignette ──
        ctx.globalCompositeOperation = "source-over";
        const vg = ctx.createRadialGradient(cx, cy, minDim * 0.15, cx, cy, maxR);
        vg.addColorStop(0, "rgba(6,4,16,0)");
        vg.addColorStop(0.7, "rgba(6,4,16,0.16)");
        vg.addColorStop(1, "rgba(4,3,12,0.74)");
        vg.addColorStop(0, "rgba(4,4,14,0)");
        vg.addColorStop(0.7, "rgba(4,4,14,0.16)");
        vg.addColorStop(1, "rgba(3,3,11,0.78)");
        ctx.fillStyle = vg; ctx.fillRect(0, 0, cw, ch);

        // Publish the optics state the readout computes from. When a photograph is
        // loaded, its real EXIF wins over the simulation's stand-in values - the
        // lens becomes the one that actually took that frame.
        //
        // Focus distance is the exception: no camera in the gallery records it, so
        // it stays the live, reader-driven variable in both modes. Everything that
        // pivots on it (depth of field, magnification, frame width) is therefore
        // "this real lens, at this focus distance", not a claim about the shot.
        const focus = 2.4 + (reduced ? 0 : 0.9 * Math.sin(t * 0.07));
        const frame = window.__lensFrame;
        const f = frame ? frame.f : fMM;
        const fn = frame ? frame.fnum : N;
        const sh = frame && frame.shutter ? frame.shutter : shutter;
        const iso = frame && frame.iso ? frame.iso : 100;
        window.__lensState = {
            f: f, fnum: fn, D: f / fn, focus: focus,
            // EV is defined at ISO 100, so a frame shot at another ISO is
            // normalised back to it before comparing.
            ev: Math.log2((fn * fn) / sh) - Math.log2(iso / 100),
            shutter: sh, iso: iso,
            coc: frame ? frame.coc : 0.03,
            sensorW: frame ? frame.sensorW : 36,
            crop: frame ? frame.crop : 1,
            fEq: frame ? frame.fEq : fMM,
            frame: frame || null,
            lambda: lambda, bokeh: bokeh.length, t: t
        };
    }
    requestAnimationFrame(draw);
}

/* ═══════════════════════════════════════════════════════════════════
   Photography transition - a 7-blade aperture iris opens over the new
   frame with a brief exposure flash, like a camera shutter firing.
   Pairs with the CSS "lens-in" focus pull on the panel.
   ═══════════════════════════════════════════════════════════════════ */
function initLensTransition() {
    const fx = document.createElement("canvas");
    fx.id = "lens-fx";
    fx.setAttribute("aria-hidden", "true");
    document.body.appendChild(fx);
    const ctx = fx.getContext("2d");
    if (!ctx) return;

    const TAU = Math.PI * 2, BLADES = 7, DUR = 820;
    const dprMax = PERF.dpr;
    const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    let start = -1, raf = 0;

    // Flat-sided heptagonal aperture opening centred on (cx, cy)
    function iris(cx, cy, r, rot) {
        const ang = TAU / BLADES, apo = Math.cos(Math.PI / BLADES), seg = 56;
        ctx.beginPath();
        for (let i = 0; i <= seg; i++) {
            const th = (i / seg) * TAU;
            const a = (((th - rot) % ang) + ang) % ang - ang / 2;
            const rr = r * apo / Math.cos(a);
            const x = cx + Math.cos(th) * rr, y = cy + Math.sin(th) * rr;
            i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.closePath();
    }

    function draw(now) {
        const p = Math.min(1, (now - start) / DUR);
        const w = window.innerWidth, h = window.innerHeight;
        const cx = w * 0.5, cy = h * 0.5, diag = Math.hypot(w, h);
        ctx.setTransform(dprMax, 0, 0, dprMax, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const ease = 1 - Math.pow(1 - p, 3);                 // easeOutCubic
        const open = (0.03 + ease * 1.18) * (diag * 0.5);    // grows past the screen
        const rot = -0.5 + p * 0.7;                          // iris twists open

        // dark aperture blades - fill, then punch the opening out
        ctx.fillStyle = "rgba(5,4,12,0.97)";
        ctx.fillStyle = "rgba(4,4,12,0.97)";
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "destination-out";
        iris(cx, cy, open, rot);
        ctx.fill();
        ctx.globalCompositeOperation = "source-over";

        // cool rim catching light on the blade edge
        ctx.strokeStyle = "rgba(150,160,255," + (0.55 * (1 - p)) + ")";
        ctx.strokeStyle = "rgba(150,165,255," + (0.55 * (1 - p)) + ")";
        ctx.lineWidth = Math.max(1.5, diag * 0.004);
        iris(cx, cy, open, rot);
        ctx.stroke();

        // brief exposure flash as the shutter opens
        const flash = Math.pow(Math.max(0, 1 - p * 2.1), 1.5);
        if (flash > 0.01) {
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, diag * 0.42);
            g.addColorStop(0, "rgba(224,230,255," + (0.45 * flash) + ")");
            g.addColorStop(1, "rgba(160,170,255,0)");
            g.addColorStop(0, "rgba(215,222,255," + (0.45 * flash) + ")");
            g.addColorStop(1, "rgba(150,170,255,0)");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, h);
        }

        if (p < 1) {
            raf = requestAnimationFrame(draw);
        } else {
            ctx.clearRect(0, 0, w, h);
            fx.style.opacity = "0";
        }
    }

    function run() {
        const w = window.innerWidth, h = window.innerHeight;
        fx.width = Math.round(w * dprMax);
        fx.height = Math.round(h * dprMax);
        fx.style.opacity = "1";
        start = performance.now();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
    }

    let prev = document.body.dataset.activeTab || TAB_NAMES[0];
    window.addEventListener("portfolio:tabchange", (e) => {
        const next = e.detail && e.detail.tab;
        if (reduced) { prev = next; return; }
        if (next === "lens" && prev !== "lens") run();
        prev = next;
    });
}

/* ═══════════════════════════════════════════════════════════════════
   Contact transition - entering the array plays a signal acquisition:
   the screen is RF static that a bright scanline sweeps away top to
   bottom, locking onto the page like a receiver finding its carrier.
   ═══════════════════════════════════════════════════════════════════ */
function initSignalTransition() {
    const fx = document.createElement("canvas");
    fx.id = "signal-fx";
    fx.setAttribute("aria-hidden", "true");
    document.body.appendChild(fx);
    const ctx = fx.getContext("2d");
    if (!ctx) return;

    const DUR = 760;
    const dprMax = PERF.dpr;
    const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    let start = -1, raf = 0;

    function draw(now) {
        const p = Math.min(1, (now - start) / DUR);
        const w = window.innerWidth, h = window.innerHeight;
        ctx.setTransform(dprMax, 0, 0, dprMax, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const ease = 1 - Math.pow(1 - p, 3);               // easeOutCubic
        const sy = ease * (h + 30) - 15;                   // scanline position

        if (sy < h) {
            // Unacquired region below the scanline - dark veil full of RF static
            ctx.fillStyle = "rgba(2,8,12," + (0.88 * (1 - p * 0.5)) + ")";
            ctx.fillRect(0, sy, w, h - sy);

            const nAlpha = 0.5 * (1 - p * 0.6);
            for (let i = 0; i < 150; i++) {
                const nx = Math.random() * w;
                const ny = sy + Math.random() * (h - sy);
                const len = 1 + Math.random() * 14;
                ctx.fillStyle = Math.random() < 0.82
                    ? "rgba(120,222,232," + (nAlpha * Math.random()) + ")"
                    : "rgba(235,245,250," + (nAlpha * Math.random()) + ")";
                ctx.fillRect(nx, ny, len, 1 + Math.random());
            }

            // Sync-tear bands - brief bright horizontal slips in the static
            for (let k = 0; k < 3; k++) {
                const by = sy + Math.random() * (h - sy);
                ctx.fillStyle = "rgba(140,230,240," + (0.1 * (1 - p)) + ")";
                ctx.fillRect(0, by, w, 2 + Math.random() * 3);
            }
        }

        // The scanline itself - additive bright band with a white core
        ctx.globalCompositeOperation = "lighter";
        const g = ctx.createLinearGradient(0, sy - 22, 0, sy + 10);
        g.addColorStop(0, "rgba(120,222,232,0)");
        g.addColorStop(0.75, "rgba(140,235,245," + (0.5 * (1 - p * 0.55)) + ")");
        g.addColorStop(1, "rgba(120,222,232,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, sy - 22, w, 32);
        ctx.fillStyle = "rgba(240,255,255," + (0.75 * (1 - p * 0.55)) + ")";
        ctx.fillRect(0, sy - 1, w, 1.5);
        ctx.globalCompositeOperation = "source-over";

        if (p < 1) {
            raf = requestAnimationFrame(draw);
        } else {
            ctx.clearRect(0, 0, w, h);
            fx.style.opacity = "0";
        }
    }

    function run() {
        const w = window.innerWidth, h = window.innerHeight;
        fx.width = Math.round(w * dprMax);
        fx.height = Math.round(h * dprMax);
        fx.style.opacity = "1";
        start = performance.now();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(draw);
    }

    let prev = document.body.dataset.activeTab || TAB_NAMES[0];
    window.addEventListener("portfolio:tabchange", (e) => {
        const next = e.detail && e.detail.tab;
        if (reduced) { prev = next; return; }
        if (next === "contact" && prev !== "contact") run();
        prev = next;
    });
}

/* ═══════════════════════════════════════════════════════════════════
   Loading a real photograph into the lens.

   The optics readout normally describes a simulated 50 mm full-frame
   lens. Every photo in the gallery, though, carries the settings it was
   actually shot at - and build_photos.py has already turned that EXIF
   into numbers (photo.optics: focal length, f-number, shutter, ISO, and
   the sensor geometry derived from the crop factor). Loading one swaps
   those into the simulation, so the readout stops describing a
   hypothetical lens and starts describing the one that took the frame.

   The state lives on window.__lensFrame, which initLensOptics() reads
   each frame when publishing __lensState.
   ═══════════════════════════════════════════════════════════════════ */

// How the sensor size was arrived at - surfaced so a derived number is never
// mistaken for a measured one. Mirrors _crop_factor() in build_photos.py.
const SENSOR_PROVENANCE = {
    measured: "sensor derived from this frame's own 35 mm-equivalent EXIF tag",
    model: "sensor looked up by camera model - this body omits the 35 mm-equivalent tag",
    assumed: "sensor not recorded, assumed full-frame"
};

// "45 mm · f/6.3 · 1/400 s · ISO 4000"
function opticsSummary(o) {
    const bits = [`${o.f} mm`, `f/${o.fnum}`];
    if (o.shutter) bits.push(o.shutter >= 1 ? `${o.shutter} s` : `1/${Math.round(1 / o.shutter)} s`);
    if (o.iso) bits.push(`ISO ${o.iso}`);
    return bits.join(" · ");
}

function loadOpticsFrame(photo) {
    if (!photo || !photo.optics) return;
    window.__lensFrame = Object.assign({}, photo.optics, {
        title: photo.title || "",
        camera: (photo.meta && photo.meta.camera) || "",
        lens: (photo.meta && photo.meta.lens) || "",
        thumb: (photo.thumbs && photo.thumbs.length) ? photo.thumbs[0].href : photo.image
    });
    renderLensSource();
}

function clearOpticsFrame() {
    window.__lensFrame = null;
    renderLensSource();
}

// Paint the "which lens is loaded" bar above the readout. Hidden entirely while
// the simulation's own lens is in use - there is nothing to say then.
function renderLensSource() {
    const el = document.querySelector("#lens-source");
    if (!el) return;
    const f = window.__lensFrame;
    if (!f) {
        el.hidden = true;
        el.innerHTML = "";
        return;
    }
    const name = f.title || f.camera || "This frame";
    const glass = [f.camera, f.lens].filter(Boolean).join(" · ");
    const note = [glass, `${f.fEq} mm equivalent (${f.crop}× crop)`, SENSOR_PROVENANCE[f.sensor] || ""]
        .filter(Boolean).join(" · ");
    el.hidden = false;
    el.innerHTML = `
        <img class="lens-source-thumb" src="${escapeHtml(f.thumb)}" alt="" loading="lazy" decoding="async">
        <span class="lens-source-text">
            <span class="lens-source-label">Lens loaded from a real frame</span>
            <strong>${escapeHtml(name)} — ${escapeHtml(opticsSummary(f))}</strong>
            <span class="lens-source-note">${escapeHtml(note)}</span>
        </span>
        <button class="lens-source-reset" type="button">Back to the simulated lens</button>
    `;
    el.querySelector(".lens-source-reset").addEventListener("click", clearOpticsFrame);
}

// Optics readout & equation sources
const OPTICS_SOURCES = [
    { name: "Hecht, E. - Optics, 5th ed. (2017)", url: "https://en.wikipedia.org/wiki/Lens" },
    { name: "Smith, W. J. - Modern Optical Engineering (2008)", url: "https://en.wikipedia.org/wiki/F-number" },
    { name: "Airy, G. B. (1835)", url: "https://ui.adsabs.harvard.edu/abs/1835TCaPS...5..283A" },
    { name: "Rayleigh, Lord (1879)", url: "https://doi.org/10.1080/14786447908639684" },
    { name: "Abbe, E. (1873)", url: "https://doi.org/10.1007/BF02956173" },
    { name: "Ray, S. F. - Applied Photographic Optics (2002)", url: "https://en.wikipedia.org/wiki/Depth_of_field" },
    { name: "ISO 12232 / APEX exposure system", url: "https://en.wikipedia.org/wiki/Exposure_value" },
    { name: "Planck relation, E = hc⁄λ", url: "https://en.wikipedia.org/wiki/Photon_energy" }
];

/* ═══════════════════════════════════════════════════════════════════
   Optics readout - live telemetry for the Photography-tab lens, the
   real physics of capturing a photograph. Values respond to the
   aperture as it breathes in the simulation.
   ═══════════════════════════════════════════════════════════════════ */
function initOpticsReadout() {
    const grid = document.querySelector("#optics-grid");
    const sourcesEl = document.querySelector("#optics-sources");
    if (!grid) return;

    const TAU = Math.PI * 2;
    const hPl = 6.626e-34, cLight = 2.998e8, eVJ = 1.602e-19;

    // Full-frame stand-ins, used until a real photograph is loaded into the lens.
    const DEF = {
        f: 50, fnum: 5.6, D: 50 / 5.6, focus: 2.4, ev: Math.log2(5.6 * 5.6 * 250),
        lambda: 550, coc: 0.03, sensorW: 36, crop: 1, fEq: 50, iso: 100,
        shutter: 1 / 250, frame: null
    };

    // Sensor geometry travels with the state now: a 6.86 mm phone lens and a 45 mm
    // APS-C lens only produce sane depth of field against their own circle of
    // confusion, which scales with the format (see CROP_FACTORS in build_photos.py).
    const cocOf = (s) => s.coc || 0.03;
    const sensorOf = (s) => s.sensorW || 36;

    function hyperfocalMM(s) {
        return (s.f * s.f) / (s.fnum * cocOf(s)) + s.f;
    }

    function dofMeters(s) {
        const f = s.f, u = (s.focus || 2.4) * 1000;
        const Hd = hyperfocalMM(s);
        if (u >= Hd) return Infinity;
        const near = u * (Hd - f) / (Hd + u - 2 * f);
        const far = u * (Hd - f) / (Hd - u);
        return (far - near) / 1000;
    }

    const metrics = [
        { label: "Focal length", unit: "mm", unitName: "focal length ƒ", src: 0, get: s => s.f,
          desc: "The true focal length of the glass. It sets the scale for nearly every other value here - and on a cropped sensor it is not the number you'd compare between cameras." },
        { label: "35 mm equivalent", unit: "mm", unitName: "ƒ × crop factor", src: 0, get: s => s.fEq,
          desc: "The same field of view expressed in full-frame terms - the only way to compare a 6.86 mm phone lens with a 45 mm one. Multiply the true focal length by the sensor's crop factor." },
        { label: "Crop factor", unit: "×", unitName: "43.3 mm ⁄ sensor diagonal", src: 0, get: s => s.crop,
          desc: "How much smaller this sensor is than a 35 mm frame. Everything about the format - field of view, depth of field, diffraction - scales through this one number." },
        { label: "Aperture", unit: "", unitName: "f-number  N = ƒ ⁄ D", src: 1, get: s => s.fnum,
          desc: "Focal length divided by the pupil diameter. Smaller means a wider opening and more light - the value the iris is racked to." },
        { label: "Aperture diameter", unit: "mm", unitName: "entrance pupil  D = ƒ ⁄ N", src: 1, get: s => s.D,
          desc: "How wide the opening actually is: a 50 mm lens spans 28 mm at f/1.8, but closes to barely 3 mm at f/16." },
        { label: "Shutter speed", unitName: "seconds (exposure time)", src: 6,
          get: s => s.shutter, fmt: s => s.shutter >= 1 ? `${s.shutter.toFixed(1)}` : `1⁄${Math.round(1 / s.shutter)}`,
          desc: "How long the sensor was exposed. Together with the aperture it fixes how much light the frame received." },
        { label: "ISO", unit: "", unitName: "sensor sensitivity", src: 6, get: s => s.iso,
          desc: "Sensor sensitivity. Raising it brightens the image but amplifies shot noise along with the signal - the reason dim scenes look grainy." },
        { label: "Exposure value", unit: "EV", unitName: "normalised to ISO 100", src: 6, get: s => s.ev,
          desc: "One number folding aperture, shutter and ISO together: each +1 EV halves the light. Lower means the scene was darker." },
        { label: "Focus distance", unit: "m", unitName: "subject distance u", src: 0, get: s => s.focus,
          desc: "Where the lens is focused - the one value no camera here wrote into its EXIF, so it stays yours to sweep. Depth of field and magnification all pivot around it." },
        { label: "Angle of view", unit: "°", unitName: "horizontal  2·atan(w ⁄ 2ƒ)", src: 0,
          get: s => 2 * Math.atan(sensorOf(s) / (2 * s.f)) * 180 / Math.PI,
          desc: "How much of the scene the lens takes in across this sensor's width. It follows from the true focal length and the real sensor - not from the equivalent." },
        { label: "Depth of field", unit: "m", unitName: "in-focus depth", src: 5, get: s => dofMeters(s),
          desc: "The slab of distance that looks sharp, at the focus distance above. Wide open it is a sliver; stopped down it deepens - and a small sensor deepens it further still." },
        { label: "Hyperfocal distance", unit: "m", unitName: "focus here → ∞ sharp", src: 5, get: s => hyperfocalMM(s) / 1000,
          desc: "Focus here and everything from half this distance to infinity is sharp - the landscape photographer's trick for front-to-back clarity." },
        { label: "Circle of confusion", unit: "mm", unitName: "sharpness criterion c", src: 5, get: s => cocOf(s),
          desc: "How large a blurred point may grow before the eye calls it unsharp - 0.03 mm on full frame, and proportionally tighter on a smaller sensor. Every depth-of-field number leans on this threshold." },
        { label: "Sensor width", unit: "mm", unitName: "long edge of the frame", src: 0, get: s => sensorOf(s),
          desc: "The physical width of the sensor the light landed on. 36 mm is full frame; an APS-C body is about 22 mm and a phone only a few." },
        { label: "Diffraction limit", unit: "µm", unitName: "Airy disk Ø = 2.44 λN", src: 2, get: s => 2.44 * 0.55 * s.fnum,
          desc: "Even a perfect lens smears a point into an Airy disk this wide. Stop down too far and diffraction, not focus, is what softens the image." },
        { label: "Angular resolution", unit: "″", unitName: "Rayleigh  θ = 1.22 λ ⁄ D", src: 3, get: s => (1.22 * 550e-9 / (s.D / 1000)) * 206265,
          desc: "The finest detail the aperture can separate, in arcseconds. A wider opening resolves more - the same physics that drives telescope apertures larger." },
        { label: "Numerical aperture", unit: "", unitName: "NA ≈ 1 ⁄ 2N", src: 4, get: s => 1 / (2 * s.fnum),
          desc: "A measure of the cone of light the lens gathers. Higher NA means more light and finer detail - the figure of merit for camera and microscope optics alike." },
        { label: "Light-gathering area", unit: "mm²", unitName: "entrance-pupil area", src: 1, get: s => Math.PI * (s.D / 2) * (s.D / 2),
          desc: "The open area collecting photons. Because it scales with diameter squared, opening one stop doubles the light - and halves the exposure time you need." },
        { label: "Wavelength", unit: "nm", unitName: "green light  λ", src: 0, get: () => 550,
          desc: "The reference colour for these optics - 550 nm green, near the peak of human daylight vision and the band lenses are usually sharpest in." },
        { label: "Photon energy", unit: "eV", unitName: "per photon  E = hc ⁄ λ", src: 7, get: () => (hPl * cLight / 550e-9) / eVJ,
          desc: "Each green photon carries about 2.25 electron-volts. A photograph is a count of these quanta - and counting noise is why dim scenes look grainy." },
        { label: "Scene luminance", unit: "cd/m²", unitName: "metered brightness  L = K·2^EV ⁄ S", src: 6, get: s => 12.5 * Math.pow(2, s.ev) / 100,
          desc: "The brightness the meter assumes for a correct exposure at this EV (calibration K = 12.5). Open shade sits near here; bright sun is many times higher." },
        { label: "Magnification", unit: "×", unitName: "subject size on sensor  m = ƒ ⁄ (u−ƒ)", src: 0, get: s => s.f / ((s.focus || 2.4) * 1000 - s.f),
          desc: "How large the subject lands on the sensor versus life size. At a few metres a normal lens renders things tiny; focusing closer magnifies toward 1:1 macro." },
        { label: "Frame width", unit: "m", unitName: "captured across the sensor", src: 0, get: s => (s.focus || 2.4) * sensorOf(s) / s.f,
          desc: "How wide a slice of the scene fills the frame at the focus distance, 2u·tan(θ⁄2). Step back and you take in more - the math behind 'I can't fit it all in'." },
        { label: "Background blur", unit: "mm", unitName: "bokeh disk on sensor", src: 5, get: s => { const u = (s.focus || 2.4) * 1000; return (s.f * s.f) / (s.fnum * (u - s.f)); },
          desc: "How far a distant point of light smears across the sensor - the size of the bokeh discs in the backdrop. Opening the aperture grows them; a small sensor's short lens shrinks them, which is why phones fake it." }
    ];

    function fmt(x) {
        if (!isFinite(x)) return "∞";
        const ax = Math.abs(x);
        if (ax !== 0 && (ax >= 1e5 || ax < 1e-3)) {
            const e = Math.floor(Math.log10(ax));
            return (x / Math.pow(10, e)).toFixed(2) + "×10<sup>" + e + "</sup>";
        }
        if (ax >= 100) return x.toFixed(0);
        if (ax >= 10) return x.toFixed(1);
        if (ax >= 1) return x.toFixed(2);
        return x.toFixed(3);
    }

    // ─── per-card concept micro-animations (optics edition) ───
    const SIMS = {
        lens(ctx, w, hh, t) {
            const cy = hh / 2, lx = w * 0.32, fx = w * 0.76;
            ctx.strokeStyle = "rgba(170,160,255,0.16)"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
            ctx.strokeStyle = "rgba(205,205,255,0.5)"; ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(lx, cy - hh * 0.32); ctx.quadraticCurveTo(lx + 5, cy, lx, cy + hh * 0.32);
            ctx.quadraticCurveTo(lx - 5, cy, lx, cy - hh * 0.32); ctx.stroke();
            ctx.globalCompositeOperation = "lighter";
            ctx.strokeStyle = "rgba(160,200,255,0.5)"; ctx.lineWidth = 1;
            ctx.setLineDash([4, 8]); ctx.lineDashOffset = -((t * 30) % 12);
            for (const o of [-0.7, 0, 0.7]) {
                const y = cy + o * hh * 0.3;
                ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(lx, y); ctx.lineTo(fx, cy); ctx.stroke();
            }
            ctx.setLineDash([]);
            const p = 0.6 + 0.4 * Math.sin(t * 3);
            const g = ctx.createRadialGradient(fx, cy, 0, fx, cy, 6);
            g.addColorStop(0, `rgba(238,242,255,${0.9 * p})`); g.addColorStop(1, "rgba(150,140,255,0)");
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, cy, 6, 0, TAU); ctx.fill();
            ctx.globalCompositeOperation = "source-over";
        },
        iris(ctx, w, hh, t, s) {
            const cx = w / 2, cy = hh / 2, R = Math.min(w, hh) * 0.42, bl = 7;
            const N = s.fnum || 5.6, open = R * (0.22 + 0.72 * (1.8 / N)), rot = t * 0.2;
            ctx.globalCompositeOperation = "lighter";
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, open);
            g.addColorStop(0, "rgba(212,206,255,0.5)"); g.addColorStop(1, "rgba(150,140,255,0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            for (let i = 0; i <= bl; i++) { const a = rot + i / bl * TAU; const x = cx + Math.cos(a) * open, y = cy + Math.sin(a) * open; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
            ctx.closePath(); ctx.fill();
            ctx.globalCompositeOperation = "source-over";
            ctx.strokeStyle = "rgba(190,185,255,0.6)"; ctx.lineWidth = 1.3;
            ctx.beginPath();
            for (let i = 0; i <= bl; i++) { const a = rot + i / bl * TAU; const x = cx + Math.cos(a) * open, y = cy + Math.sin(a) * open; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
            ctx.closePath(); ctx.stroke();
            ctx.strokeStyle = "rgba(120,115,170,0.4)"; ctx.lineWidth = 1;
            for (let i = 0; i < bl; i++) { const a = rot + i / bl * TAU; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * open, cy + Math.sin(a) * open); ctx.lineTo(cx + Math.cos(a + 0.5) * R, cy + Math.sin(a + 0.5) * R); ctx.stroke(); }
        },
        airy(ctx, w, hh, t, s) {
            const cx = w / 2, cy = hh / 2, N = s.fnum || 5.6, base = Math.min(w, hh) * 0.1 * (0.6 + N / 12);
            const p = 0.7 + 0.3 * Math.sin(t * 2);
            ctx.globalCompositeOperation = "lighter";
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, base * 1.5);
            g.addColorStop(0, `rgba(240,242,255,${0.9 * p})`); g.addColorStop(0.5, `rgba(180,175,255,${0.3 * p})`); g.addColorStop(1, "rgba(150,140,255,0)");
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, base * 1.5, 0, TAU); ctx.fill();
            ctx.strokeStyle = `rgba(190,190,255,${0.2 * p})`; ctx.lineWidth = 1;
            for (let k = 1; k <= 2; k++) { ctx.beginPath(); ctx.arc(cx, cy, base * (1 + k * 0.7), 0, TAU); ctx.stroke(); }
            ctx.globalCompositeOperation = "source-over";
        },
        wave(ctx, w, hh, t, s) {
            const cy = hh / 2, lam = s.lambda || 550, hue = Math.max(0, Math.min(280, 270 - (lam - 400) / 300 * 270));
            ctx.strokeStyle = `hsla(${hue},90%,72%,0.85)`; ctx.lineWidth = 1.6;
            ctx.beginPath();
            for (let x = 0; x <= w; x += 2) { const y = cy + Math.sin(x * 0.1 - t * 3) * hh * 0.26; x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
            ctx.stroke();
        },
        expo(ctx, w, hh, t, s) {
            const cx = w / 2, cy = hh * 0.82, R = Math.min(w * 0.5, hh * 0.95);
            const ev = s.ev || 12, norm = Math.max(0, Math.min(1, (ev - 9) / 7));
            ctx.strokeStyle = "rgba(150,145,200,0.3)"; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI, TAU); ctx.stroke();
            const a = Math.PI + norm * Math.PI;
            const tipx = cx + Math.cos(a) * R * 0.92, tipy = cy + Math.sin(a) * R * 0.92;
            ctx.globalCompositeOperation = "lighter";
            ctx.strokeStyle = "rgba(222,216,255,0.9)"; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tipx, tipy); ctx.stroke();
            const g = ctx.createRadialGradient(tipx, tipy, 0, tipx, tipy, 5);
            g.addColorStop(0, "rgba(238,242,255,0.9)"); g.addColorStop(1, "rgba(180,175,255,0)");
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(tipx, tipy, 5, 0, TAU); ctx.fill();
            ctx.globalCompositeOperation = "source-over";
        },
        dof(ctx, w, hh, t, s) {
            const cy = hh / 2, N = s.fnum || 5.6, band = Math.min(0.8, 0.12 + (N / 16) * 0.6) * w, cx = w * (0.45 + 0.05 * Math.sin(t * 0.8));
            ctx.strokeStyle = "rgba(170,160,255,0.16)"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(w, cy); ctx.stroke();
            ctx.globalCompositeOperation = "lighter";
            const g = ctx.createLinearGradient(cx - band / 2, 0, cx + band / 2, 0);
            g.addColorStop(0, "rgba(150,140,255,0)"); g.addColorStop(0.5, "rgba(190,182,255,0.5)"); g.addColorStop(1, "rgba(150,140,255,0)");
            ctx.fillStyle = g; ctx.fillRect(cx - band / 2, cy - hh * 0.3, band, hh * 0.6);
            ctx.globalCompositeOperation = "source-over";
            ctx.strokeStyle = "rgba(205,200,255,0.6)"; ctx.lineWidth = 1.1;
            ctx.beginPath(); ctx.moveTo(cx - band / 2, cy - hh * 0.3); ctx.lineTo(cx - band / 2, cy + hh * 0.3); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(cx + band / 2, cy - hh * 0.3); ctx.lineTo(cx + band / 2, cy + hh * 0.3); ctx.stroke();
        }
    };
    // Which concept micro-animation each card gets, indexed in step with `metrics`.
    const simNames = [
        "lens", "lens", "lens",              // focal length, 35mm equivalent, crop factor
        "iris", "iris",                      // aperture, aperture diameter
        "expo", "expo", "expo",              // shutter, ISO, exposure value
        "lens", "lens",                      // focus distance, angle of view
        "dof", "dof", "dof",                 // depth of field, hyperfocal, circle of confusion
        "lens",                              // sensor width
        "airy", "airy",                      // diffraction limit, angular resolution
        "iris", "iris",                      // numerical aperture, light-gathering area
        "wave", "wave",                      // wavelength, photon energy
        "expo",                              // scene luminance
        "lens", "lens",                      // magnification, frame width
        "iris"                               // background blur
    ];
    const sims = [];

    const valueEls = [];
    metrics.forEach((m, i) => {
        const card = document.createElement("div");
        card.className = "telemetry-card";
        const value = document.createElement("span");
        value.className = "t-value";
        if (m.text) { value.textContent = m.text; value.classList.add("t-text"); } else value.textContent = "-";
        card.innerHTML = `<span class="t-label">${m.label}</span>`;
        card.appendChild(value);
        const unitRow = document.createElement("div");
        unitRow.className = "t-unit-row";
        const unit = document.createElement("span");
        unit.className = "t-unit";
        unit.innerHTML = m.unit ? m.unit : "&nbsp;";
        const unitName = document.createElement("span");
        unitName.className = "t-unit-name";
        unitName.textContent = m.unitName || "";
        if (!m.text) unitRow.appendChild(unit);
        if (m.unitName) unitRow.appendChild(unitName);
        card.appendChild(unitRow);
        const simCanvas = document.createElement("canvas");
        simCanvas.className = "t-sim";
        simCanvas.setAttribute("aria-hidden", "true");
        card.appendChild(simCanvas);
        sims.push({ canvas: simCanvas, draw: SIMS[simNames[i]] || SIMS.lens, ctx: null });
        if (m.desc) {
            const desc = document.createElement("p");
            desc.className = "t-desc";
            desc.textContent = m.desc;
            card.appendChild(desc);
        }
        grid.appendChild(card);
        valueEls.push(value);
    });

    if (sourcesEl) {
        sourcesEl.innerHTML = "Sources - " + OPTICS_SOURCES.map((s, i) => `<sup>${i + 1}</sup> <a href="${s.url}" target="_blank" rel="noreferrer">${s.name}</a>`).join(" · ");
    }
    metrics.forEach((m, i) => valueEls[i].parentElement.querySelector(".t-label").insertAdjacentHTML("beforeend", `<sup>${m.src + 1}</sup>`));

    let lastUpdate = 0;
    function update(now) {
        requestAnimationFrame(update);
        if (now - lastUpdate < 120) return;
        lastUpdate = now;
        if (document.body.dataset.activeTab !== "lens" || document.hidden) return;
        const s = window.__lensState || DEF;
        for (let i = 0; i < metrics.length; i++) {
            if (metrics[i].text) continue;
            // A metric may carry its own formatter (shutter speed wants 1⁄250, not 0.004).
            valueEls[i].innerHTML = metrics[i].fmt ? metrics[i].fmt(s) : fmt(metrics[i].get(s));
        }
    }
    requestAnimationFrame(update);

    // ─── concept micro-animation loop (~30fps, only while visible) ───
    let simsVisible = true;
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((es) => { simsVisible = es[0].isIntersecting; }, { rootMargin: "150px" });
        io.observe(grid);
    }
    observeSimCards(sims);
    const dprMax = PERF.dpr;
    let simLast = 0;
    function drawSims(now) {
        requestAnimationFrame(drawSims);
        if (now - simLast < PERF.simFrame) return;
        simLast = now;
        if (document.body.dataset.activeTab !== "lens" || document.hidden || !simsVisible) return;
        const tt = now / 1000;
        const s = window.__lensState || DEF;
        for (const sim of sims) {
            if (!sim.vis) continue;
            const cc = sim.canvas, cw = cc.clientWidth, ch = cc.clientHeight;
            if (!cw || !ch) continue;
            const bw = Math.round(cw * dprMax), bh = Math.round(ch * dprMax);
            if (cc.width !== bw || cc.height !== bh) { cc.width = bw; cc.height = bh; sim.ctx = cc.getContext("2d"); }
            const cx = sim.ctx; if (!cx) continue;
            cx.setTransform(dprMax, 0, 0, dprMax, 0, 0);
            cx.clearRect(0, 0, cw, ch);
            sim.draw(cx, cw, ch, tt, s);
        }
    }
    requestAnimationFrame(drawSims);
}

/* ═══════════════════════════════════════════════════════════════════
   Optics equations - the classical optics of lenses, apertures, and
   diffraction, plus the photon physics of light, rendered as formatted
   math with plain-language explanations.
   ═══════════════════════════════════════════════════════════════════ */
function renderOpticsEquations() {
    const grid = document.querySelector("#optics-equation-grid");
    if (!grid) return;

    const F = (n, d) => `<span class="frac"><span class="frac-n">${n}</span><span class="frac-d">${d}</span></span>`;

    const equations = [
        {
            name: "Thin-Lens Equation",
            formula: `${F("1", "<i>f</i>")} = ${F("1", "<i>d</i><sub>o</sub>")} + ${F("1", "<i>d</i><sub>i</sub>")}`,
            vars: [
                [`<i>f</i>`, "focal length of the lens"],
                [`<i>d</i><sub>o</sub>`, "distance from lens to the subject"],
                [`<i>d</i><sub>i</sub>`, "distance from lens to the focused image"]
            ],
            explain: "The master equation of focusing. As a subject moves closer, the sharp image forms farther behind the lens - exactly what a focus ring moves to track. Put the subject at infinity and the image lands at the focal length, the very definition of <i>f</i>.",
            src: 0
        },
        {
            name: "Lensmaker's Equation",
            formula: `${F("1", "<i>f</i>")} = (<i>n</i> &minus; 1)<span class="eq-big-delim">(</span>${F("1", "<i>R</i><sub>1</sub>")} &minus; ${F("1", "<i>R</i><sub>2</sub>")}<span class="eq-big-delim">)</span>`,
            vars: [
                [`<i>f</i>`, "focal length"],
                [`<i>n</i>`, "refractive index of the glass"],
                [`<i>R</i><sub>1</sub>, <i>R</i><sub>2</sub>`, "radii of the two lens surfaces"]
            ],
            explain: "Where focal length comes from in the first place - the curvature of the glass and how strongly it bends light. Grinding the surfaces more steeply, or using denser glass, shortens <i>f</i>. It is the bridge between a lens's shape and its behaviour.",
            src: 0
        },
        {
            name: "f-number",
            formula: `<i>N</i> = ${F("<i>f</i>", "<i>D</i>")}`,
            vars: [
                [`<i>N</i>`, "f-number (the f-stop)"],
                [`<i>f</i>`, "focal length"],
                [`<i>D</i>`, "diameter of the entrance pupil"]
            ],
            explain: "Why aperture is written as a ratio, not a width: f/2 on any lens passes the same brightness, so exposure is comparable across lenses. The catch - light gathered grows with pupil <i>area</i>, so each whole stop shifts <i>N</i> by √2 to halve or double the light.",
            src: 1
        },
        {
            name: "Exposure Value",
            formula: `<i>EV</i> = log<sub>2</sub><span class="eq-big-delim">(</span>${F("<i>N</i><sup>2</sup>", "<i>t</i>")}<span class="eq-big-delim">)</span>`,
            vars: [
                [`<i>EV</i>`, "exposure value"],
                [`<i>N</i>`, "f-number"],
                [`<i>t</i>`, "shutter time (seconds)"]
            ],
            explain: "One number capturing every aperture-and-shutter pair that gives the same brightness. Open up a stop, shorten the shutter to match, and EV holds - the freedom to trade depth of field against motion blur without changing exposure.",
            src: 6
        },
        {
            name: "Snell's Law",
            formula: `<i>n</i><sub>1</sub> sin <i>&theta;</i><sub>1</sub> = <i>n</i><sub>2</sub> sin <i>&theta;</i><sub>2</sub>`,
            vars: [
                [`<i>n</i><sub>1</sub>, <i>n</i><sub>2</sub>`, "refractive indices either side of the surface"],
                [`<i>&theta;</i><sub>1</sub>, <i>&theta;</i><sub>2</sub>`, "incoming and refracted ray angles"]
            ],
            explain: "The reason a lens works at all. Light slows entering glass and bends toward the surface normal, then bends again leaving - every ray in the simulation is obeying this at the lens faces. Because the index depends on colour, it also causes the faint chromatic spread at the focus.",
            src: 0
        },
        {
            name: "Airy Disk Diameter",
            formula: `<i>d</i> &approx; 2.44 <i>&lambda;N</i>`,
            vars: [
                [`<i>d</i>`, "diameter of the focused spot"],
                [`<i>&lambda;</i>`, "wavelength of light"],
                [`<i>N</i>`, "f-number"]
            ],
            explain: "Diffraction's hard floor: even a flawless lens cannot focus light to a point, only to a disk this wide. Stop down for depth of field and the disk grows - past about f/11 on full frame, diffraction is what is softening the photo, not focus.",
            src: 2
        },
        {
            name: "Rayleigh Criterion",
            formula: `<i>&theta;</i> = 1.22 ${F("<i>&lambda;</i>", "<i>D</i>")}`,
            vars: [
                [`<i>&theta;</i>`, "smallest resolvable angle"],
                [`<i>&lambda;</i>`, "wavelength of light"],
                [`<i>D</i>`, "aperture diameter"]
            ],
            explain: "Two points are just resolvable when one's Airy peak falls on the other's first dark ring. The bigger the aperture, the finer the detail - the same law that pushes telescopes toward ever-larger mirrors and sets a lens's true sharpness limit wide open.",
            src: 3
        },
        {
            name: "Hyperfocal Distance",
            formula: `<i>H</i> &approx; ${F("<i>f</i><sup>2</sup>", "<i>Nc</i>")}`,
            vars: [
                [`<i>H</i>`, "hyperfocal distance"],
                [`<i>f</i>`, "focal length"],
                [`<i>N</i>`, "f-number"],
                [`<i>c</i>`, "circle of confusion"]
            ],
            explain: "Focus at <i>H</i> and everything from <i>H</i>/2 to infinity is acceptably sharp - the maximum depth of field a setting can buy. Landscape shooters live by it; stopping down or going wider both pull <i>H</i> nearer and deepen the zone of sharpness.",
            src: 5
        },
        {
            name: "Photon Energy",
            formula: `<i>E</i> = ${F("<i>hc</i>", "<i>&lambda;</i>")}`,
            vars: [
                [`<i>E</i>`, "energy of one photon"],
                [`<i>h</i>`, "Planck's constant"],
                [`<i>c</i>`, "speed of light"],
                [`<i>&lambda;</i>`, "wavelength"]
            ],
            explain: "Light arrives in countable quanta, and shorter wavelengths carry more energy each. A photograph is a tally of photons in every pixel; because counts fluctuate by √N, dim scenes - fewer photons - are inescapably noisier. White balance and grain both trace back here.",
            src: 7
        }
    ];

    equations.forEach((eq) => {
        const card = document.createElement("article");
        card.className = "equation-card";
        const src = OPTICS_SOURCES[eq.src];
        const varsHtml = `<ul class="equation-vars">${eq.vars.map(([sym, def]) => `<li>${sym} - ${def}</li>`).join("")}</ul>`;
        card.innerHTML = `
            <span class="equation-name">${eq.name}</span>
            <div class="equation-formula">${eq.formula}</div>
            ${varsHtml}
            <p class="equation-explain">${eq.explain}</p>
            <a class="equation-source" href="${src.url}" target="_blank" rel="noreferrer">${src.name}</a>
        `;
        grid.appendChild(card);
    });
}

/* ═══════════════════════════════════════════════════════════════════
   Signal array - the Contact-tab backdrop: a small phased array under
   a night sky, tracking a passing relay satellite from horizon to
   horizon and exchanging a ping/echo with it. Full-viewport Canvas 2D.
   ═══════════════════════════════════════════════════════════════════ */
function initSignalArray() {
    const canvas = document.querySelector("#array-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const TAU = Math.PI * 2;
    const dprMax = PERF.dpr;
    const reduced = PERF.reduced;
    const bloomPass = reduced ? null : createBloomPass(canvas, ctx);
    const rgba = (c, a) => "rgba(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + "," + a + ")";

    /* ── Real circular-orbit pass geometry. The satellite's Earth-central
       angle φ from the observer's zenith advances linearly in time (that is
       what "circular orbit" means), and elevation, slant range, and range
       rate all follow analytically:
         ρ  = √(Re² + r² − 2·Re·r·cosφ)          (law of cosines)
         el = atan2(r·cosφ − Re, r·|sinφ|)
         dρ/dt = Re·r·sinφ·ω ⁄ ρ                  (signed: − approaching)
       The 26 s screen pass compresses the real ~26 min pass; Doppler and
       range published for the readout use the REAL angular rate ω. ── */
    const R_EARTH = 6371, ORBIT_ALT = 2000, MU = 398600;   // km, km, km³/s²
    const rOrb = R_EARTH + ORBIT_ALT;
    const orbitV = Math.sqrt(MU / rOrb);                   // km/s (~6.9)
    const omega = orbitV / rOrb;                           // rad/s, real
    const EL_MIN = 4 * Math.PI / 180;                      // tracking mask
    const PHI0 = Math.acos(R_EARTH * Math.cos(EL_MIN) / rOrb) - EL_MIN;
    const PASS_SIM = 26;                                   // s on screen

    function passState(p) {
        const phi = -PHI0 + p * 2 * PHI0;
        const cphi = Math.cos(phi), sphi = Math.sin(phi);
        const rangeKm = Math.sqrt(R_EARTH * R_EARTH + rOrb * rOrb - 2 * R_EARTH * rOrb * cphi);
        const elevDeg = Math.atan2(rOrb * cphi - R_EARTH, rOrb * Math.abs(sphi)) * 180 / Math.PI;
        const radialV = R_EARTH * rOrb * sphi * omega / rangeKm;   // km/s, signed
        return { elevDeg, rangeKm, radialV };
    }

    let W = 0, H = 0, horizon = 0, bgCanvas = null, dishes = [], twinklers = [];
    let pulses = [];                      // { t0, kind: "out" | "echo" | "msg", hx, hy, tx, ty }
    let lastFire = -10, lastEcho = -10;
    let meteor = null, nextMeteor = 5;
    let sats = [], nextSat = 12;          // other spacecraft on their own slow tracks
    let lastTargetX = 0, lastTargetY = 0; // where the beam points, for the transmit train
    let staticDrawn = false;              // reduced motion: render the scene once
    let manual = null;                    // { x, y, untilMs } - visitor-steered target

    // Slant range to a target at ORBIT_ALT sitting at this elevation - the same
    // law-of-cosines shell geometry the pass uses, solved from elevation.
    function rangeFromElev(elevDeg) {
        const s = Math.sin(elevDeg * Math.PI / 180);
        return -R_EARTH * s + Math.sqrt(R_EARTH * R_EARTH * s * s + ORBIT_ALT * ORBIT_ALT + 2 * R_EARTH * ORBIT_ALT);
    }

    // Click the sky to steer the array - dishes slew to the point, a ping fires
    // at it, and the readout recomputes the link for that geometry. Auto-track
    // of the satellite pass resumes after 6 s of stillness.
    window.addEventListener("click", (e) => {
        if (document.body.dataset.activeTab !== "contact") return;
        if (!horizon || e.clientY >= horizon) return;      // sky only
        if (e.target.closest("a, button, .telemetry-card, .equation-card, .scroll-cue, input")) return;
        manual = { x: e.clientX, y: e.clientY, untilMs: performance.now() + 6000 };
        if (!reduced && dishes.length) {
            const tNow = performance.now() / 1000;
            lastFire = tNow;
            pulses.push({ t0: tNow, kind: "out", tx: e.clientX, ty: e.clientY, hx: dishes[0].x, hy: dishes[0].y - dishes[0].r * 0.46 });
        }
        staticDrawn = false;                               // reduced motion: redraw the still frame
        window.dispatchEvent(new CustomEvent("portfolio:interacted", { detail: { scene: "contact" } }));
    });

    // The transmit console's message rides the beam as a violet pulse
    // train - one dot per few dozen characters, staggered up the link,
    // with a single ACK echo when the last one lands.
    window.addEventListener("portfolio:transmit", (e) => {
        if (reduced || !dishes.length) return;
        const n = Math.max(3, Math.min(10, (e.detail && e.detail.pulses) || 5));
        const t = performance.now() / 1000;
        const hx = dishes[0].x, hy = dishes[0].y - dishes[0].r * 0.46;
        const tx = lastTargetX || W * 0.5, ty = lastTargetY || horizon * 0.3;
        for (let i = 0; i < n; i++) {
            pulses.push({ t0: t + i * 0.16, kind: "msg", tx, ty, hx, hy, ack: i === n - 1 });
        }
    });

    // Baked glow sprites - stamped per frame instead of building gradients
    const blipSpr = glowSprite("arr-blip", [[0, "rgba(255,255,255,0.95)"], [0.3, "rgba(160,225,255,0.5)"], [1, "rgba(150,220,255,0)"]], 32);
    const headOutSpr = glowSprite("arr-head-out", [[0, "rgba(255,255,255,0.9)"], [0.4, "rgba(150,235,245,0.5)"], [1, "rgba(150,235,245,0)"]], 32);
    const headEchoSpr = glowSprite("arr-head-echo", [[0, "rgba(255,255,255,0.9)"], [0.4, "rgba(255,190,150,0.5)"], [1, "rgba(255,190,150,0)"]], 32);
    const headMsgSpr = glowSprite("arr-head-msg", [[0, "rgba(255,255,255,0.95)"], [0.4, "rgba(205,172,255,0.55)"], [1, "rgba(190,150,255,0)"]], 32);
    const feedSpr = glowSprite("arr-feed", [[0, "rgba(195,255,250,0.85)"], [1, "rgba(120,222,232,0)"]], 32);
    const meteorSpr = glowSprite("arr-meteor", [[0, "rgba(255,255,255,1)"], [0.4, "rgba(200,230,255,0.5)"], [1, "rgba(180,215,255,0)"]], 24);

    // Aurora curtain - vertical emerald streaks, bright at the base and fading
    // up, baked once and stamped stretched along the horizon each frame.
    const auroraSpr = bakeSprite("arr-aurora", 256, (g, sz) => {
        for (let i = 0; i < 26; i++) {
            const x = ((i + 0.5) / 26) * sz + (Math.random() - 0.5) * 6;
            const wdt = 3 + Math.random() * 7;
            const edge = Math.sin(((i + 0.5) / 26) * Math.PI);
            const grad = g.createLinearGradient(0, sz * 0.12, 0, sz);
            grad.addColorStop(0, "rgba(90,255,190,0)");
            grad.addColorStop(0.72, `rgba(100,245,190,${0.1 * edge * (0.5 + Math.random() * 0.5)})`);
            grad.addColorStop(1, `rgba(140,255,215,${0.22 * edge})`);
            g.fillStyle = grad;
            g.fillRect(x - wdt / 2, sz * 0.12, wdt, sz * 0.88);
        }
    });

    function build(w, h) {
        W = w; H = h;
        horizon = h * 0.74;
        staticDrawn = false;
        const scale = Math.min(w, h);
        dishes = [
            { x: w * 0.5, y: horizon + h * 0.055, r: scale * 0.1, hero: true, rot: 0, damp: 0.07 },
            { x: w * 0.18, y: horizon + h * 0.032, r: scale * 0.052, hero: false, rot: 0, damp: 0.05 },
            { x: w * 0.83, y: horizon + h * 0.04, r: scale * 0.058, hero: false, rot: 0, damp: 0.06 }
        ];

        // Faint stars are baked into the backdrop; a handful of bright ones
        // stay live so the sky twinkles without redrawing hundreds of stamps.
        const count = Math.round(Math.min(650, (w * h) / 2800) * PERF.density);
        const baked = [];
        twinklers = [];
        for (let i = 0; i < count; i++) {
            const col = Math.random() < 0.7 ? [220, 235, 255] : [150, 225, 235];
            const s = {
                x: Math.random() * w, y: Math.random() * horizon,
                spr: starSprite(col), size: 0.6 + Math.random() * 1.5,
                tw: Math.random() * TAU, tws: 0.4 + Math.random() * 1.4,
                bright: 0.3 + Math.random() * 0.5
            };
            (i % 8 === 0 ? twinklers : baked).push(s);
        }

        bgCanvas = document.createElement("canvas");
        bgCanvas.width = w; bgCanvas.height = h;
        const g = bgCanvas.getContext("2d");
        const sky = g.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, "rgb(3,7,15)");
        sky.addColorStop(0.68, "rgb(4,11,19)");
        sky.addColorStop(1, "rgb(2,9,13)");
        g.fillStyle = sky; g.fillRect(0, 0, w, h);

        g.globalCompositeOperation = "lighter";
        // Milky Way - a soft diagonal band of nebulosity and dense faint stars
        const mwSpr = glowSprite("arr-mw", [[0, "rgba(170,195,235,0.10)"], [0.6, "rgba(140,170,220,0.05)"], [1, "rgba(120,150,210,0)"]], 128);
        const mwN = Math.round(46 * PERF.density) + 12;
        for (let i = 0; i < mwN; i++) {
            const p = i / mwN;
            const bx = w * (0.12 + p * 0.82) + (Math.random() - 0.5) * w * 0.06;
            const by = horizon * (0.06 + p * 0.78) + (Math.random() - 0.5) * horizon * 0.12;
            stampSprite(g, mwSpr, bx, by, scale * (0.1 + Math.random() * 0.22), 0.5 + Math.random() * 0.5);
        }
        const dustN = Math.round(count * 0.6);
        for (let i = 0; i < dustN; i++) {
            const p = Math.random();
            const bx = w * (0.12 + p * 0.82) + (Math.random() - 0.5) * w * 0.09;
            const by = horizon * (0.06 + p * 0.78) + (Math.random() - 0.5) * horizon * 0.1;
            g.globalAlpha = 0.1 + Math.random() * 0.25;
            g.fillStyle = "rgb(210,222,250)";
            g.fillRect(bx, by, 1, 1);
        }
        g.globalAlpha = 1;
        for (const s of baked) stampSprite(g, s.spr, s.x, s.y, s.size * 4.5, s.bright * 0.85);
        g.globalCompositeOperation = "source-over";

        // Airglow - the faint teal luminance real night skies hold at the horizon
        const glow = g.createLinearGradient(0, horizon - h * 0.09, 0, horizon);
        glow.addColorStop(0, "rgba(90,200,210,0)");
        glow.addColorStop(1, "rgba(90,200,210,0.07)");
        g.fillStyle = glow; g.fillRect(0, horizon - h * 0.09, w, h * 0.09);

        // Rolling ground silhouette
        const ground = g.createLinearGradient(0, horizon - h * 0.012, 0, h);
        ground.addColorStop(0, "rgba(3,10,13,0.9)");
        ground.addColorStop(1, "rgba(1,3,6,0.98)");
        g.fillStyle = ground;
        g.beginPath();
        g.moveTo(0, horizon);
        g.quadraticCurveTo(w * 0.25, horizon - h * 0.012, w * 0.5, horizon + h * 0.004);
        g.quadraticCurveTo(w * 0.75, horizon + h * 0.016, w, horizon - h * 0.006);
        g.lineTo(w, h); g.lineTo(0, h); g.closePath(); g.fill();
    }

    function skyPos(p, elevDeg, cw) {
        return [cw * (0.08 + p * 0.84), horizon - (Math.max(0, elevDeg) / 90) * horizon * 0.86];
    }

    function drawDish(g, d, wantRot, t) {
        const R = d.r;
        // ease toward the target like a real servo-driven mount
        d.rot += (Math.max(-1.15, Math.min(1.15, wantRot)) - d.rot) * d.damp;
        g.save();
        g.translate(d.x, d.y);
        g.strokeStyle = "rgba(9,15,21,0.95)"; g.lineWidth = Math.max(1, R * 0.09);
        g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -R * 0.55); g.stroke();
        g.translate(0, -R * 0.55);
        g.rotate(d.rot);
        g.fillStyle = "rgba(7,13,19,0.97)";
        g.beginPath();
        g.moveTo(-R, 0);
        g.quadraticCurveTo(0, R * 0.6, R, 0);
        g.quadraticCurveTo(0, R * 0.16, -R, 0);
        g.closePath(); g.fill();
        g.strokeStyle = "rgba(120,222,232,0.5)"; g.lineWidth = Math.max(1, R * 0.045);
        g.beginPath(); g.moveTo(-R, 0); g.quadraticCurveTo(0, R * 0.6, R, 0); g.stroke();
        g.strokeStyle = "rgba(120,222,232,0.35)"; g.lineWidth = Math.max(1, R * 0.03);
        g.beginPath(); g.moveTo(0, R * 0.18); g.lineTo(0, R * 0.46); g.stroke();
        const pulse = d.hero ? (0.5 + 0.5 * Math.sin(t * 4)) : 0.4;
        stampSprite(g, feedSpr, 0, R * 0.46, R * 0.44, pulse);
        g.globalAlpha = 1;
        g.restore();
    }

    let last = 0;
    function draw(now) {
        requestAnimationFrame(draw);
        if (now - last < PERF.frame) return;
        last = now;
        if (document.body.dataset.activeTab !== "contact" || document.hidden) return;

        const cw = canvas.clientWidth, ch = canvas.clientHeight;
        if (!cw || !ch) return;
        const bw = Math.round(cw * dprMax), bh = Math.round(ch * dprMax);
        if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; staticDrawn = false; }
        if (cw !== W || ch !== H) build(cw, ch);
        if (reduced && staticDrawn) return;
        ctx.setTransform(dprMax, 0, 0, dprMax, 0, 0);

        // Reduced motion: a single still frame mid-pass, no pulses or meteors
        const t = reduced ? 11.0 : now / 1000;
        const passP = reduced ? 0.3 : (t % PASS_SIM) / PASS_SIM;
        const pass = passState(passP);
        const [passX, passY] = skyPos(passP, pass.elevDeg, cw);

        // Visitor steering overrides the tracked target (the satellite flies
        // on regardless); elevation/range/Doppler recompute for the new
        // geometry - a station-kept point on the same orbital shell.
        const isManual = manual && performance.now() < manual.untilMs;
        let targetX = passX, targetY = passY;
        let elevDeg = pass.elevDeg, rangeKm = pass.rangeKm, radialV = pass.radialV;
        if (isManual) {
            targetX = manual.x;
            targetY = Math.min(manual.y, horizon - 4);
            elevDeg = Math.max(0, Math.min(90, ((horizon - targetY) / (horizon * 0.86)) * 90));
            rangeKm = rangeFromElev(elevDeg);
            radialV = 0;
        }

        lastTargetX = targetX; lastTargetY = targetY;
        window.__arrayState = { elevDeg, rangeKm, radialV, passP, manual: !!isManual };

        // fire a ping toward the tracked pass on a steady cadence
        if (!reduced && t - lastFire > 3.2) {
            lastFire = t;
            pulses.push({ t0: t, kind: "out", tx: targetX, ty: targetY, hx: dishes[0].x, hy: dishes[0].y - dishes[0].r * 0.46 });
        }
        pulses = pulses.filter((p) => t - p.t0 < 2.1);
        const nPulses = pulses.length;
        for (let i = 0; i < nPulses; i++) {
            const p = pulses[i];
            const wantsEcho = p.kind === "out" || (p.kind === "msg" && p.ack);
            if (wantsEcho && t - p.t0 > 0.95 && !p.echoed) {
                p.echoed = true;
                pulses.push({ t0: t, kind: "echo", tx: p.hx, ty: p.hy, hx: p.tx, hy: p.ty });
            }
        }

        ctx.drawImage(bgCanvas, 0, 0, cw, ch);
        ctx.globalCompositeOperation = "lighter";

        // live twinkling layer over the baked sky
        for (const s of twinklers) {
            const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * s.tws + s.tw));
            stampSprite(ctx, s.spr, s.x, s.y, s.size * 5, s.bright * tw);
        }
        ctx.globalAlpha = 1;

        // aurora - faint emerald curtains drifting slowly along the horizon,
        // in front of the stars (it lives in the atmosphere)
        for (let k = 0; k < 3; k++) {
            const aw = cw * (0.34 + k * 0.1), ah = horizon * 0.42;
            const ax = ((t * (2.4 + k * 1.3) + k * 500) % (cw + aw)) - aw;
            ctx.globalAlpha = 0.16 + 0.12 * (0.5 + 0.5 * Math.sin(t * 0.23 + k * 2.1));
            ctx.drawImage(auroraSpr, ax, horizon - ah, aw, ah);
        }
        ctx.globalAlpha = 1;

        // occasional meteor - brief streak with a bright head; roughly one
        // in five is a bolide, longer and bright enough to cast a glow
        if (!reduced) {
            if (!meteor && t > nextMeteor) {
                const mx = cw * (0.15 + Math.random() * 0.7), my = horizon * (0.08 + Math.random() * 0.45);
                const big = Math.random() < 0.18 ? 1.7 : 1;
                meteor = { x: mx, y: my, a: Math.PI * (0.62 + Math.random() * 0.26), t0: t, dur: (0.7 + Math.random() * 0.5) * big, len: (60 + Math.random() * 70) * big, bright: big };
                nextMeteor = t + 7 + Math.random() * 9;
            }
            if (meteor) {
                const mp = (t - meteor.t0) / meteor.dur;
                if (mp >= 1) { meteor = null; } else {
                    const al = Math.sin(mp * Math.PI);
                    const d = mp * meteor.len * 2.4;
                    const hx2 = meteor.x + Math.cos(meteor.a) * d, hy2 = meteor.y + Math.sin(meteor.a) * d;
                    ctx.strokeStyle = rgba([190, 220, 255], Math.min(0.85, 0.5 * al * meteor.bright));
                    ctx.lineWidth = 1.2 * meteor.bright;
                    ctx.beginPath();
                    ctx.moveTo(hx2 - Math.cos(meteor.a) * meteor.len, hy2 - Math.sin(meteor.a) * meteor.len);
                    ctx.lineTo(hx2, hy2); ctx.stroke();
                    stampSprite(ctx, meteorSpr, hx2, hy2, 9 * meteor.bright, Math.min(1, al * meteor.bright));
                    ctx.globalAlpha = 1;
                }
            }

            // other birds in other orbits - faint satellites drifting the
            // whole sky on slow straight tracks, blinking as they tumble
            if (sats.length < 2 && t > nextSat) {
                const ltr = Math.random() < 0.5;
                sats.push({
                    x0: ltr ? -20 : cw + 20, y0: horizon * (0.1 + Math.random() * 0.5),
                    vx: (ltr ? 1 : -1) * (cw / (20 + Math.random() * 14)),
                    vy: (Math.random() - 0.5) * 8,
                    t0: t, blink: 3 + Math.random() * 4
                });
                nextSat = t + 16 + Math.random() * 18;
            }
            for (let i = sats.length - 1; i >= 0; i--) {
                const s = sats[i];
                const age = t - s.t0;
                const x = s.x0 + s.vx * age, y = s.y0 + s.vy * age;
                if (x < -30 || x > cw + 30 || y < -20 || y > horizon) { sats.splice(i, 1); continue; }
                const bl = 0.35 + 0.65 * Math.abs(Math.sin(age * s.blink));
                for (let k = 3; k >= 1; k--) {
                    stampSprite(ctx, blipSpr, x - s.vx * k * 0.35, y - s.vy * k * 0.35, 3.5 - k * 0.7, 0.1 * (1 - k / 4));
                }
                stampSprite(ctx, blipSpr, x, y, 5, 0.4 * bl);
            }
            ctx.globalAlpha = 1;
        }

        // satellite - glinting blip with a short fading trail along its track
        const blink = 0.5 + 0.5 * Math.sin(t * 6);
        for (let k = 5; k >= 1; k--) {
            const kp = passP - k * 0.006;
            if (kp < 0) continue;
            const st = passState(kp);
            const [kx, ky] = skyPos(kp, st.elevDeg, cw);
            stampSprite(ctx, blipSpr, kx, ky, 7 - k, 0.3 * (1 - k / 6));
        }
        stampSprite(ctx, blipSpr, passX, passY, 13, 0.55 + 0.45 * blink);
        ctx.globalAlpha = 1;

        // manual-track reticle - rotating brackets around the steered target
        if (isManual) {
            const rr = 14, ra = t * 0.9;
            ctx.strokeStyle = rgba([150, 240, 245], 0.5 + 0.3 * blink);
            ctx.lineWidth = 1.3;
            for (let k = 0; k < 4; k++) {
                const a0 = ra + k * (Math.PI / 2);
                ctx.beginPath(); ctx.arc(targetX, targetY, rr, a0, a0 + 0.7); ctx.stroke();
            }
        }

        // beam cone - the hero dish's narrow transmit lobe reaching for the pass
        const feedX = dishes[0].x, feedY = dishes[0].y - dishes[0].r * 0.46;
        const bdx = targetX - feedX, bdy = targetY - feedY;
        const bd = Math.max(1, Math.hypot(bdx, bdy));
        const px = -bdy / bd, py = bdx / bd, half = 14;
        ctx.fillStyle = rgba([120, 222, 232], 0.035 + 0.02 * blink);
        ctx.beginPath();
        ctx.moveTo(feedX, feedY);
        ctx.lineTo(targetX + px * half, targetY + py * half);
        ctx.lineTo(targetX - px * half, targetY - py * half);
        ctx.closePath(); ctx.fill();

        // active pulses - travelling ping/echo/message dots with a fading
        // trail + rings (message pulses may still be queued: age < 0)
        for (const p of pulses) {
            const age = t - p.t0, prog = Math.min(1, age / 0.95);
            if (age < 0) continue;
            const col = p.kind === "out" ? [150, 235, 245] : p.kind === "msg" ? [205, 172, 255] : [255, 190, 150];
            if (prog < 1) {
                const ex = p.hx + (p.tx - p.hx) * prog, ey = p.hy + (p.ty - p.hy) * prog;
                for (let k = 0; k < 4; k++) {
                    const kp = Math.max(0, prog - k * 0.05);
                    const kx = p.hx + (p.tx - p.hx) * kp, ky = p.hy + (p.ty - p.hy) * kp;
                    ctx.fillStyle = rgba(col, (1 - k / 4) * 0.7);
                    ctx.beginPath(); ctx.arc(kx, ky, 3 - k * 0.5, 0, TAU); ctx.fill();
                }
                stampSprite(ctx, p.kind === "msg" ? headMsgSpr : p.kind === "out" ? headOutSpr : headEchoSpr, ex, ey, 13, 0.95);
                ctx.globalAlpha = 1;
            } else if (p.kind === "echo" && !p.done) {
                p.done = true;
                lastEcho = t;          // the scope below swells when an echo lands
            }
            if (age < 1.5) {
                const rp = age / 1.5, rr = 6 + rp * dishes[0].r * 2.2;
                ctx.strokeStyle = rgba(col, (1 - rp) * 0.35); ctx.lineWidth = 1.4;
                ctx.beginPath(); ctx.arc(p.hx, p.hy, rr, 0, TAU); ctx.stroke();
            }
        }
        ctx.globalCompositeOperation = "source-over";

        // dishes slewing to keep the pass centred in their beam
        for (const d of dishes) {
            const mx = d.x, my = d.y - d.r * 0.55;
            const want = Math.atan2(targetY - my, targetX - mx) + Math.PI / 2;
            drawDish(ctx, d, want, t);
        }

        // received-signal scope along the bottom - swells when an echo lands
        const swell = Math.max(0, 1 - (t - lastEcho) / 0.9);
        const amp = 6 + 2 * blink + 9 * swell;
        ctx.strokeStyle = rgba([120, 222, 232], 0.2 + 0.25 * swell); ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x <= cw; x += 4) {
            const y = ch - 14 + Math.sin(x * 0.09 - t * 5) * amp;
            x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();

        // ── Bloom. The beam and the stars are the whole scene, and both are
        //    drawn thin. It brightens as an echo lands, so a returning signal
        //    lights the array up rather than just nudging a trace.
        if (bloomPass) bloomPass.render(cw, ch, 0.6 + swell * 0.75, swell * 0.4);

        if (reduced) staticDrawn = true;
    }
    requestAnimationFrame(draw);
}

const ARRAY_SOURCES = [
    { name: "Friis, H. T. (1946)", url: "https://doi.org/10.1109/JRPROC.1946.234568" },
    { name: "Kraus, J. D. - Antennas, 2nd ed. (1988)", url: "https://en.wikipedia.org/wiki/Parabolic_antenna" },
    { name: "Kraus, J. D. - Radio Astronomy, 2nd ed. (1966)", url: "https://en.wikipedia.org/wiki/Phased_array" },
    { name: "Nyquist, H. (1928)", url: "https://doi.org/10.1103/PhysRev.32.110" },
    { name: "Shannon, C. E. (1948)", url: "https://doi.org/10.1002/j.1538-7305.1948.tb01338.x" },
    { name: "Doppler, C. (1842)", url: "https://en.wikipedia.org/wiki/Doppler_effect" },
    { name: "NASA/JPL - Deep Space Network", url: "https://en.wikipedia.org/wiki/Deep_Space_Network" },
    { name: "NASA/JPL Horizons - Voyager 1", url: "https://voyager.jpl.nasa.gov/mission/status/" }
];

/* ═══════════════════════════════════════════════════════════════════
   Array readout - live telemetry for the Contact-tab signal array, a
   real deep-space-style link budget. Range, elevation, and everything
   downstream of them track the tracked pass animating behind it.
   ═══════════════════════════════════════════════════════════════════ */
/* ═══════════════════════════════════════════════════════════════════
   Real sky + live ISS over the array (Contact).

   The bright stars behind the array are the actual sky: a catalogue of
   the brightest stars (RA/Dec, J2000) projected to their true altitude
   and azimuth for a fixed ground station and the current instant, so the
   constellations sit where they really are tonight and wheel through the
   night as the Earth turns. On top of that, the real International Space
   Station: its live position is fetched from the open Where-the-ISS-at
   API, shown in a HUD, and - when it is actually above the horizon here -
   marked among the stars. Everything degrades gracefully: no network, no
   HUD, and the catalogue sky still stands on its own, fully offline.
   ═══════════════════════════════════════════════════════════════════ */
// Bright stars: name -> [RA hours, Dec deg, visual magnitude] (J2000).
const SKY_STARS = {
    sirius:[6.752,-16.716,-1.46], arcturus:[14.261,19.182,-0.05], vega:[18.615,38.784,0.03],
    capella:[5.278,45.998,0.08], rigel:[5.242,-8.202,0.13], procyon:[7.655,5.225,0.34],
    betelgeuse:[5.919,7.407,0.5], altair:[19.846,8.868,0.76], aldebaran:[4.599,16.509,0.85],
    antares:[16.490,-26.432,1.09], spica:[13.420,-11.161,1.04], pollux:[7.755,28.026,1.14],
    fomalhaut:[22.961,-29.622,1.16], deneb:[20.690,45.280,1.25], regulus:[10.139,11.967,1.35],
    castor:[7.577,31.888,1.58], bellatrix:[5.418,6.350,1.64], alnilam:[5.604,-1.202,1.69],
    alnitak:[5.679,-1.943,1.77], mintaka:[5.533,-0.299,2.23], saiph:[5.796,-9.670,2.07],
    dubhe:[11.062,61.751,1.79], merak:[11.031,56.383,2.37], phecda:[11.897,53.695,2.44],
    megrez:[12.257,57.033,3.31], alioth:[12.900,55.960,1.77], mizar:[13.399,54.925,2.23],
    alkaid:[13.792,49.313,1.86], polaris:[2.530,89.264,1.98], schedar:[0.675,56.537,2.24],
    caph:[0.153,59.150,2.28], gammacas:[0.945,60.717,2.47], ruchbah:[1.430,60.235,2.68],
    segin:[1.907,63.670,3.35], denebola:[11.818,14.572,2.11], algieba:[10.333,19.842,2.28],
    sadr:[20.371,40.257,2.23], gienahcyg:[20.770,33.970,2.48], deltacyg:[19.749,45.131,2.87],
    albireo:[19.512,27.960,3.05]
};
// Constellation stick figures (pairs of catalogue keys).
const SKY_LINES = [
    ["betelgeuse","bellatrix"],["bellatrix","mintaka"],["mintaka","alnilam"],["alnilam","alnitak"],
    ["alnitak","saiph"],["saiph","rigel"],["rigel","mintaka"],["betelgeuse","alnitak"],
    ["dubhe","merak"],["merak","phecda"],["phecda","megrez"],["megrez","dubhe"],
    ["megrez","alioth"],["alioth","mizar"],["mizar","alkaid"],
    ["schedar","caph"],["schedar","gammacas"],["gammacas","ruchbah"],["ruchbah","segin"],
    ["deneb","sadr"],["sadr","albireo"],["sadr","gienahcyg"],["sadr","deltacyg"],
    ["vega","deneb"],["deneb","altair"],["altair","vega"],
    ["regulus","algieba"],["algieba","denebola"],
    ["castor","pollux"]
];
const SKY_LABELS = ["sirius","vega","arcturus","betelgeuse","rigel","capella","procyon",
    "altair","deneb","aldebaran","regulus","antares","spica","pollux","polaris","fomalhaut"];

function initContactSky() {
    const canvas = document.querySelector("#realsky-canvas");
    const hud = document.querySelector("#iss-hud");
    const row = document.querySelector("#iss-hud-row");

    // Name the ground station in the map legend from SITE.observer.
    const obsLabel = document.querySelector("#iss-obs-label");
    if (obsLabel && SITE.observer.name) obsLabel.textContent = SITE.observer.name;

    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const DEG = Math.PI / 180, dpr = PERF.dpr;
    // The ground station, from SITE.observer. Everything below - which stars
    // are up, where they sit, when the ISS clears the horizon - is computed
    // for this position, so moving it moves the sky.
    const OBS_LAT = SITE.observer.lat, OBS_LON = SITE.observer.lon,
          OBS_NAME = SITE.observer.name;
    const FOV = 132;                       // degrees of azimuth across the width (facing south)

    // ─── Astronomy ───
    function gmstDeg(d) {
        const JD = d.getTime() / 86400000 + 2440587.5;
        const T = (JD - 2451545.0) / 36525.0;
        let g = 280.46061837 + 360.98564736629 * (JD - 2451545.0) + 0.000387933 * T * T - T * T * T / 38710000.0;
        return ((g % 360) + 360) % 360;
    }
    function altAz(raH, decDeg, d) {
        const lst = gmstDeg(d) + OBS_LON;                  // deg
        const H = (lst - raH * 15) * DEG;                  // hour angle (rad)
        const dec = decDeg * DEG, lat = OBS_LAT * DEG;
        const alt = Math.asin(Math.max(-1, Math.min(1,
            Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(H))));
        const A = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(lat) - Math.tan(dec) * Math.cos(lat));
        let az = (A / DEG + 180) % 360; if (az < 0) az += 360;
        return { alt: alt / DEG, az };
    }
    // ISS look angles from the observer to the sub-satellite point + altitude.
    function ecef(latDeg, lonDeg, altKm) {
        const r = 6371 + altKm, lat = latDeg * DEG, lon = lonDeg * DEG;
        return [r * Math.cos(lat) * Math.cos(lon), r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat)];
    }
    function issLook(satLat, satLon, satAltKm) {
        const o = ecef(OBS_LAT, OBS_LON, 0), s = ecef(satLat, satLon, satAltKm);
        const rx = s[0] - o[0], ry = s[1] - o[1], rz = s[2] - o[2];
        const lat = OBS_LAT * DEG, lon = OBS_LON * DEG;
        const e = -Math.sin(lon) * rx + Math.cos(lon) * ry;
        const n = -Math.sin(lat) * Math.cos(lon) * rx - Math.sin(lat) * Math.sin(lon) * ry + Math.cos(lat) * rz;
        const u = Math.cos(lat) * Math.cos(lon) * rx + Math.cos(lat) * Math.sin(lon) * ry + Math.sin(lat) * rz;
        const range = Math.hypot(e, n, u);
        let az = Math.atan2(e, n) / DEG; if (az < 0) az += 360;
        return { alt: Math.asin(u / range) / DEG, az, range };
    }

    /* ─── Orbit model ───
       The API gives a position fix, not an orbit. Two fixes a minute or two
       apart define the orbital plane (their cross product is its normal), and
       the altitude gives the mean motion, so a circular two-body model can be
       spun up from the live feed alone: enough to draw a ground track for the
       orbit either side of now and to say when the station next clears this
       horizon. It is an approximation - no J2, no drag - so predictions are
       shown as "about", and everything below degrades to nothing if only one
       fix has arrived so far. */
    const MU = 398600.4418, RE_KM = 6371;
    function cross(a, b) {
        return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    }
    // Sub-point (lat/lon at time t) <-> unit vector in an inertial frame.
    function toECI(latDeg, lonDeg, tMs) {
        const ra = (lonDeg + gmstDeg(new Date(tMs))) * DEG, la = latDeg * DEG;
        return [Math.cos(la) * Math.cos(ra), Math.cos(la) * Math.sin(ra), Math.sin(la)];
    }
    function fromECI(v, tMs) {
        const lat = Math.asin(Math.max(-1, Math.min(1, v[2]))) / DEG;
        let lon = Math.atan2(v[1], v[0]) / DEG - gmstDeg(new Date(tMs));
        lon = ((lon + 180) % 360 + 360) % 360 - 180;
        return { lat, lon };
    }

    const fixes = [];        // recent { t, v, altKm }, oldest first
    let orbit = null;        // { v0, n, t0, w, altKm }
    function addFix(latDeg, lonDeg, altKm, tMs) {
        fixes.push({ t: tMs, v: toECI(latDeg, lonDeg, tMs), altKm });
        while (fixes.length > 2 && tMs - fixes[0].t > 420000) fixes.shift();
        const last = fixes[fixes.length - 1];
        // Longest baseline up to ~2 min gives the steadiest plane: too short and
        // the fixes' own rounding dominates the cross product.
        let base = null;
        for (const f of fixes) {
            const dt = last.t - f.t;
            if (dt < 20000) continue;
            if (!base || Math.abs(dt - 120000) < Math.abs(last.t - base.t - 120000)) base = f;
        }
        if (!base) return;
        const n = cross(base.v, last.v), m = Math.hypot(n[0], n[1], n[2]);
        if (m < 1e-9) return;
        const a = RE_KM + last.altKm;
        orbit = {
            v0: last.v, n: [n[0] / m, n[1] / m, n[2] / m], t0: last.t,
            w: Math.sqrt(MU / (a * a * a)), altKm: last.altKm
        };
    }
    function propagate(tMs) {
        if (!orbit) return null;
        const th = orbit.w * (tMs - orbit.t0) / 1000;
        const c = Math.cos(th), s = Math.sin(th), k = cross(orbit.n, orbit.v0);
        const g = fromECI([
            orbit.v0[0] * c + k[0] * s, orbit.v0[1] * c + k[1] * s, orbit.v0[2] * c + k[2] * s
        ], tMs);
        return { lat: g.lat, lon: g.lon, altKm: orbit.altKm };
    }
    // First time in the next half day the station clears this horizon. Passes
    // come in clusters a few hours long, so a stretch with none at all is
    // normal - and beyond this window a two-body model has drifted too far to
    // promise a time anyway.
    const PASS_WINDOW_H = 12;
    let passCache = null;    // { at, pass: { rise, maxAlt } | null }
    function nextPass(fromMs) {
        if (!orbit) return null;
        if (passCache && fromMs - passCache.at < 60000 &&
            (!passCache.pass || passCache.pass.rise > fromMs)) return passCache.pass;
        const STEP = 30000;
        let found = null;
        for (let t = fromMs; t <= fromMs + PASS_WINDOW_H * 3600000 && !found; t += STEP) {
            const p = propagate(t);
            if (issLook(p.lat, p.lon, p.altKm).alt <= 0) continue;
            let lo = t - STEP, hi = t;                       // bisect the rise
            for (let i = 0; i < 12; i++) {
                const mid = (lo + hi) / 2, pm = propagate(mid);
                if (issLook(pm.lat, pm.lon, pm.altKm).alt > 0) hi = mid; else lo = mid;
            }
            let maxAlt = 0;                                  // walk the pass for its peak
            for (let tt = hi; tt < hi + 1200000; tt += 10000) {
                const pp = propagate(tt), aa = issLook(pp.lat, pp.lon, pp.altKm).alt;
                if (aa < 0) break;
                if (aa > maxAlt) maxAlt = aa;
            }
            found = { rise: hi, maxAlt };
        }
        passCache = { at: fromMs, pass: found };
        return found;
    }
    function fmtIn(ms) {
        const m = Math.round(ms / 60000);
        if (m < 1) return "any moment";
        if (m < 60) return m + " min";
        return Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0") + " m";
    }

    /* ─── Live ground map ───
       Equirectangular, drawn on canvas: the same coastline outlines the
       gallery globe uses, the day/night terminator for this instant, the
       propagated ground track, the circle of the Earth that currently has the
       station above its horizon, and the ground station itself. Nothing is
       fetched for it - it is all geometry over the one live fix. */
    const mapCv = document.querySelector("#iss-map");
    const mapCtx = mapCv && mapCv.getContext ? mapCv.getContext("2d") : null;
    let mapW = 0, mapH = 0, mapBase = null;

    function mapX(lon) { return (lon + 180) / 360 * mapW; }
    function mapY(lat) { return (90 - lat) / 180 * mapH; }

    // Sun sub-point (low-precision solar position - ample for a terminator).
    function sunSubpoint(d) {
        const n = d.getTime() / 86400000 + 2440587.5 - 2451545.0;
        const L = (280.460 + 0.9856474 * n) * DEG, g = (357.528 + 0.9856003 * n) * DEG;
        const lam = L + (1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * DEG;
        const eps = 23.439 * DEG;
        const dec = Math.asin(Math.sin(eps) * Math.sin(lam)) / DEG;
        const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)) / DEG;
        let lon = ra - gmstDeg(d);
        lon = ((lon + 180) % 360 + 360) % 360 - 180;
        return { lat: dec, lon };
    }

    // Paths carry unwrapped longitudes, so they are simply stamped a few map
    // widths either side rather than being cut at the antimeridian.
    function wrapPath(build, fill, stroke) {
        for (let k = -2; k <= 2; k++) {
            mapCtx.save();
            mapCtx.translate(k * mapW, 0);
            mapCtx.beginPath();
            build();
            if (fill) { mapCtx.fillStyle = fill; mapCtx.fill(); }
            if (stroke) { mapCtx.strokeStyle = stroke; mapCtx.stroke(); }
            mapCtx.restore();
        }
    }

    function bakeMap() {
        const c = document.createElement("canvas");
        c.width = Math.round(mapW * dpr); c.height = Math.round(mapH * dpr);
        const g = c.getContext("2d");
        if (!g) return null;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);

        const sea = g.createLinearGradient(0, 0, 0, mapH);
        sea.addColorStop(0, "#061722"); sea.addColorStop(0.5, "#04121c"); sea.addColorStop(1, "#061722");
        g.fillStyle = sea; g.fillRect(0, 0, mapW, mapH);

        g.strokeStyle = "rgba(120,200,225,0.09)"; g.lineWidth = 1;
        g.beginPath();
        for (let lon = -150; lon <= 150; lon += 30) { g.moveTo(mapX(lon), 0); g.lineTo(mapX(lon), mapH); }
        for (let lat = -60; lat <= 60; lat += 30) { g.moveTo(0, mapY(lat)); g.lineTo(mapW, mapY(lat)); }
        g.stroke();
        g.strokeStyle = "rgba(120,200,225,0.18)";
        g.beginPath(); g.moveTo(0, mapY(0)); g.lineTo(mapW, mapY(0)); g.stroke();

        g.lineJoin = "round";
        g.fillStyle = "rgba(70,150,170,0.17)";
        g.strokeStyle = "rgba(140,215,235,0.45)";
        g.lineWidth = 0.9;
        for (const poly of GLOBE_LAND) {
            g.beginPath();
            for (let i = 0; i < poly.length; i += 2) {
                const x = mapX(poly[i]), y = mapY(poly[i + 1]);
                i ? g.lineTo(x, y) : g.moveTo(x, y);
            }
            g.closePath(); g.fill(); g.stroke();
        }
        return c;
    }

    function drawMap() {
        if (!mapCtx || !mapCv) return;
        const w = mapCv.clientWidth, h = mapCv.clientHeight;
        if (!w || !h) return;                       // panel hidden - nothing laid out
        if (w !== mapW || h !== mapH) {
            mapW = w; mapH = h;
            mapCv.width = Math.round(w * dpr); mapCv.height = Math.round(h * dpr);
            mapBase = bakeMap();
        }
        if (!mapBase) return;
        const ctx = mapCtx, now = Date.now(), d = new Date(now);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, mapW, mapH);
        ctx.drawImage(mapBase, 0, 0, mapW, mapH);

        // ── night side: the terminator is where the sun sits exactly on the
        // horizon, tan(lat) = -cos(hourAngle) / tan(declination).
        const sun = sunSubpoint(d);
        const td = Math.tan(sun.lat * DEG) || 1e-6;
        ctx.beginPath();
        for (let lon = -180; lon <= 180; lon += 3) {
            const lat = Math.atan(-Math.cos((lon - sun.lon) * DEG) / td) / DEG;
            const x = mapX(lon), y = mapY(lat);
            lon === -180 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        // close toward whichever pole is in darkness this time of year
        const dark = sun.lat >= 0 ? mapH : 0;
        ctx.lineTo(mapW, dark); ctx.lineTo(0, dark); ctx.closePath();
        ctx.fillStyle = "rgba(1,4,10,0.68)"; ctx.fill();
        ctx.strokeStyle = "rgba(150,190,220,0.3)"; ctx.lineWidth = 1; ctx.stroke();

        // ── observer
        const ox = mapX(OBS_LON), oy = mapY(OBS_LAT);
        ctx.strokeStyle = "rgba(127,227,255,0.8)"; ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(ox - 5, oy); ctx.lineTo(ox + 5, oy);
        ctx.moveTo(ox, oy - 5); ctx.lineTo(ox, oy + 5);
        ctx.stroke();
        ctx.fillStyle = "#7fe3ff";
        ctx.beginPath(); ctx.arc(ox, oy, 2, 0, Math.PI * 2); ctx.fill();
        ctx.font = "600 9px Inter, system-ui, sans-serif";
        ctx.textAlign = "left";
        ctx.fillStyle = "rgba(190,235,255,0.85)";
        // The ground station's own name on the map, from SITE.observer. Only
        // the part before a comma fits at this size - "Greenwich, UK" would
        // run off the plate, so it is drawn as "Greenwich".
        ctx.fillText(OBS_NAME.split(",")[0], ox + 7, oy - 4);

        if (!issLive) return;
        const live = propagate(now) || issLive;
        const lat = live.lat, lon = live.lon, altKm = live.altKm || issLive.altKm;

        // ── ground track, one orbit centred on now
        if (orbit) {
            const past = [], future = [];
            let prev = null, unwrap = 0;
            for (let dt = -35; dt <= 55; dt += 1) {
                const t = now + dt * 60000, p = propagate(t);
                if (prev !== null) {
                    const dl = p.lon - prev;
                    if (dl > 180) unwrap -= 360; else if (dl < -180) unwrap += 360;
                }
                prev = p.lon;
                (dt <= 0 ? past : future).push([p.lat, p.lon + unwrap]);
                if (dt === 0) future.push([p.lat, p.lon + unwrap]);
            }
            const trace = pts => () => pts.forEach(([la, lo], i) => {
                const x = mapX(lo), y = mapY(la);
                i ? mapCtx.lineTo(x, y) : mapCtx.moveTo(x, y);
            });
            ctx.lineWidth = 1.1;
            ctx.setLineDash([3, 3]);
            wrapPath(trace(past), null, "rgba(150,225,255,0.34)");
            ctx.setLineDash([]);
            wrapPath(trace(future), null, "rgba(150,225,255,0.8)");
        }

        // ── visibility footprint: the circle of the Earth that has the station
        // above its horizon, central angle acos(R / (R + h)).
        const lam = Math.acos(RE_KM / (RE_KM + altKm));
        const la1 = lat * DEG;
        const ring = [];
        for (let b = 0; b <= 360; b += 4) {
            const th = b * DEG;
            const la2 = Math.asin(Math.sin(la1) * Math.cos(lam) + Math.cos(la1) * Math.sin(lam) * Math.cos(th));
            const dlo = Math.atan2(Math.sin(th) * Math.sin(lam) * Math.cos(la1),
                Math.cos(lam) - Math.sin(la1) * Math.sin(la2));
            ring.push([la2 / DEG, lon + dlo / DEG]);
        }
        ctx.lineWidth = 1;
        wrapPath(() => ring.forEach(([la, lo], i) => {
            const x = mapX(lo), y = mapY(la);
            i ? mapCtx.lineTo(x, y) : mapCtx.moveTo(x, y);
        }), "rgba(255,190,90,0.11)", "rgba(255,200,120,0.55)");

        // ── the station
        const sx = mapX(((lon + 180) % 360 + 360) % 360 - 180), sy = mapY(lat);
        const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 11);
        glow.addColorStop(0, "rgba(255,225,150,0.85)");
        glow.addColorStop(1, "rgba(255,200,120,0)");
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(sx, sy, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fff6e0";
        ctx.beginPath(); ctx.arc(sx, sy, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.font = "700 9px Inter, system-ui, sans-serif";
        ctx.fillStyle = "rgba(255,235,190,0.95)";
        ctx.textAlign = sx > mapW - 34 ? "right" : "left";
        ctx.fillText("ISS", sx + (sx > mapW - 34 ? -8 : 8), sy - 5);
        ctx.textAlign = "left";
    }

    // ─── Projection (facing south; east on the left, west on the right) ───
    // Size from the element's own laid-out box (CSS pins it to the viewport),
    // not window.innerWidth - the same approach the other scene canvases use,
    // and robust when innerWidth momentarily reads 0.
    let W = 0, H = 0, horizon = 0;
    function resize() {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        W = w; H = h; horizon = H * 0.74;
        canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    }
    // Returns screen x/y (and whether it's on-screen and above the horizon).
    function toScreen(alt, az) {
        let rel = az - 180; if (rel > 180) rel -= 360; else if (rel < -180) rel += 360;
        const on = alt > 0 && Math.abs(rel) <= FOV;
        return { x: W / 2 + (rel / FOV) * (W / 2), y: horizon * (1 - Math.max(0, alt) / 90), on };
    }

    let issLive = null;               // { lat, lon, altKm, velKmh, sunlit, look }
    function draw() {
        resize();
        if (!W || !H) return;         // not laid out yet - a later tick will draw
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        const d = new Date();

        // cache projected positions
        const pos = {};
        for (const k in SKY_STARS) {
            const s = SKY_STARS[k];
            const aa = altAz(s[0], s[1], d);
            pos[k] = toScreen(aa.alt, aa.az);
            pos[k].mag = s[2];
        }

        // constellation lines
        ctx.strokeStyle = "rgba(150,205,255,0.22)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (const [a, b] of SKY_LINES) {
            const pa = pos[a], pb = pos[b];
            if (!pa || !pb || !pa.on || !pb.on) continue;
            ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y);
        }
        ctx.stroke();

        // stars
        ctx.globalCompositeOperation = "lighter";
        for (const k in pos) {
            const p = pos[k];
            if (!p.on) continue;
            const r = Math.max(0.8, 2.9 - p.mag * 0.55);
            const near = Math.min(1, (p.y) / horizon + 0.15);   // dimmer toward the horizon haze
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4);
            g.addColorStop(0, "rgba(255,255,255," + (0.95 * near) + ")");
            g.addColorStop(0.35, "rgba(190,225,255," + (0.5 * near) + ")");
            g.addColorStop(1, "rgba(160,210,255,0)");
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.arc(p.x, p.y, r * 4, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "rgba(255,255,255," + near + ")";
            ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.55, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalCompositeOperation = "source-over";

        // labels for the brightest, where they sit clear of the horizon
        ctx.font = "600 11px Inter, system-ui, sans-serif";
        ctx.fillStyle = "rgba(200,225,255,0.7)";
        ctx.textAlign = "left";
        for (const k of SKY_LABELS) {
            const p = pos[k];
            if (!p || !p.on || p.y > horizon - 18) continue;
            ctx.fillText(k.charAt(0).toUpperCase() + k.slice(1), p.x + 7, p.y + 3);
        }

        // live ISS, if it's above the horizon here
        if (issLive && issLive.look && issLive.look.alt > 0) {
            const p = toScreen(issLive.look.alt, issLive.look.az);
            if (p.on) {
                const blink = 0.6 + 0.4 * Math.sin(d.getTime() * 0.006);
                const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 16);
                g.addColorStop(0, "rgba(255,240,190," + (0.9 * blink) + ")");
                g.addColorStop(0.4, "rgba(255,210,120,0.4)");
                g.addColorStop(1, "rgba(255,210,120,0)");
                ctx.fillStyle = g;
                ctx.beginPath(); ctx.arc(p.x, p.y, 16, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = "rgba(255,255,255,0.95)";
                ctx.beginPath(); ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = "rgba(255,225,160,0.8)"; ctx.lineWidth = 1.2;
                ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, Math.PI * 2); ctx.stroke();
                ctx.fillStyle = "rgba(255,235,190,0.95)";
                ctx.font = "700 11px Inter, system-ui, sans-serif";
                ctx.fillText("ISS", p.x + 13, p.y + 3);
            }
        }
    }

    // ─── Slow redraw loop (the sky barely moves; no per-frame cost) ───
    let timer = 0;
    function active() { return document.body.dataset.activeTab === "contact" && !document.hidden; }
    function tick() { if (active()) { draw(); drawMap(); } }
    function start() { if (!timer) { resize(); draw(); timer = setInterval(tick, 2000); } }
    window.addEventListener("resize", () => { resize(); if (active()) { draw(); drawMap(); } });
    window.addEventListener("portfolio:tabchange", (e) => { if (e.detail && e.detail.tab === "contact") { resize(); draw(); drawMap(); } });
    document.addEventListener("visibilitychange", () => { if (active()) { draw(); drawMap(); } });

    // ─── Live ISS fetch ───
    function fmtLatLon(lat, lon) {
        const la = Math.abs(lat).toFixed(1) + "°" + (lat >= 0 ? "N" : "S");
        const lo = Math.abs(lon).toFixed(1) + "°" + (lon >= 0 ? "E" : "W");
        return la + ", " + lo;
    }
    function renderHud() {
        if (!hud) return;
        if (!issLive) { hud.hidden = true; return; }
        const L = issLive.look;
        let here;
        if (L && L.alt > 0) {
            here = '<span class="iss-up">in the sky over ' + OBS_NAME + " right now · " +
                L.alt.toFixed(0) + "° above the horizon</span>";
        } else {
            // "Below the horizon" is the usual case - the Earth itself is in the
            // way - so say how far off it is and when it next comes up.
            const pass = L && orbit ? nextPass(Date.now()) : null;
            let when = "";
            if (pass) {
                when = " · next pass in about " + fmtIn(pass.rise - Date.now()) +
                    ", peaking " + Math.round(pass.maxAlt) + "° up";
            } else if (orbit) {
                when = " · no pass over this horizon for at least " + PASS_WINDOW_H + " hours";
            }
            here = '<span class="iss-down">' + Math.round(L.range).toLocaleString() +
                " km from " + OBS_NAME + " · below the horizon, behind the curve of the Earth" +
                (when ? '<span class="iss-next">' + when + "</span>" : "") +
                "</span>";
        }
        hud.hidden = false;
        (row || hud).innerHTML =
            '<span class="iss-tag">ISS · LIVE</span>' +
            "<span><strong>" + Math.round(issLive.altKm) + " km</strong> altitude</span>" +
            "<span><strong>" + issLive.velKmh.toLocaleString() + " km/h</strong> ground speed</span>" +
            "<span>" + fmtLatLon(issLive.lat, issLive.lon) + (issLive.sunlit ? " · sunlit" : " · in shadow") + "</span>" +
            here;
    }
    let issTimer = 0, issFails = 0;
    async function fetchISS() {
        if (typeof fetch !== "function" || issFails >= 3) return;
        const ctrl = new AbortController();
        const to = setTimeout(() => ctrl.abort(), 6000);
        try {
            const r = await fetch("https://api.wheretheiss.at/v1/satellites/25544", { signal: ctrl.signal, cache: "no-store" });
            clearTimeout(to);
            if (!r.ok) throw new Error("http " + r.status);
            const j = await r.json();
            issLive = {
                lat: +j.latitude, lon: +j.longitude, altKm: +j.altitude,
                velKmh: Math.round(+j.velocity), sunlit: j.visibility !== "eclipsed",
                look: issLook(+j.latitude, +j.longitude, +j.altitude)
            };
            window.__issLive = issLive;
            issFails = 0;
            // Anchored to the local clock, the same one the sky and look angles
            // use, so the model stays self-consistent even if it is a little off.
            addFix(issLive.lat, issLive.lon, issLive.altKm, Date.now());
            renderHud();
            if (active()) { draw(); drawMap(); }
        } catch (e) {
            clearTimeout(to);
            issFails++;
            if (!issLive && hud) hud.hidden = true;   // never got one: stay hidden
        }
    }
    function issLoop() {
        fetchISS();
        clearInterval(issTimer);
        // Poll while Contact is the active tab (a transient first-fetch failure
        // recovers on the next tick); it stops when the visitor leaves.
        issTimer = setInterval(() => {
            if (document.body.dataset.activeTab === "contact") fetchISS();
        }, 5000);
    }

    resize();
    start();

    // The ISS fetch is a third-party request, and only the Contact tab has
    // anywhere to show it - so it waits until someone actually opens Contact
    // rather than firing on every visit to the site. Once started it polls as
    // before. The catalogue sky above does not depend on it and draws regardless.
    let issStarted = false;
    function startISSWhenContact() {
        if (issStarted || document.body.dataset.activeTab !== "contact") return;
        issStarted = true;
        window.removeEventListener("portfolio:tabchange", startISSWhenContact);
        issLoop();
    }
    window.addEventListener("portfolio:tabchange", startISSWhenContact);
    startISSWhenContact();   // deep link straight to #contact
}

function initArrayReadout() {
    const grid = document.querySelector("#array-grid");
    const sourcesEl = document.querySelector("#array-sources");
    if (!grid) return;

    const TAU = Math.PI * 2;
    const c = 2.998e8, kB = 1.380649e-23;
    const freq = 8.4e9;                                   // Hz - X-band
    const lambda = c / freq;                               // m
    const Delem = 5, N = 3, eta = 0.55;                    // dish diameter (m), elements, aperture efficiency
    const toDb = (x) => 10 * Math.log10(x);
    const Gelem = eta * Math.pow(Math.PI * Delem / lambda, 2);
    const Garray = Gelem * N;
    const beamwidthDeg = 70 * (lambda / Delem);
    const PtSat = 20, GtSatDb = 6;                          // satellite downlink Tx power (W), antenna gain (dBi)
    const GtSat = Math.pow(10, GtSatDb / 10);
    const Tsys = 45;                                        // K - cryo-cooled receiver noise temperature
    const N0 = kB * Tsys;                                   // W/Hz
    const B = 2e6;                                          // Hz - channel bandwidth
    const VOYAGER_AU = 172, AU_M = 1.496e11;      // ~172 AU as of mid-2026, receding ~3.6 AU/yr
    const voyagerHours = (VOYAGER_AU * AU_M / c) / 3600;

    const DEF = { elevDeg: 45, rangeKm: 2552, radialV: -3.2 };

    function prW(s) { return PtSat * GtSat * Garray * Math.pow(lambda / (4 * Math.PI * s.rangeKm * 1000), 2); }
    function fsplDb(s) { return 20 * Math.log10(4 * Math.PI * (s.rangeKm * 1000) / lambda); }
    function snrLin(s) { return prW(s) / (N0 * B); }

    const metrics = [
        { label: "Carrier frequency", unit: "GHz", unitName: "X-band downlink", src: 6, get: () => freq / 1e9,
          desc: "X-band, 8.4 GHz - the band NASA's Deep Space Network uses to talk to spacecraft beyond Earth orbit, chosen to balance atmospheric loss against how large a dish has to be." },
        { label: "Wavelength", unit: "cm", unitName: "λ = c ⁄ f", src: 6, get: () => lambda * 100,
          desc: "Barely a hand's width. Every gain, beamwidth, and path-loss figure below scales off this one number." },
        { label: "Element diameter", unit: "m", unitName: "per-dish diameter D", src: 1, get: () => Delem,
          desc: "Each dish in the array - modest next to the Deep Space Network's 34 m and 70 m giants, made up for by combining several together." },
        { label: "Array elements", text: "3", unitName: "dishes combined coherently", src: 2,
          desc: "Three dishes phased together so their signals add in step - the 'phased' in phased array. It's the same trick radio interferometers and modern 5G base stations use to fake a much bigger antenna." },
        { label: "Element gain", unit: "dBi", unitName: "single dish  G = η(πD ⁄ λ)²", src: 1, get: () => toDb(Gelem),
          desc: "How strongly one dish focuses energy into a narrow beam versus radiating it evenly in all directions - decibels relative to an isotropic radiator." },
        { label: "Array gain", unit: "dBi", unitName: "combined  G ≈ N·G₁", src: 2, get: () => toDb(Garray),
          desc: "Combine three dishes coherently and the gain multiplies by their number - almost 5 dB free, no bigger glass required." },
        { label: "Beamwidth", unit: "°", unitName: "half-power  θ ≈ 70λ ⁄ D", src: 1, get: () => beamwidthDeg,
          desc: "How narrow the beam is - under a degree wide. Aim it off by this much and the link budget below collapses." },
        { label: "Satellite Tx power", unit: "W", unitName: "downlink transmitter", src: 6, get: () => PtSat,
          desc: "What the tracked satellite is pushing out - a fraction of the array's own transmit power, because it's running on solar panels, not a wall socket." },
        { label: "Satellite antenna gain", unit: "dBi", unitName: "small onboard antenna", src: 1, get: () => GtSatDb,
          desc: "A modest patch antenna, nothing like the array's dishes - most spacecraft can't afford the mass or pointing precision for anything bigger." },
        { label: "Elevation", unit: "°", unitName: "live tracked elevation", src: 2, get: (s) => s.elevDeg,
          desc: "How high the pass sits above the horizon right now. Every value below the line updates live as the array tracks it rising and setting." },
        { label: "Slant range", unit: "km", unitName: "array → satellite", src: 2, get: (s) => s.rangeKm,
          desc: "Straight-line distance to the pass, closest near zenith and longest near the horizon - the reason low passes are the hardest to close a link with." },
        { label: "Free-space path loss", unit: "dB", unitName: "Friis  20 log₁₀(4πd ⁄ λ)", src: 0, get: (s) => fsplDb(s),
          desc: "How much the signal is diluted just by spreading out over that distance - nothing absorbs it, geometry alone does this much damage." },
        { label: "Received power", unit: "dBm", unitName: "Friis  Pr = Pt·Gt·Gr·(λ ⁄ 4πd)²", src: 0, get: (s) => toDb(prW(s) * 1000),
          desc: "What actually lands in the receiver after every gain and loss above is multiplied together - typically a hundred trillion times weaker than the transmitted signal." },
        { label: "System noise temperature", unit: "K", unitName: "receiver Tsys", src: 3, get: () => Tsys,
          desc: "The receiver's own thermal noise, expressed as an equivalent temperature. Cryogenically cooled front ends push this down near the physical floor to hear fainter signals." },
        { label: "Noise power density", unit: "W/Hz", unitName: "N₀ = kT", src: 3, get: () => N0,
          desc: "The noise floor per hertz of bandwidth - vanishingly small, but the signal above is fainter still, which is the entire game of a deep-space link." },
        { label: "Receiver bandwidth", unit: "MHz", unitName: "channel B", src: 4, get: () => B / 1e6,
          desc: "How much spectrum the receiver listens across. Widen it and more noise gets in with the signal - narrow it too far and the data rate below has to drop." },
        { label: "Carrier-to-noise density", unit: "dB-Hz", unitName: "C ⁄ N₀ = Pr ⁄ N₀", src: 0, get: (s) => toDb(prW(s) / N0),
          desc: "The signal measured against noise-per-hertz rather than total noise - the standard yardstick engineers use to compare links regardless of bandwidth choice." },
        { label: "Signal-to-noise ratio", unit: "dB", unitName: "SNR", src: 4, get: (s) => toDb(snrLin(s)),
          desc: "Signal against the noise actually inside the receiver's bandwidth. This is the number that decides whether the channel capacity below is generous or razor-thin." },
        { label: "Channel capacity", unit: "Mbit/s", unitName: "Shannon  C = B log₂(1 + S ⁄ N)", src: 4, get: (s) => (B * Math.log2(1 + snrLin(s))) / 1e6,
          desc: "The hard ceiling on error-free data rate for this link right now, set only by bandwidth and SNR - no cleverer encoding can beat it, only approach it." },
        { label: "Doppler shift", unit: "kHz", unitName: "Δf = f·v ⁄ c", src: 5, get: (s) => (freq * (-s.radialV * 1000) / c) / 1e3,
          desc: "The carrier drifts as the pass closes in and pulls away - blueshifted (+) while approaching, redshifted (−) after zenith. Receivers have to chase this in real time or lose lock entirely." },
        { label: "Round-trip light time", unit: "ms", unitName: "2d ⁄ c", src: 6, get: (s) => (2 * s.rangeKm * 1000 / c) * 1000,
          desc: "How long a ping takes to reach the pass and its echo to return - milliseconds here, but the same 2d ⁄ c law stretches to hours once the target is truly deep space." },
        { label: "Voyager 1 light time", unit: "hr", unitName: "one-way, for scale", src: 7, get: () => voyagerHours,
          desc: "For real deep-space contact: Voyager 1 sits roughly 172 AU out, so its answer to a single ping takes the better part of two days round trip - light time, not bandwidth, is the true limit out there." }
    ];

    function fmt(x) {
        if (!isFinite(x)) return "∞";
        const ax = Math.abs(x);
        if (ax !== 0 && (ax >= 1e5 || ax < 1e-3)) {
            const e = Math.floor(Math.log10(ax));
            return (x / Math.pow(10, e)).toFixed(2) + "×10<sup>" + e + "</sup>";
        }
        if (ax >= 100) return x.toFixed(0);
        if (ax >= 10) return x.toFixed(1);
        if (ax >= 1) return x.toFixed(2);
        return x.toFixed(3);
    }

    // ─── per-card concept micro-animations (signal-array edition) ───
    const SIMS = {
        dish(ctx, w, hh, t) {
            const cx = w / 2, cy = hh * 0.64, R = Math.min(w, hh) * 0.34;
            ctx.strokeStyle = "rgba(120,222,232,0.5)"; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(cx - R, cy); ctx.quadraticCurveTo(cx, cy - R * 0.7, cx + R, cy); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(cx, cy - R * 0.35); ctx.lineTo(cx, cy - R * 1.05); ctx.stroke();
            const p = 0.5 + 0.5 * Math.sin(t * 4);
            ctx.globalCompositeOperation = "lighter";
            const g = ctx.createRadialGradient(cx, cy - R * 1.05, 0, cx, cy - R * 1.05, 5);
            g.addColorStop(0, `rgba(195,255,250,${0.9 * p})`); g.addColorStop(1, "rgba(120,222,232,0)");
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy - R * 1.05, 5, 0, TAU); ctx.fill();
            ctx.globalCompositeOperation = "source-over";
        },
        wave(ctx, w, hh, t) {
            const cy = hh / 2;
            ctx.strokeStyle = "rgba(120,222,232,0.75)"; ctx.lineWidth = 1.4;
            ctx.beginPath();
            for (let x = 0; x <= w; x += 2) { const y = cy + Math.sin(x * 0.14 - t * 4) * hh * 0.28; x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
            ctx.stroke();
        },
        beam(ctx, w, hh, t) {
            const cx = w * 0.12, cy = hh / 2, len = w * 0.88;
            const lobe = 0.55 + 0.25 * Math.sin(t * 3);
            ctx.globalCompositeOperation = "lighter";
            const g = ctx.createLinearGradient(cx, cy, cx + len, cy);
            g.addColorStop(0, "rgba(120,222,232,0.5)"); g.addColorStop(1, "rgba(120,222,232,0)");
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.quadraticCurveTo(cx + len * 0.6, cy - hh * 0.34 * lobe, cx + len, cy);
            ctx.quadraticCurveTo(cx + len * 0.6, cy + hh * 0.34 * lobe, cx, cy);
            ctx.closePath(); ctx.fill();
            ctx.globalCompositeOperation = "source-over";
        },
        orbit(ctx, w, hh, t) {
            // satellite pass - a dot arcing horizon to horizon across the block
            const y0 = hh * 0.85, top = hh * 0.2;
            ctx.strokeStyle = "rgba(120,222,232,0.16)"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(w, y0); ctx.stroke();
            ctx.strokeStyle = "rgba(120,222,232,0.3)";
            ctx.beginPath();
            for (let x = 0; x <= w; x += 4) {
                const y = y0 - Math.sin((x / w) * Math.PI) * (y0 - top);
                x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.stroke();
            const p = (t * 0.12) % 1;
            ctx.globalCompositeOperation = "lighter";
            for (let k = 3; k >= 0; k--) {
                const kp = p - k * 0.02;
                if (kp < 0) continue;
                const px = kp * w, py = y0 - Math.sin(kp * Math.PI) * (y0 - top);
                const g = ctx.createRadialGradient(px, py, 0, px, py, 4 - k * 0.7);
                g.addColorStop(0, `rgba(255,255,255,${0.9 * (1 - k / 4)})`);
                g.addColorStop(1, "rgba(120,222,232,0)");
                ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, 4 - k * 0.7, 0, TAU); ctx.fill();
            }
            ctx.globalCompositeOperation = "source-over";
        },
        doppler(ctx, w, hh, t) {
            // wave compressed on the approach side, stretched on the receding side
            const cy = hh / 2;
            ctx.strokeStyle = "rgba(120,222,232,0.75)"; ctx.lineWidth = 1.4;
            ctx.beginPath();
            let ph = -t * 4;
            for (let x = 0; x <= w; x += 2) {
                ph += 0.14 * (1.55 - (x / w) * 1.1) * 2;
                const y = cy + Math.sin(ph) * hh * 0.28;
                x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.stroke();
        },
        noise(ctx, w, hh, t) {
            ctx.strokeStyle = "rgba(120,222,232,0.6)"; ctx.lineWidth = 1.2;
            ctx.beginPath();
            for (let x = 0; x <= w; x += 3) {
                const y = hh / 2 + (Math.sin(x * 0.5 + t * 10) * 0.3 + Math.sin(x * 1.7 - t * 17) * 0.5 + (Math.random() - 0.5) * 0.4) * hh * 0.28;
                x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.stroke();
        },
        ping(ctx, w, hh, t) {
            const cx = w / 2, cy = hh / 2;
            ctx.globalCompositeOperation = "lighter";
            for (let k = 0; k < 3; k++) {
                const p = (t * 0.6 + k / 3) % 1, r = p * Math.min(w, hh) * 0.48;
                ctx.strokeStyle = `rgba(120,222,232,${(1 - p) * 0.6})`; ctx.lineWidth = 1.3;
                ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
            }
            ctx.globalCompositeOperation = "source-over";
        }
    };
    const simNames = ["wave", "wave", "dish", "dish", "beam", "beam", "beam", "orbit", "orbit", "orbit", "orbit", "ping", "ping", "noise", "noise", "wave", "noise", "noise", "wave", "doppler", "ping", "ping"];

    const valueEls = [];
    const sims = [];
    metrics.forEach((m, i) => {
        const card = document.createElement("div");
        card.className = "telemetry-card";
        const value = document.createElement("span");
        value.className = "t-value";
        if (m.text) { value.textContent = m.text; value.classList.add("t-text"); } else value.textContent = "-";
        card.innerHTML = `<span class="t-label">${m.label}</span>`;
        card.appendChild(value);
        const unitRow = document.createElement("div");
        unitRow.className = "t-unit-row";
        const unit = document.createElement("span");
        unit.className = "t-unit";
        unit.innerHTML = m.unit ? m.unit : "&nbsp;";
        const unitName = document.createElement("span");
        unitName.className = "t-unit-name";
        unitName.textContent = m.unitName || "";
        if (!m.text) unitRow.appendChild(unit);
        if (m.unitName) unitRow.appendChild(unitName);
        card.appendChild(unitRow);
        const simCanvas = document.createElement("canvas");
        simCanvas.className = "t-sim";
        simCanvas.setAttribute("aria-hidden", "true");
        card.appendChild(simCanvas);
        sims.push({ canvas: simCanvas, draw: SIMS[simNames[i]] || SIMS.dish, ctx: null });
        if (m.desc) {
            const desc = document.createElement("p");
            desc.className = "t-desc";
            desc.textContent = m.desc;
            card.appendChild(desc);
        }
        grid.appendChild(card);
        valueEls.push(value);
    });

    if (sourcesEl) {
        sourcesEl.innerHTML = "Sources - " + ARRAY_SOURCES.map((s, i) => `<sup>${i + 1}</sup> <a href="${s.url}" target="_blank" rel="noreferrer">${s.name}</a>`).join(" · ");
    }
    metrics.forEach((m, i) => valueEls[i].parentElement.querySelector(".t-label").insertAdjacentHTML("beforeend", `<sup>${m.src + 1}</sup>`));

    let lastUpdate = 0;
    function update(now) {
        requestAnimationFrame(update);
        if (now - lastUpdate < 120) return;
        lastUpdate = now;
        if (document.body.dataset.activeTab !== "contact" || document.hidden) return;
        const s = window.__arrayState || DEF;
        for (let i = 0; i < metrics.length; i++) {
            if (metrics[i].text) continue;
            valueEls[i].innerHTML = fmt(metrics[i].get(s));
        }
    }
    requestAnimationFrame(update);

    // ─── concept micro-animation loop (~30fps, only while visible) ───
    let simsVisible = true;
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((es) => { simsVisible = es[0].isIntersecting; }, { rootMargin: "150px" });
        io.observe(grid);
    }
    observeSimCards(sims);
    const dprMax = PERF.dpr;
    let simLast = 0;
    function drawSims(now) {
        requestAnimationFrame(drawSims);
        if (now - simLast < PERF.simFrame) return;
        simLast = now;
        if (document.body.dataset.activeTab !== "contact" || document.hidden || !simsVisible) return;
        const tt = now / 1000;
        for (const sim of sims) {
            if (!sim.vis) continue;
            const cc = sim.canvas, cw = cc.clientWidth, ch = cc.clientHeight;
            if (!cw || !ch) continue;
            const bw = Math.round(cw * dprMax), bh = Math.round(ch * dprMax);
            if (cc.width !== bw || cc.height !== bh) { cc.width = bw; cc.height = bh; sim.ctx = cc.getContext("2d"); }
            const cx2 = sim.ctx; if (!cx2) continue;
            cx2.setTransform(dprMax, 0, 0, dprMax, 0, 0);
            cx2.clearRect(0, 0, cw, ch);
            sim.draw(cx2, cw, ch, tt);
        }
    }
    requestAnimationFrame(drawSims);
}

/* ═══════════════════════════════════════════════════════════════════
   Array equations - antenna theory, propagation, and information
   theory behind the deep-space link readout above.
   ═══════════════════════════════════════════════════════════════════ */
function renderArrayEquations() {
    const grid = document.querySelector("#array-equation-grid");
    if (!grid) return;

    const F = (n, d) => `<span class="frac"><span class="frac-n">${n}</span><span class="frac-d">${d}</span></span>`;

    const equations = [
        {
            name: "Friis Transmission Equation",
            formula: `<i>P</i><sub>r</sub> = <i>P</i><sub>t</sub>&middot;<i>G</i><sub>t</sub>&middot;<i>G</i><sub>r</sub>&middot;${F("<i>&lambda;</i>²", "(4&pi;<i>d</i>)²")}`,
            vars: [
                [`<i>P</i><sub>t</sub>, <i>P</i><sub>r</sub>`, "transmitted and received power"],
                [`<i>G</i><sub>t</sub>, <i>G</i><sub>r</sub>`, "transmit and receive antenna gain"],
                [`<i>d</i>`, "distance between the antennas"]
            ],
            explain: "The master equation of every radio link, from Wi-Fi to Voyager. Received power falls with the square of distance - double the range and only a quarter of the signal survives, which is exactly why every other number in the readout above exists to claw that loss back.",
            src: 0
        },
        {
            name: "Parabolic Antenna Gain",
            formula: `<i>G</i> = <i>&eta;</i><span class="eq-big-delim">(</span>${F("&pi;<i>D</i>", "<i>&lambda;</i>")}<span class="eq-big-delim">)</span>²`,
            vars: [
                [`<i>G</i>`, "antenna gain"],
                [`<i>&eta;</i>`, "aperture efficiency"],
                [`<i>D</i>`, "dish diameter"]
            ],
            explain: "Gain grows with the dish's area, so doubling the diameter quadruples the gain - the reason deep-space dishes are enormous. A shorter wavelength buys the same gain from a smaller dish, at the cost of a narrower, harder-to-aim beam.",
            src: 1
        },
        {
            name: "Half-Power Beamwidth",
            formula: `<i>&theta;</i> &approx; 70 ${F("<i>&lambda;</i>", "<i>D</i>")}`,
            vars: [
                [`<i>&theta;</i>`, "beamwidth (degrees)"],
                [`<i>&lambda;</i>`, "wavelength"],
                [`<i>D</i>`, "dish diameter"]
            ],
            explain: "The same aperture that buys gain also narrows the beam - the two are opposite sides of one trade. A dish that can hear whispers across the solar system can also miss its target entirely if pointed a fraction of a degree off.",
            src: 1
        },
        {
            name: "Free-Space Path Loss",
            formula: `<i>L</i> = 20 log<sub>10</sub><span class="eq-big-delim">(</span>${F("4&pi;<i>d</i>", "<i>&lambda;</i>")}<span class="eq-big-delim">)</span>`,
            vars: [
                [`<i>L</i>`, "path loss (dB)"],
                [`<i>d</i>`, "distance"],
                [`<i>&lambda;</i>`, "wavelength"]
            ],
            explain: "Just the inverse-square law from Friis, restated in decibels because the losses involved are so large that linear ratios stop being readable. This is the term that turns a kilowatt transmitter into a whisper by the time it reaches a receiver millions of kilometres away.",
            src: 0
        },
        {
            name: "Phased-Array Gain",
            formula: `<i>G</i><sub>array</sub> &asymp; <i>N</i>&middot;<i>G</i><sub>1</sub>`,
            vars: [
                [`<i>G</i><sub>array</sub>`, "combined array gain"],
                [`<i>N</i>`, "number of elements"],
                [`<i>G</i><sub>1</sub>`, "gain of a single element"]
            ],
            explain: "Combine <i>N</i> dishes so their signals add up in phase and the gain scales linearly with <i>N</i> - free directivity without grinding a single larger mirror. It's the same coherent-combining principle behind radio interferometers, and behind a phone's 5G beamforming antenna array.",
            src: 2
        },
        {
            name: "Doppler Shift",
            formula: `&Delta;<i>f</i> = <i>f</i> ${F("<i>v</i>", "<i>c</i>")}`,
            vars: [
                [`&Delta;<i>f</i>`, "frequency shift"],
                [`<i>f</i>`, "carrier frequency"],
                [`<i>v</i>`, "radial velocity (closing or receding)"]
            ],
            explain: "A pass closing in blueshifts the carrier; one pulling away redshifts it. Real receivers have to actively track this drift to stay locked on the signal - the same effect an ambulance siren demonstrates for free.",
            src: 5
        },
        {
            name: "Noise Power Spectral Density",
            formula: `<i>N</i><sub>0</sub> = <i>k</i><i>T</i>`,
            vars: [
                [`<i>N</i><sub>0</sub>`, "noise power per hertz"],
                [`<i>k</i>`, "Boltzmann's constant"],
                [`<i>T</i>`, "system noise temperature"]
            ],
            explain: "Thermal agitation of electrons in the receiver hardware sets a noise floor from physics alone, no matter how well everything is built. Cooling the front end - literally, with cryogenics - is the most direct way to hear fainter signals, which is exactly why the Deep Space Network's receivers run cold.",
            src: 3
        },
        {
            name: "Shannon-Hartley Capacity",
            formula: `<i>C</i> = <i>B</i> log<sub>2</sub><span class="eq-big-delim">(</span>1 + ${F("<i>S</i>", "<i>N</i>")}<span class="eq-big-delim">)</span>`,
            vars: [
                [`<i>C</i>`, "channel capacity"],
                [`<i>B</i>`, "bandwidth"],
                [`<i>S</i> ⁄ <i>N</i>`, "signal-to-noise ratio"]
            ],
            explain: "The absolute ceiling on error-free data rate for a given bandwidth and SNR - no amount of clever coding can beat it, only approach it. It's why deep-space missions trade bit rate for distance: as the link above weakens, this ceiling drops and engineers can only slow down and wait.",
            src: 4
        }
    ];

    equations.forEach((eq) => {
        const card = document.createElement("article");
        card.className = "equation-card";
        const src = ARRAY_SOURCES[eq.src];
        const varsHtml = `<ul class="equation-vars">${eq.vars.map(([sym, def]) => `<li>${sym} - ${def}</li>`).join("")}</ul>`;
        card.innerHTML = `
            <span class="equation-name">${eq.name}</span>
            <div class="equation-formula">${eq.formula}</div>
            ${varsHtml}
            <p class="equation-explain">${eq.explain}</p>
            <a class="equation-source" href="${src.url}" target="_blank" rel="noreferrer">${src.name}</a>
        `;
        grid.appendChild(card);
    });
}

/* ═══════════════════════════════════════════════════════════════════
   Lightbox - full-size photo viewer opened from the masonry gallery.
   ═══════════════════════════════════════════════════════════════════ */
function initLightbox() {
    const grid = document.querySelector("#photo-grid");
    if (!grid) return;
    const photos = profile.photos;

    const box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Photo viewer");
    box.innerHTML = `
        <button class="lightbox-btn lightbox-close" type="button" aria-label="Close viewer">&times;</button>
        <button class="lightbox-btn lightbox-prev" type="button" aria-label="Previous photo">&#8249;</button>
        <div class="lightbox-content">
            <figure class="lightbox-figure">
                <div class="lightbox-stage"></div>
            </figure>
            <aside class="lightbox-info">
                <figcaption class="lightbox-caption"><strong></strong><span></span></figcaption>
                <div class="lightbox-tags" aria-label="Tags"></div>
                <dl class="lightbox-meta"></dl>
                <!-- Only for photos whose EXIF is complete enough to simulate
                     (photo.optics); paint() hides it otherwise. -->
                <button class="lightbox-optics" type="button" hidden>
                    <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16">
                        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/>
                        <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="2"/>
                    </svg>
                    <span>Compute this frame's optics</span>
                </button>
                <button class="lightbox-share" type="button">
                    <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16">
                        <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                              d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1m-2 6a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>
                    </svg>
                    <span class="lightbox-share-label">Copy link to this frame</span>
                </button>
                <div class="lightbox-downloads">
                    <a class="lightbox-download" download>
                        <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16">
                            <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                                  d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16"/>
                        </svg>
                        <span class="lightbox-download-label">Download</span>
                    </a>
                    <div class="lightbox-res" hidden>
                        <button class="lightbox-res-toggle" type="button" aria-expanded="false">
                            <span>Other sizes</span>
                            <svg viewBox="0 0 24 24" aria-hidden="true" width="14" height="14">
                                <path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="m6 9 6 6 6-6"/>
                            </svg>
                        </button>
                        <ul class="lightbox-res-menu" hidden></ul>
                    </div>
                </div>
            </aside>
        </div>
        <button class="lightbox-btn lightbox-next" type="button" aria-label="Next photo">&#8250;</button>
    `;
    document.body.appendChild(box);

    const stage = box.querySelector(".lightbox-stage");
    const info = box.querySelector(".lightbox-info");
    const capBlock = box.querySelector(".lightbox-caption");
    const capTitle = box.querySelector(".lightbox-caption strong");
    const capDetail = box.querySelector(".lightbox-caption span");
    const tagList = box.querySelector(".lightbox-tags");
    const metaList = box.querySelector(".lightbox-meta");
    const btnOptics = box.querySelector(".lightbox-optics");
    const btnShare = box.querySelector(".lightbox-share");
    const shareLabel = box.querySelector(".lightbox-share-label");
    const downloadsWrap = box.querySelector(".lightbox-downloads");
    const btnDownload = box.querySelector(".lightbox-download");
    const dlLabel = box.querySelector(".lightbox-download-label");
    const resWrap = box.querySelector(".lightbox-res");
    const resToggle = box.querySelector(".lightbox-res-toggle");
    const resMenu = box.querySelector(".lightbox-res-menu");
    const btnClose = box.querySelector(".lightbox-close");
    const btnPrev = box.querySelector(".lightbox-prev");
    const btnNext = box.querySelector(".lightbox-next");

    // The order photo settings are listed in the side panel; only fields the
    // photo actually carries are rendered, so stripped exports just show less.
    const META_FIELDS = [
        ["taken", "Taken"],
        ["camera", "Camera"],
        ["lens", "Lens"],
        ["focal", "Focal length"],
        ["aperture", "Aperture"],
        ["shutter", "Shutter"],
        ["iso", "ISO"],
        ["exposure", "Exposure"],
        ["brightness", "Brightness"],
        ["dimensions", "Dimensions"]
    ];

    const esc = (s) => String(s).replace(/[&<>"]/g, (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

    // Suggested "Save as" name: the photo's title (else its gallery file name),
    // with the size appended (e.g. `aurora-6000.jpg`) so different resolutions
    // don't overwrite each other.
    function downloadName(p, variant) {
        const galleryBase = (p.image || "").split("/").pop() || "photo.jpg";
        const ext = (((variant && variant.href) || galleryBase).match(/\.[a-z0-9]+$/i) || [".jpg"])[0];
        const stem = p.title
            ? p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
            : galleryBase.replace(/\.[a-z0-9]+$/i, "");
        const key = (variant && variant.href)
            ? variant.href.split("/").pop().replace(/\.[a-z0-9]+$/i, "")
            : "";
        const tag = (key && p.downloads && p.downloads.length > 1) ? `-${key}` : "";
        return `${stem || "photo"}${tag}${ext}`;
    }

    // Honour the OS "reduce motion" setting - the racking/focus effects collapse
    // to plain swaps when it's on.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let index = 0, lastFocus = null, navTimer = 0, closeTimer = 0, shareTimer = 0;

    /* ── The viewer's URL ──────────────────────────────────────────────────
       Open a photograph and the address bar names it, so the link in the
       browser is always a link to what is actually on screen.

       The viewer is kept exactly one history entry deep. Opening pushes;
       stepping between frames replaces, so walking thirty-six photographs
       doesn't bury the gallery under thirty-six Back presses; closing pops
       that one entry back off. The upshot is that Back closes the viewer,
       which is what a phone's back gesture is expected to do, and one more
       Back leaves the gallery the way it always did.

       `pushedEntry` records whether the entry on top is ours to pop. On a
       shared ?photo= link it is not - the visitor navigated to that entry
       themselves - so closing rewrites the URL in place rather than sending
       them back off the site they just arrived at. ── */
    let pushedEntry = false;

    // Put the share button back to its resting state. The fallback path leaves
    // the frame's URL sitting in the label, so this has to run whenever the
    // frame changes - otherwise the button would go on offering a link to the
    // photograph you were looking at a moment ago.
    function resetShareLabel() {
        clearTimeout(shareTimer);
        shareLabel.textContent = "Copy link to this frame";
        btnShare.removeAttribute("aria-label");
    }

    function writePhotoParam(slug, push) {
        const params = new URLSearchParams(location.search);
        if (slug) params.set("photo", slug);
        else params.delete("photo");
        const qs = params.toString();
        const url = location.pathname + (qs ? "?" + qs : "") + location.hash;
        if (push) history.pushState(history.state, "", url);
        else history.replaceState(history.state, "", url);
    }

    // Warm the frames either side of the one on screen. Arrow-key and swipe
    // navigation is the common way through a gallery, so by the time the rack
    // -focus transition finishes the next image is usually already decoded.
    // Detached <img> elements are enough - the browser caches the fetch, and
    // matching srcset/sizes means it warms the exact tier the viewer will ask
    // for rather than a second, larger copy.
    const warmed = new Set();
    function preloadNeighbours(from) {
        const seq = currentSeq();
        if (seq.length < 2) return;
        let pos = seq.indexOf(from);
        if (pos === -1) return;
        for (const d of [1, -1]) {
            const p = photos[seq[((pos + d) % seq.length + seq.length) % seq.length]];
            if (!p || !p.image || warmed.has(p.image)) continue;
            const srcs = lightboxImageSources(p);
            if (!srcs) continue;
            warmed.add(p.image);
            const pre = new Image();
            pre.sizes = PHOTO_VIEW_SIZES;
            pre.srcset = srcs.srcset;
            pre.src = srcs.src;
        }
    }

    // Swap the viewer's contents to photo i - no transition, just the new frame,
    // caption, staggered EXIF read-out and download link.
    function paint(i) {
        index = (i + photos.length) % photos.length;
        const p = photos[index];
        stage.innerHTML = "";
        if (p.image) {
            stage.classList.remove("is-placeholder");
            stage.style.removeProperty("--photo-gradient");
            const img = document.createElement("img");
            const srcs = lightboxImageSources(p);
            if (srcs) {
                img.src = srcs.src;
                img.srcset = srcs.srcset;
                img.sizes = PHOTO_VIEW_SIZES;
            } else {
                // No thumbnail ladder for this frame (build_photos.py could not
                // write one): the original is all there is.
                img.src = p.image;
            }
            // The frame's true pixel dimensions, so the stage reserves the right
            // box before a byte arrives and prev/next never reflows the viewer.
            const dims = ((p.meta && p.meta.dimensions) || "").match(/(\d+)\D+(\d+)/);
            if (dims) { img.width = +dims[1]; img.height = +dims[2]; }
            img.decoding = "async";
            img.alt = p.title;
            stage.appendChild(img);
            preloadNeighbours(index);
        } else {
            stage.classList.add("is-placeholder");
            stage.style.setProperty("--photo-gradient", p.gradient);
        }

        capTitle.textContent = p.title || "";
        capDetail.textContent = p.detail || "";
        capBlock.style.display = (p.title || p.detail) ? "" : "none";

        // Tags are buttons: clicking one filters the gallery to it and closes the
        // viewer (see the tagList handler below). --tag-rgb tints them to the photo.
        const tags = p.tags || [];
        const accentRgb = hexToRgb(p.accent);
        if (accentRgb) tagList.style.setProperty("--tag-rgb", accentRgb);
        else tagList.style.removeProperty("--tag-rgb");
        tagList.innerHTML = tags.map((t) =>
            `<button type="button" class="lightbox-tag" data-tag="${esc(t)}">${esc(t)}</button>`).join("");
        tagList.style.display = tags.length ? "" : "none";

        const meta = p.meta || {};
        // `--i` staggers each row's entrance animation (see .lightbox-meta CSS).
        // It is set through the CSSOM rather than a style="" attribute: the
        // page's CSP allows no inline styles, and a style attribute written
        // into innerHTML is exactly that. The CSSOM is not covered by it.
        const rows = META_FIELDS
            .filter(([key]) => meta[key])
            .map(([key, label]) => `<div class="meta-row"><dt>${label}</dt><dd>${esc(meta[key])}</dd></div>`);
        if (meta.location) {
            rows.push(
                `<div class="meta-row"><dt>Location</dt><dd>` +
                `<a href="${esc(safeHttpUrl(meta.location.url))}" target="_blank" rel="noopener noreferrer">${esc(meta.location.text)}</a>` +
                `</dd></div>`);
        }
        metaList.innerHTML = rows.join("");
        metaList.querySelectorAll(".meta-row").forEach((row, n) => row.style.setProperty("--i", n));
        metaList.style.display = rows.length ? "" : "none";

        // Photos with enough EXIF can drive the optics readout (see loadOpticsFrame).
        btnOptics.hidden = !p.optics;

        // Only frames with a file have a slug, and so only they are addressable;
        // a placeholder tile has no link worth handing anyone. Reset the label
        // too, in case the last frame was left showing "Link copied".
        btnShare.hidden = !p.image;
        resetShareLabel();

        // Downloads: the last (largest) entry is the default, full-resolution
        // grab; the rest populate the "Other sizes" picker.
        closeResMenu();
        const dls = (p.downloads && p.downloads.length)
            ? p.downloads
            : (p.image ? [{ label: "Original", href: p.image, w: 0, h: 0, size: "" }] : []);
        if (dls.length) {
            downloadsWrap.style.display = "";
            const def = dls[dls.length - 1];
            btnDownload.href = def.href;
            btnDownload.setAttribute("download", downloadName(p, def));
            dlLabel.textContent = (dls.length > 1 && def.w && def.h)
                ? `Download ${def.label} · ${def.w} × ${def.h}`
                : "Download";

            if (dls.length > 1) {
                resMenu.innerHTML = dls.slice().reverse().map((d) =>
                    `<li><a download="${esc(downloadName(p, d))}" href="${esc(d.href)}">` +
                    `<span class="res-label">${esc(d.label)}</span>` +
                    `<span class="res-dims">${d.w} × ${d.h}</span>` +
                    `<span class="res-size">${esc(d.size || "")}</span></a></li>`).join("");
                resWrap.hidden = false;
            } else {
                resMenu.innerHTML = "";
                resWrap.hidden = true;
            }
        } else {
            downloadsWrap.style.display = "none";
        }

        // The side panel is empty for a placeholder tile with no caption; hide it.
        info.style.display = (capBlock.style.display !== "none" || tags.length || rows.length || dls.length) ? "" : "none";
    }

    function closeResMenu() {
        resMenu.hidden = true;
        resToggle.setAttribute("aria-expanded", "false");
    }

    // Show photo i. With a direction ("next"/"prev") it plays a rack-focus:
    // the current frame defocuses and drifts off, the new one racks in from the
    // opposite side. Without one (opening, or reduced motion) it just cuts.
    function show(i, dir) {
        const n = photos.length;
        const target = ((i % n) + n) % n;
        // Named up front rather than after the rack-focus lands: the URL should
        // follow the intent, not trail it by the 170ms of the transition. The
        // share button is reset on the same beat, so it can never spend those
        // 170ms displaying a link that disagrees with the address bar.
        writePhotoParam(photoSlug(photos[target]), false);
        resetShareLabel();
        clearTimeout(navTimer);
        stage.classList.remove("rack-in-next", "rack-in-prev");
        if (!dir || target === index || reduceMotion.matches) {
            stage.classList.remove("rack-out-next", "rack-out-prev");
            paint(target);
            return;
        }
        const out = dir === "next" ? "rack-out-next" : "rack-out-prev";
        const into = dir === "next" ? "rack-in-next" : "rack-in-prev";
        stage.classList.add(out);
        navTimer = setTimeout(() => {
            paint(target);
            stage.classList.remove(out);
            stage.classList.add(into);   // start-state applied same tick -> no flash
            navTimer = setTimeout(() => stage.classList.remove(into), 360);
        }, 170);
    }

    // The profile indices currently rendered in the grid, in display order. Prev/
    // next walk this so they stay within the active tag filter and current sort,
    // rather than jumping to a photo that's hidden from the gallery.
    function currentSeq() {
        return [...grid.querySelectorAll(".photo-tile")].map((t) => Number(t.dataset.index) || 0);
    }
    function step(delta, dir) {
        const seq = currentSeq();
        if (!seq.length) return;
        let pos = seq.indexOf(index);
        if (pos === -1) pos = 0;
        show(seq[((pos + delta) % seq.length + seq.length) % seq.length], dir);
    }

    // Every visible, focusable control in the viewer, in DOM order - used to trap
    // Tab inside the dialog. Querying live keeps the resolution links included
    // only while the menu is open.
    function focusables() {
        return [...box.querySelectorAll("a[href], button")]
            .filter((el) => el.offsetParent !== null && !el.disabled);
    }

    function onKey(e) {
        if (e.key === "Escape") {
            if (!resMenu.hidden) { closeResMenu(); resToggle.focus(); }
            else { close(); }
        }
        else if (e.key === "ArrowRight") { step(1, "next"); }
        else if (e.key === "ArrowLeft") { step(-1, "prev"); }
        else if (e.key === "Tab") {
            const f = focusables();
            if (!f.length) return;
            const idx = f.indexOf(document.activeElement);
            e.preventDefault();
            if (idx === -1) { f[0].focus(); return; }
            f[(idx + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
    }

    // `fromHistory` means the visitor navigated to this photo rather than
    // clicking it - a shared link, or Forward back into the viewer - so the
    // history entry already exists and must not be duplicated.
    function open(i, fromHistory) {
        // The globe can ask for a photo while the viewer is already up; that is
        // a move between frames, not a second opening, and must not push again.
        if (box.classList.contains("open")) { show(i); return; }
        lastFocus = document.activeElement;
        clearTimeout(closeTimer);
        box.classList.remove("is-closing");
        paint(i);
        if (!fromHistory) {
            writePhotoParam(photoSlug(photos[index]), true);
            pushedEntry = true;
        }
        box.classList.add("open");
        if (!reduceMotion.matches) {
            // Retrigger the "rack into focus" entrance each time it opens.
            box.classList.remove("is-opening");
            void box.offsetWidth;
            box.classList.add("is-opening");
            setTimeout(() => box.classList.remove("is-opening"), 620);
        }
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", onKey);
        btnClose.focus();
    }
    /* How the URL is put back, which depends on why we are closing:
         undefined  - the visitor closed the viewer. Pop our pushed entry if we
                      have one (so Back/close agree), else strip ?photo in place.
         "history"  - a Back press already moved us off the entry. Touching
                      history here would fight the navigation that called us.
         "replace"  - closing to do something else that is itself a new state
                      (filtering to a tag). Rewrite in place and leave the entry
                      alone, so Back still returns to the gallery as it was. */
    function close(mode) {
        if (!box.classList.contains("open")) return;
        document.body.style.overflow = "";
        document.removeEventListener("keydown", onKey);
        if (lastFocus && lastFocus.focus) lastFocus.focus();
        if (mode !== "history") {
            if (pushedEntry && mode !== "replace") history.back();
            else writePhotoParam(null, false);
        }
        pushedEntry = false;
        if (reduceMotion.matches) {
            box.classList.remove("open", "is-opening", "is-closing");
            return;
        }
        // Defocus out, then drop the viewer once the animation has played.
        box.classList.add("is-closing");
        clearTimeout(closeTimer);
        closeTimer = setTimeout(() => {
            box.classList.remove("open", "is-opening", "is-closing");
        }, 300);
    }

    grid.addEventListener("click", (e) => {
        const tile = e.target.closest(".photo-tile");
        if (!tile) return;
        open(Number(tile.dataset.index) || 0);
    });
    // The geography globe opens photos by index too (works even when a tag
    // filter has removed the tile from the grid).
    window.addEventListener("portfolio:openphoto", (e) => {
        const i = e.detail && e.detail.index;
        if (typeof i === "number" && profile.photos[i]) open(i);
    });
    // Wrapped, not passed by reference: close() now takes a mode, and a bare
    // listener would hand it the MouseEvent as one.
    btnClose.addEventListener("click", () => close());
    btnPrev.addEventListener("click", () => step(-1, "prev"));
    btnNext.addEventListener("click", () => step(1, "next"));

    // Clicking a tag inside the viewer filters the gallery to it and closes up.
    tagList.addEventListener("click", (e) => {
        const chip = e.target.closest(".lightbox-tag");
        if (!chip) return;
        // "replace", not a pop: setPhotoFilter writes ?tag= to the current entry
        // immediately afterwards, and a history.back() in flight would land on
        // the previous one and take that filter with it.
        close("replace");
        setPhotoFilter(chip.dataset.tag);
    });

    // Load this frame's real lens into the optics simulation, then close the viewer
    // and take the reader down to the readout that has just recomputed for it.
    btnOptics.addEventListener("click", () => {
        loadOpticsFrame(photos[index]);
        close();
        const readout = document.querySelector(".optics-readout");
        if (readout) {
            readout.scrollIntoView({
                behavior: reduceMotion.matches ? "auto" : "smooth",
                block: "start"
            });
        }
    });
    /* The address bar already names the open frame, but on a phone that bar is
       half-hidden and not really copyable, and it is on a phone that someone is
       most likely to want to send a photograph to somebody. So: the native share
       sheet where there is one, the clipboard where there isn't.

       location.href is exactly right to share - show() and open() have already
       put this frame's slug in it. Both APIs need a secure context and can be
       refused (a dismissed share sheet rejects), so the label reports what
       actually happened rather than assuming. */
    function flashShare(msg) {
        shareLabel.textContent = msg;
        clearTimeout(shareTimer);
        shareTimer = setTimeout(() => {
            shareLabel.textContent = "Copy link to this frame";
        }, 2200);
    }
    btnShare.addEventListener("click", async () => {
        const url = location.href;
        const title = photos[index].title || ("Photograph by " + SITE.name);
        try {
            if (navigator.share) { await navigator.share({ title, url }); return; }
            await navigator.clipboard.writeText(url);
            flashShare("Link copied");
        } catch (err) {
            // AbortError is the visitor dismissing the share sheet - not a
            // failure, and telling them it went wrong would be a lie.
            if (err && err.name === "AbortError") return;
            // Last resort: show the URL in the button and select it, so the
            // visitor can copy it by hand. Deliberately *not* through
            // flashShare - its 2.2s reset would clear the very text we are
            // asking them to press Ctrl/Cmd C on. It stays until they navigate
            // to another frame, which repaints the label anyway.
            const sel = window.getSelection();
            if (!sel) { flashShare("Could not copy - use the address bar"); return; }
            clearTimeout(shareTimer);
            shareLabel.textContent = url;
            btnShare.setAttribute("aria-label", "Link to this frame, selected - press Control or Command C to copy");
            const range = document.createRange();
            range.selectNodeContents(shareLabel);
            sel.removeAllRanges();
            sel.addRange(range);
        }
    });

    box.addEventListener("click", (e) => { if (e.target === box) close(); });

    resToggle.addEventListener("click", () => {
        const willOpen = resMenu.hidden;
        resMenu.hidden = !willOpen;
        resToggle.setAttribute("aria-expanded", String(willOpen));
    });
    // Picking a size lets the browser download it, then tidies the menu away.
    resMenu.addEventListener("click", (e) => {
        if (e.target.closest("a")) closeResMenu();
    });

    // Back and Forward across the viewer's own entry. Whatever the URL names
    // now is what should be on screen: a photo means open (or move to) it, no
    // photo means the viewer should not be up. Both branches are careful not to
    // touch history themselves - the navigation that got us here is the one in
    // charge. initTabs has its own popstate listener for the tab, which now
    // no-ops when the hash has not changed.
    window.addEventListener("popstate", () => {
        const i = photoIndexFromUrl();
        if (i < 0) { close("history"); return; }
        if (box.classList.contains("open")) paint(i);
        else { pushedEntry = false; open(i, true); }
    });

    // A shared ?photo= link opens straight into the viewer. Guarded on the tab
    // because warmRemainingScenes() builds this scene in the background while
    // the visitor is still on another one, and the gallery arriving as a modal
    // over the Home void would be quite a surprise.
    const deep = photoIndexFromUrl();
    if (deep >= 0 && document.body.dataset.activeTab === "lens") open(deep, true);
}

// Shared references for the telemetry and equation sections
// Sources for the 4D-void readouts: the geometry of the tesseract, the
// honeycomb it tiles, and rotation in four dimensions.
const FOURD_SOURCES = [
    { name: "Coxeter, H.S.M. - Regular Polytopes (1973)", url: "https://en.wikipedia.org/wiki/Regular_Polytopes_(book)" },
    { name: "Tesseract (4-cube) - geometry", url: "https://en.wikipedia.org/wiki/Tesseract" },
    { name: "Tesseractic honeycomb {4,3,3,4}", url: "https://en.wikipedia.org/wiki/Tesseractic_honeycomb" },
    { name: "Rotations in 4-dimensional space", url: "https://en.wikipedia.org/wiki/Rotations_in_4-dimensional_space" },
    { name: "Hypercube - measure polytope", url: "https://en.wikipedia.org/wiki/Hypercube" },
    { name: "Relativistic Doppler effect", url: "https://en.wikipedia.org/wiki/Relativistic_Doppler_effect" }
];

/* ═══════════════════════════════════════════════════════════════════
   Equations - the relations behind every number in the telemetry,
   each rendered as formatted math with a plain-language explanation.
   ═══════════════════════════════════════════════════════════════════ */
function renderEquations() {
    const grid = document.querySelector("#equation-grid");
    if (!grid) return;

    const F = (n, d) => `<span class="frac"><span class="frac-n">${n}</span><span class="frac-d">${d}</span></span>`;
    const R = (x) => `<span class="sqrt">&radic;<span class="rad">${x}</span></span>`;

    const equations = [
        {
            name: "Tesseractic Honeycomb",
            formula: `{ 4, 3, 3, 4 }`,
            vars: [
                [`{4,3,3}`, "the cell - a tesseract (its own Schläfli symbol)"],
                [`final 4`, "four tesseracts meet around every square face"],
                [`vertex figure`, "the 16-cell {3,3,4}, where eight cells meet at a corner"]
            ],
            explain: "The void itself: four-dimensional space filled edge-to-edge with identical tesseracts - the only regular way to tile 4D space with hypercubes, exactly as cubes tile 3D space and squares tile a floor. The Schläfli symbol {4,3,3,4} is the recipe: tesseract cells {4,3,3}, four of them closing around each square face. The camera flies forever through this lattice; because it is perfectly periodic, the flight never ends and never reaches a wall.",
            src: 2
        },
        {
            name: "4D Euclidean Metric",
            formula: `d<i>s</i><sup>2</sup> = d<i>x</i><sup>2</sup> + d<i>y</i><sup>2</sup> + d<i>z</i><sup>2</sup> + d<i>w</i><sup>2</sup>`,
            vars: [
                [`d<i>s</i>`, "distance between two nearby points of the void"],
                [`d<i>x</i>, d<i>y</i>, d<i>z</i>`, "steps along the three familiar axes"],
                [`d<i>w</i>`, "a step along the fourth axis"]
            ],
            explain: "Pythagoras, one dimension further out. The void is flat four-dimensional space, so distance is just the square root of the sum of squares over all four axes - no curvature, no gravity, only geometry. It is the honest metric of ℝ⁴, and the reason the honeycomb's cells stay perfect hypercubes however the flight turns them: a rotation preserves this distance exactly, which is what keeps the lattice rigid as it everts.",
            src: 4
        },
        {
            name: "Hypervolume of a Hypercube",
            formula: `<i>V</i><sub>4</sub> = <i>a</i><sup>4</sup>`,
            vars: [
                [`<i>V</i><sub>4</sub>`, "the 4-content (hypervolume) a cell encloses"],
                [`<i>a</i>`, "the edge length of the cell"]
            ],
            explain: "A square encloses a², a cube a³, a tesseract a⁴ - each new dimension multiplies in one more factor of the edge. This 4-content is the true size of a hypercube cell, the four-dimensional analogue of volume. Double the edge and the hypervolume grows sixteenfold; it is why high-dimensional spaces feel so impossibly vast, with almost all of their bulk pushed out toward the corners.",
            src: 4
        },
        {
            name: "Hypercube Space Diagonal",
            formula: `<i>d</i> = <i>a</i>${R("<i>n</i>")} = 2<i>a</i>`,
            vars: [
                [`<i>d</i>`, "the long diagonal, corner to opposite corner"],
                [`<i>a</i>`, "the edge length"],
                [`<i>n</i>`, "the dimension (n = 4 for a tesseract)"]
            ],
            explain: "The straight-line reach across a hypercube, from one corner to the farthest one. In n dimensions it is a√n, so for the tesseract (n = 4) it comes out to exactly 2a - twice the edge, a clean whole number that happens only in four dimensions. It is the longest chord a single cell of the void allows, and the scale by which each hypercube announces its size as it rushes past.",
            src: 4
        },
        {
            name: "4D Rotation (plane turn)",
            formula: `<i>x</i>&prime; = <i>x</i>&thinsp;cos&theta; &minus; <i>w</i>&thinsp;sin&theta;,&emsp; <i>w</i>&prime; = <i>x</i>&thinsp;sin&theta; + <i>w</i>&thinsp;cos&theta;`,
            vars: [
                [`&theta;`, "the angle turned through"],
                [`<i>x</i>, <i>w</i>`, "two of the four coordinates - here the x and w axes"],
                [`<i>y</i>, <i>z</i>`, "the other two axes, held fixed by this rotation"]
            ],
            explain: "In four dimensions a rotation doesn't spin about an axis - it turns within a plane and leaves the perpendicular plane fixed. Turning in a plane that involves the fourth axis w is exactly what makes a tesseract appear to evert - to turn itself inside-out - as its near and far cells swap places. The whole void above is rotating in these x–w and y–w planes, which is why the corridor keeps everting as you fly through it. There are six such planes in 4D, versus just three axes in 3D.",
            src: 3
        },
        {
            name: "Double Perspective Projection",
            formula: `(<i>X,Y,Z</i>) = ${F("(<i>x,y,z</i>)", "<i>d</i><sub>w</sub> &minus; <i>w</i>")},&emsp; (<i>u,v</i>) = ${F("(<i>X,Y</i>)", "<i>d</i><sub>z</sub> &minus; <i>Z</i>")}`,
            vars: [
                [`(<i>x,y,z,w</i>)`, "a vertex of the tesseract in 4D"],
                [`<i>d</i><sub>w</sub>, <i>d</i><sub>z</sub>`, "the 4D and 3D viewing distances"],
                [`(<i>X,Y,Z</i>)`, "its shadow in 3D; (<i>u,v</i>) the final point on screen"]
            ],
            explain: "To fly through the void we cast its shadow twice: first from 4D down to 3D, then from 3D onto the flat screen, each step dividing by the distance to the viewer. Vertices nearer in the fourth dimension (larger w) project larger - which is why each hypercube cell looks like a small cube nested inside a big one. The 'inner' cube is just the far side in 4D, and the two trade places as the lattice turns. It is the same perspective that makes railway tracks meet at the horizon, run one dimension higher.",
            src: 1
        },
        {
            name: "Hypercube Face Count",
            formula: `<i>f</i><sub>k</sub> = <sup><i>n</i></sup>C<sub><i>k</i></sub> &middot; 2<sup><i>n</i>&minus;<i>k</i></sup>`,
            vars: [
                [`<i>f</i><sub>k</sub>`, "number of k-faces (k = 0 vertices, 1 edges, 2 squares, 3 cubes)"],
                [`<i>n</i>`, "dimension of the cube (n = 4 for a tesseract)"],
                [`<sup><i>n</i></sup>C<sub><i>k</i></sub>`, "binomial coefficient - 'n choose k'"]
            ],
            explain: "A single formula counts every part of a hypercube. Choose which k of the n axes are allowed to vary (that is ⁿC_k ways) and pin the remaining n − k axes to +1 or −1 (2^(n−k) ways). For the tesseract, n = 4 gives 16 vertices, 32 edges, 24 square faces and 8 cubic cells - every number on the geometry cards above, and the reason it is also called the 8-cell.",
            src: 0
        },
        {
            name: "Euler–Poincaré Relation",
            formula: `<i>V</i> &minus; <i>E</i> + <i>F</i> &minus; <i>C</i> = 0`,
            vars: [
                [`<i>V</i>, <i>E</i>`, "vertices and edges (16, 32)"],
                [`<i>F</i>, <i>C</i>`, "square faces and cubic cells (24, 8)"]
            ],
            explain: "The four-dimensional cousin of Euler's famous V − E + F = 2 for solids. For any convex 4-polytope the alternating sum of its face counts vanishes exactly: 16 − 32 + 24 − 8 = 0. It is a topological fingerprint - deform the tesseract however you like, stretch or project it, and this relation still holds. The same branch of topology, pushed further, is part of how we describe the global shape of space itself.",
            src: 0
        }
    ];

    equations.forEach((eq) => {
        const card = document.createElement("article");
        card.className = "equation-card";
        const src = FOURD_SOURCES[eq.src];
        const varsHtml = `<ul class="equation-vars">${eq.vars.map(([sym, def]) => `<li>${sym} - ${def}</li>`).join("")}</ul>`;
        card.innerHTML = `
            <span class="equation-name">${eq.name}</span>
            <div class="equation-formula">${eq.formula}</div>
            ${varsHtml}
            <p class="equation-explain">${eq.explain}</p>
            <a class="equation-source" href="${src.url}" target="_blank" rel="noreferrer">${src.name}</a>
        `;
        grid.appendChild(card);
    });
}

/* ═══════════════════════════════════════════════════════════════════
   Telemetry - the geometry of the 4D void the backdrop flies through:
   the exact structure of a tesseract cell and the honeycomb it tiles,
   plus the live navigation state (cells traversed, speed, 4D rotation)
   published on window.__bhState by the engine.
   ═══════════════════════════════════════════════════════════════════ */
function initTelemetry() {
    const grid = document.querySelector("#telemetry-grid");
    const sourcesEl = document.querySelector("#telemetry-sources");
    if (!grid) return;

    // Live navigation state, refreshed each tick from the engine's emitted
    // flight: the 4D rotation phase (deg), cells flown through, and speed.
    let hyperDeg = 0, camState = 0, speedState = 0, dopplerState = 1;

    // The backdrop is a flythrough of the tesseractic honeycomb - 4D space
    // tiled by hypercubes. These readouts are the exact geometry of one cell
    // and the live state of the flight through the lattice. `geom` values are
    // exact integers; `text` values are labels; the rest read live off the
    // engine (get() may ignore its activity argument).
    const metrics = [
        { label: "Spatial dimensions", unit: "D", unitName: "rank of the void", src: 4, geom: true, get: () => 4,
          desc: "The space you are flying through is four-dimensional. Three axes are the usual width, height and depth; the fourth, w, is the direction the lattice keeps rotating into - the reason the corridor turns itself inside-out as it rushes past." },
        { label: "Cell", unit: "", unitName: "the 8-cell", src: 1, text: true, get: () => "Tesseract",
          desc: "Every cell of the honeycomb is a tesseract - the four-dimensional hypercube, bounded by eight ordinary cubes, which is why it is also called the 8-cell. Flying forward, you pass through one after another without end." },
        { label: "Vertices per cell", unit: "", unitName: "corners (2⁴)", src: 0, geom: true, get: () => 16,
          desc: "Every choice of ±1 across four coordinates is a corner: 2⁴ = 16 of them, the bright nodes rushing past. A cube has 8; each dimension you add doubles the count." },
        { label: "Edges per cell", unit: "", unitName: "connecting struts", src: 0, geom: true, get: () => 32,
          desc: "Two corners share an edge when they differ in exactly one coordinate. Four edges leave each of the 16 vertices; halving for double-counting gives 32 - the struts of the corridor around you." },
        { label: "Square faces", unit: "", unitName: "flat 2-faces", src: 0, geom: true, get: () => 24,
          desc: "Fix two coordinates and vary the other two and you get a square face; a tesseract has 24 of them - the same count as the cells of its dual, the 24-cell, a shape unique to four dimensions." },
        { label: "Cubic cells", unit: "", unitName: "3-faces per tesseract", src: 0, geom: true, get: () => 8,
          desc: "A tesseract is bounded by eight cube-shaped cells, two perpendicular to each of the four axes - hence 'the 8-cell.' The cube-within-a-cube you see is two of those cells, near and far in 4D." },
        { label: "Honeycomb", unit: "", unitName: "Schläfli symbol", src: 2, text: true, get: () => "{4,3,3,4}",
          desc: "The recipe for the void: tesseract cells {4,3,3}, with four of them closing around every square face. It is the only regular way to tile four-dimensional space with hypercubes - the 4D echo of a cubic honeycomb." },
        { label: "Cells per facet", unit: "", unitName: "tesseracts sharing a cube", src: 2, geom: true, get: () => 2,
          desc: "Because the honeycomb fills space perfectly, every cubic facet is the shared wall between exactly two neighbouring tesseracts. Cross one and you have flown from one cell into the next." },
        { label: "Rotation planes", unit: "", unitName: "independent 4D planes", src: 3, geom: true, get: () => 6,
          desc: "In four dimensions a rotation turns a whole plane, not a line, and there are six coordinate planes (xy, xz, xw, yz, yw, zw). The three that involve the fourth axis w are the ones everting the corridor as you fly." },
        { label: "Space diagonal", unit: "a", unitName: "edge lengths (√4)", src: 4, geom: true, get: () => 2,
          desc: "The reach across a hypercube, corner to farthest corner, is a√n. In four dimensions that is exactly 2 edge lengths - a clean whole number that happens only here, the longest chord a single cell allows." },
        { label: "Cells traversed", unit: "", unitName: "hypercubes flown through", src: 2, count: true, get: () => camState,
          desc: "How many cells of the honeycomb the camera has flown through since the page loaded - a live odometer of the flight. Scroll down and it climbs faster; the lattice is endless, so it never stops." },
        { label: "Forward velocity", unit: "c/s", unitName: "cells per second", src: 2, get: () => speedState,
          desc: "How fast you are moving through the void, in cells per second. It drifts gently at rest, surges as you scroll or hold, and spikes when you click to fold space and dive." },
        { label: "4D rotation", unit: "°", unitName: "live x–w phase", src: 3, get: () => hyperDeg,
          desc: "The current angle of the lattice's turn in the x–w plane - a genuine four-dimensional rotation, read live off the everting corridor. It quickens as you scroll deeper into the void." },
        { label: "Doppler factor", unit: "×", unitName: "relativistic blueshift", src: 5, get: () => dopplerState,
          desc: "How strongly the light ahead is blueshifted by your motion, D = √((1+β)/(1−β)), reading the flight's velocity as a fraction of light speed (1 cell/s ≡ 0.1c). At cruise it barely rises above 1 - scroll deep or fold space and the corridor ahead visibly blues while the walls sweeping past redden." },
    ];

    const sources = FOURD_SOURCES;

    function fmt(x) {
        if (!isFinite(x)) return "∞";
        const ax = Math.abs(x);
        if (ax !== 0 && (ax >= 1e5 || ax < 1e-3)) {
            const e = Math.floor(Math.log10(ax));
            return (x / Math.pow(10, e)).toFixed(2) + "×10<sup>" + e + "</sup>";
        }
        if (ax >= 100) return x.toFixed(1);
        if (ax >= 1) return x.toFixed(3);
        return x.toFixed(4);
    }

    /* ─── Per-card concept micro-animations ──────────────────────────────
       One per readout, and each draws the thing its own number counts.

       These used to be fourteen copies of the same spinning tesseract -
       `simNames` was literally `new Array(metrics.length).fill("tess")`, a
       placeholder left behind when the scene pivoted from the black hole to
       the 4D void, which also orphaned the dozen gravity-themed sims it
       replaced. Now the vertex card blinks through its 16 corners, the edge
       card runs a pulse along all 32 struts, the face card fills each of the
       24 squares in turn, and the four live cards read the flight itself.
       ─────────────────────────────────────────────────────────────────── */
    const TAU = Math.PI * 2;
    const C = { cyan: "#7fe3ff", violet: "#9a8cff", hot: "#eaf6ff" };

    // Vertices and edges of an n-cube for n = 1..4, padded to four
    // coordinates so a single projection routine serves all of them.
    function nCube(n) {
        const V = [], E = [], count = 1 << n;
        for (let i = 0; i < count; i++) {
            const v = [0, 0, 0, 0];
            for (let b = 0; b < n; b++) v[b] = (i >> b) & 1 ? 1 : -1;
            V.push(v);
        }
        for (let i = 0; i < count; i++) {
            for (let b = 0; b < n; b++) { const j = i ^ (1 << b); if (j > i) E.push([i, j]); }
        }
        return { V, E };
    }
    const CUBES = [null, nCube(1), nCube(2), nCube(3), nCube(4)];
    const TV = CUBES[4].V;                    // the tesseract: 16 vertices, 32 edges

    // Its 24 square faces: choose two axes to vary, pin the other two at ±1.
    // Corners come out in cyclic order, so each face is directly fillable.
    const TF = [];
    for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) {
        const rest = [0, 1, 2, 3].filter((k) => k !== a && k !== b);
        for (let s = 0; s < 4; s++) {
            const corner = (ea, eb) => {
                const v = [0, 0, 0, 0];
                v[a] = ea; v[b] = eb;
                v[rest[0]] = (s & 1) ? 1 : -1;
                v[rest[1]] = (s & 2) ? 1 : -1;
                return v;
            };
            TF.push([corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)]);
        }
    }

    // 4D → 3D → 2D: the same double projection the backdrop engine uses.
    function proj(v, a1, a2, cx, cy, scale) {
        let x = v[0], y = v[1], z = v[2], ww = v[3];
        const c1 = Math.cos(a1), s1 = Math.sin(a1), c2 = Math.cos(a2), s2 = Math.sin(a2);
        const u1 = x * c1 - ww * s1; ww = x * s1 + ww * c1; x = u1;   // XW
        const u2 = y * c2 - z * s2; z = y * s2 + z * c2; y = u2;      // YZ
        const k4 = 1 / (2.7 - ww);
        const k3 = 1 / (3.3 - z * k4);
        return { x: cx + x * k4 * k3 * scale, y: cy + y * k4 * k3 * scale, dep: (ww + 1) / 2 };
    }
    const edgeStroke = (dep, boost) => "hsla(" + (190 + dep * 68).toFixed(0) + ",95%," +
        (64 + dep * 22).toFixed(0) + "%," + Math.min(1, (0.18 + dep * 0.42) * boost).toFixed(3) + ")";

    // Wireframe of an n-cube. `pick` returns a per-edge brightness, which is
    // how the vertex/edge/face/cell cards single out one piece at a time.
    function frame(ctx, n, a1, a2, cx, cy, scale, pick) {
        const cube = CUBES[n];
        const P = cube.V.map((v) => proj(v, a1, a2, cx, cy, scale));
        for (let e = 0; e < cube.E.length; e++) {
            const A = P[cube.E[e][0]], B = P[cube.E[e][1]];
            const boost = pick ? pick(e, cube.E[e]) : 1;
            if (boost <= 0) continue;
            const dep = (A.dep + B.dep) / 2;
            ctx.strokeStyle = edgeStroke(dep, boost);
            ctx.lineWidth = (0.6 + dep * 1.1) * (boost > 1 ? 1.6 : 1);
            ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
        }
        return P;
    }

    const SIMS = {
        // Four dimensions, built one at a time: a segment becomes a square,
        // then a cube, then the tesseract, and it starts over.
        dims(ctx, w, h, t) {
            const step = Math.floor(t / 1.15) % 4 + 1, a = t * 0.6;
            frame(ctx, step, a, a * 0.7 + 0.4, w / 2, h * 0.46, h * 0.34);
            for (let i = 0; i < 4; i++) {
                ctx.fillStyle = i < step ? C.cyan : "rgba(150,200,255,0.2)";
                ctx.beginPath(); ctx.arc(w / 2 + (i - 1.5) * 9, h - 5, 1.8, 0, TAU); ctx.fill();
            }
        },
        // The cell itself, turning in the x–w and y–z planes.
        tess(ctx, w, h, t) {
            frame(ctx, 4, t * 0.7, t * 0.45 + 0.4, w / 2, h / 2, h * 0.46);
        },
        // 16 corners, counted off one by one against a dimmed wireframe.
        verts(ctx, w, h, t) {
            const P = frame(ctx, 4, t * 0.5, t * 0.33 + 0.4, w / 2, h / 2, h * 0.46, () => 0.25);
            const lead = Math.floor((t * 4) % 16);
            for (let i = 0; i < 16; i++) {
                const p = P[i], on = i === lead;
                ctx.fillStyle = on ? C.hot : "rgba(140,200,255," + (0.25 + p.dep * 0.45).toFixed(3) + ")";
                ctx.beginPath(); ctx.arc(p.x, p.y, on ? 2.6 : 1.2 + p.dep * 0.8, 0, TAU); ctx.fill();
            }
        },
        // 32 struts, with a pulse running along one at a time.
        edges(ctx, w, h, t) {
            const lead = Math.floor((t * 6) % 32);
            frame(ctx, 4, t * 0.5, t * 0.33 + 0.4, w / 2, h / 2, h * 0.46,
                (e) => (e === lead ? 2.4 : 0.5));
        },
        // 24 square 2-faces, filled in turn.
        faces(ctx, w, h, t) {
            const a1 = t * 0.45, a2 = t * 0.3 + 0.4, cx = w / 2, cy = h / 2, sc = h * 0.46;
            frame(ctx, 4, a1, a2, cx, cy, sc, () => 0.4);
            const q = TF[Math.floor((t * 3) % 24)].map((v) => proj(v, a1, a2, cx, cy, sc));
            ctx.beginPath(); ctx.moveTo(q[0].x, q[0].y);
            for (let i = 1; i < 4; i++) ctx.lineTo(q[i].x, q[i].y);
            ctx.closePath();
            ctx.fillStyle = "rgba(127,227,255,0.28)"; ctx.fill();
            ctx.strokeStyle = C.hot; ctx.lineWidth = 1.2; ctx.stroke();
        },
        // 8 bounding cubes: each one (an axis pinned to ±1) lights up in turn.
        cells(ctx, w, h, t) {
            const k = Math.floor((t * 1.6) % 8), axis = k >> 1, sign = (k & 1) ? 1 : -1;
            frame(ctx, 4, t * 0.45, t * 0.3 + 0.4, w / 2, h / 2, h * 0.46, (e, pair) =>
                (TV[pair[0]][axis] === sign && TV[pair[1]][axis] === sign) ? 2.2 : 0.35);
        },
        // The honeycomb: cells tiling away from you without end.
        honey(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2;
            for (let i = 6; i >= 0; i--) {
                const p = (t * 0.35 + i / 7) % 1, s = h * 0.12 / (0.14 + p * 0.86);
                ctx.strokeStyle = "rgba(150,205,255," + ((1 - p) * 0.55).toFixed(3) + ")";
                ctx.lineWidth = 1; ctx.strokeRect(cx - s, cy - s, s * 2, s * 2);
            }
        },
        // Two cells sharing one cubic wall - cross it and you are in the next.
        facet(ctx, w, h, t) {
            const cy = h / 2, s = h * 0.24;
            ctx.strokeStyle = "rgba(150,200,255,0.4)"; ctx.lineWidth = 1;
            ctx.strokeRect(w / 2 - s * 2, cy - s, s * 2, s * 2);
            ctx.strokeRect(w / 2, cy - s, s * 2, s * 2);
            ctx.strokeStyle = "rgba(127,227,255," + (0.4 + 0.5 * (0.5 + 0.5 * Math.sin(t * 3))).toFixed(3) + ")";
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(w / 2, cy - s); ctx.lineTo(w / 2, cy + s); ctx.stroke();
        },
        // Six independent rotation planes. The three that carry w - the ones
        // everting the corridor - are the cyan ones.
        planes(ctx, w, h, t) {
            const r = Math.min(h * 0.19, w * 0.1);
            for (let i = 0; i < 6; i++) {
                const cx = w * (0.17 + (i % 3) * 0.33), cy = h * (i < 3 ? 0.3 : 0.72);
                ctx.save(); ctx.translate(cx, cy); ctx.rotate(i * 0.52);
                ctx.strokeStyle = "rgba(150,200,255,0.3)"; ctx.lineWidth = 1;
                ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.4, 0, 0, TAU); ctx.stroke();
                const a = t * (0.9 + i * 0.22);
                ctx.fillStyle = i >= 3 ? C.cyan : C.violet;
                ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r * 0.4, 1.7, 0, TAU); ctx.fill();
                ctx.restore();
            }
        },
        // The longest chord a cell allows, drawn corner to opposite corner.
        diagonal(ctx, w, h, t) {
            const P = frame(ctx, 4, t * 0.4, t * 0.28 + 0.4, w / 2, h / 2, h * 0.46, () => 0.35);
            const A = P[0], B = P[15];                    // (−1,−1,−1,−1) → (1,1,1,1)
            const p = (t * 0.7) % 1, ease = p < 0.75 ? p / 0.75 : 1;
            ctx.strokeStyle = C.hot; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(A.x, A.y);
            ctx.lineTo(A.x + (B.x - A.x) * ease, A.y + (B.y - A.y) * ease); ctx.stroke();
            ctx.fillStyle = C.hot;
            ctx.beginPath(); ctx.arc(A.x, A.y, 2, 0, TAU); ctx.fill();
            if (ease >= 1) { ctx.beginPath(); ctx.arc(B.x, B.y, 2, 0, TAU); ctx.fill(); }
        },
        // The odometer: cell walls rushing past, quicker the faster you fly.
        odometer(ctx, w, h, t) {
            const cx = w / 2, cy = h / 2, sp = 0.3 + Math.min(2.5, speedState) * 0.5;
            for (let i = 5; i >= 0; i--) {
                const p = (t * sp + i / 6) % 1, s = h * 0.1 / (0.12 + p * 0.88);
                ctx.strokeStyle = "rgba(150,205,255," + ((1 - p) * 0.6).toFixed(3) + ")";
                ctx.lineWidth = 1; ctx.strokeRect(cx - s, cy - s, s * 2, s * 2);
            }
        },
        // Streaks whose length and pace both track the live speed.
        velocity(ctx, w, h, t) {
            const v = Math.min(3, Math.max(0.05, speedState));
            for (let i = 0; i < 7; i++) {
                const y = (i + 0.5) / 7 * h, len = w * (0.1 + v * 0.22);
                const x = ((t * (0.35 + v * 0.5) + i * 0.17) % 1.35) * (w + len) - len;
                const g = ctx.createLinearGradient(x, y, x + len, y);
                g.addColorStop(0, "rgba(127,227,255,0)");
                g.addColorStop(1, "rgba(127,227,255,0.75)");
                ctx.strokeStyle = g; ctx.lineWidth = 1.1;
                ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
            }
        },
        // The x–w rotation, read live: the arc is the angle on the readout.
        rotation(ctx, w, h) {
            const cx = w / 2, cy = h / 2, r = h * 0.34, a = hyperDeg * Math.PI / 180;
            ctx.strokeStyle = "rgba(150,200,255,0.28)"; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke();
            ctx.strokeStyle = "rgba(127,227,255,0.75)"; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + a); ctx.stroke();
            ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
            ctx.strokeStyle = C.violet; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.ellipse(0, 0, r * 0.72, r * 0.24, 0, 0, TAU); ctx.stroke();
            ctx.fillStyle = C.hot;
            ctx.beginPath(); ctx.arc(r * 0.72, 0, 2, 0, TAU); ctx.fill();
            ctx.restore();
        },
        // The spectrum, with the marker sitting where the flight has pushed
        // it: right of the dashed rest line is the corridor ahead blueshifting.
        doppler(ctx, w, h) {
            const shift = (Math.min(2, Math.max(0.5, dopplerState)) - 1) * 2.2;
            const g = ctx.createLinearGradient(0, 0, w, 0);
            g.addColorStop(0, "hsl(0,90%,60%)");
            g.addColorStop(0.5, "hsl(190,90%,66%)");
            g.addColorStop(1, "hsl(240,100%,74%)");
            ctx.fillStyle = g; ctx.globalAlpha = 0.5;
            ctx.fillRect(0, h * 0.4, w, h * 0.2);
            ctx.globalAlpha = 1;
            ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 1;
            ctx.setLineDash([2, 2]);
            ctx.beginPath(); ctx.moveTo(w / 2, h * 0.26); ctx.lineTo(w / 2, h * 0.74); ctx.stroke();
            ctx.setLineDash([]);
            const x = w * (0.5 + Math.max(-0.44, Math.min(0.44, shift * 0.44)));
            ctx.strokeStyle = C.hot; ctx.lineWidth = 1.8;
            ctx.beginPath(); ctx.moveTo(x, h * 0.3); ctx.lineTo(x, h * 0.7); ctx.stroke();
        }
    };

    // One sim per metric, in the order the metrics are declared above.
    const simNames = [
        "dims",      // Spatial dimensions
        "tess",      // Cell - the tesseract
        "verts",     // Vertices per cell
        "edges",     // Edges per cell
        "faces",     // Square faces
        "cells",     // Cubic cells
        "honey",     // Honeycomb
        "facet",     // Cells per facet
        "planes",    // Rotation planes
        "diagonal",  // Space diagonal
        "odometer",  // Cells traversed
        "velocity",  // Forward velocity
        "rotation",  // 4D rotation
        "doppler"    // Doppler factor
    ];
    const sims = [];

    const valueEls = [];
    metrics.forEach((m, i) => {
        const card = document.createElement("div");
        card.className = "telemetry-card";
        const value = document.createElement("span");
        value.className = m.text ? "t-value t-text" : "t-value";
        value.textContent = "-";
        card.innerHTML = `<span class="t-label">${m.label}</span>`;
        card.appendChild(value);
        const unitRow = document.createElement("div");
        unitRow.className = "t-unit-row";
        const unit = document.createElement("span");
        unit.className = "t-unit";
        unit.innerHTML = m.unit ? m.unit : "&nbsp;";
        const unitName = document.createElement("span");
        unitName.className = "t-unit-name";
        unitName.textContent = m.unitName || "";
        if (!m.text) unitRow.appendChild(unit);
        if (m.unitName) unitRow.appendChild(unitName);
        card.appendChild(unitRow);
        const simCanvas = document.createElement("canvas");
        simCanvas.className = "t-sim";
        simCanvas.setAttribute("aria-hidden", "true");
        card.appendChild(simCanvas);
        sims.push({ canvas: simCanvas, draw: SIMS[simNames[i]] || SIMS.tess, ctx: null });
        if (m.desc) {
            const desc = document.createElement("p");
            desc.className = "t-desc";
            desc.textContent = m.desc;
            card.appendChild(desc);
        }
        grid.appendChild(card);
        valueEls.push(value);
    });

    sourcesEl.innerHTML = "Sources - " + sources.map((s, i) => `<sup>${i + 1}</sup> <a href="${s.url}" target="_blank" rel="noreferrer">${s.name}</a>`).join(" · ");
    // annotate each value with its source number
    metrics.forEach((m, i) => valueEls[i].parentElement.querySelector(".t-label").insertAdjacentHTML("beforeend", `<sup>${m.src + 1}</sup>`));

    const t0 = performance.now();
    let lastUpdate = 0;
    function update(now) {
        requestAnimationFrame(update);
        if (now - lastUpdate < 90) return;            // throttle to ~11 Hz
        lastUpdate = now;
        if (document.body.dataset.activeTab !== "home") return;

        const st = window.__bhState || {};
        const energy = typeof st.energy === "number" ? st.energy : 1;
        const shock = typeof st.shock === "number" ? st.shock : 0;
        const motion = typeof st.motion === "number" ? st.motion : 0;
        const hyper = typeof st.hyper === "number" ? st.hyper : 0;
        hyperDeg = ((hyper * 180 / Math.PI) % 360 + 360) % 360;
        camState = typeof st.cam === "number" ? st.cam : camState;
        speedState = typeof st.speed === "number" ? st.speed : speedState;
        dopplerState = typeof st.doppler === "number" ? st.doppler : dopplerState;
        const breathe = 0.04 * Math.sin((now - t0) * 0.0012);
        const activity = energy + breathe + shock * 0.6 + motion * 0.3;

        for (let i = 0; i < metrics.length; i++) {
            const m = metrics[i];
            const raw = m.get(activity);
            if (m.text) { valueEls[i].textContent = raw; continue; }             // a label
            if (m.geom) { valueEls[i].textContent = String(Math.round(raw)); continue; }  // exact count
            if (m.count) { valueEls[i].textContent = String(Math.floor(raw)); continue; } // live odometer
            let v = raw * (1 + (Math.random() - 0.5) * 0.003);   // faint instrument jitter
            valueEls[i].innerHTML = fmt(v);
        }
    }
    requestAnimationFrame(update);

    // ─── Concept micro-animation loop (separate, ~30fps, only while visible) ───
    let simsVisible = true;
    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((es) => { simsVisible = es[0].isIntersecting; }, { rootMargin: "150px" });
        io.observe(grid);
    }
    observeSimCards(sims);
    const dprMax = PERF.dpr;
    let simLast = 0;
    function drawSims(now) {
        requestAnimationFrame(drawSims);
        if (now - simLast < PERF.simFrame) return;               // ~30 fps
        simLast = now;
        if (document.body.dataset.activeTab !== "home" || document.hidden || !simsVisible) return;
        const t = (now - t0) / 1000;
        const st = window.__bhState || {};
        const act = typeof st.energy === "number" ? st.energy : 1;
        for (const s of sims) {
            if (!s.vis) continue;
            const c = s.canvas, cw = c.clientWidth, ch = c.clientHeight;
            if (!cw || !ch) continue;
            const bw = Math.round(cw * dprMax), bh = Math.round(ch * dprMax);
            if (c.width !== bw || c.height !== bh) { c.width = bw; c.height = bh; s.ctx = c.getContext("2d"); }
            const ctx = s.ctx; if (!ctx) continue;
            ctx.setTransform(dprMax, 0, 0, dprMax, 0, 0);
            ctx.clearRect(0, 0, cw, ch);
            s.draw(ctx, cw, ch, t, act);
        }
    }
    requestAnimationFrame(drawSims);
}

/* ═══════════════════════════════════════════════════════════════════
   Spacetime-lattice controller. The render engine lives in
   spacetime-engine.js (createSpacetimeLattice) - a warped-spacetime
   fabric on a plain 2D canvas. It runs on the main thread and this wires
   DOM events (pointer/click/hold/tabchange/visibility/resize/orientation)
   into engine calls; the old Canvas-2D particle sim is kept only as an
   ultimate last-resort fallback.
   ═══════════════════════════════════════════════════════════════════ */
function initSpacetime() {
    const canvasEl = document.querySelector("#spacetime-canvas");
    if (!canvasEl) return;

    // Capabilities are measured here (the worker can't read the viewport)
    // and passed into the engine.
    function buildEnv() {
        return {
            reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            viewport: {
                innerWidth: window.innerWidth,
                innerHeight: window.innerHeight,
                dpr: window.devicePixelRatio || 1
            },
            caps: {
                isMobile: (("ontouchstart" in window || navigator.maxTouchPoints > 0) && window.innerWidth <= 768),
                deviceMemory: navigator.deviceMemory || 4,
                cores: navigator.hardwareConcurrency || 4
            }
        };
    }

    // One event-wiring routine drives both paths: `handle` is either a set
    // of postMessage shims (worker) or the engine's own API (main thread).
    function attachControls(handle) {
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

        window.addEventListener("pointermove", (event) => {
            handle.pointerMove(event.clientX / Math.max(window.innerWidth, 1),
                               event.clientY / Math.max(window.innerHeight, 1));
        });
        window.addEventListener("pointerleave", () => handle.pointerLeave());
        window.addEventListener("click", () => handle.shock());

        // Scroll drives the physics: descending Home accelerates the dive and
        // quickens the 4D rotation. Mirrors initScrollProgress's fraction.
        let depthTick = false;
        const pushDepth = () => {
            depthTick = false;
            if (document.body.dataset.activeTab !== "home") { handle.setScrollDepth(0); return; }
            handle.setScrollDepth(pageScrollFraction());
        };
        window.addEventListener("scroll", () => {
            if (!depthTick) { depthTick = true; requestAnimationFrame(pushDepth); }
        }, { passive: true });
        window.addEventListener("portfolio:tabchange", () => requestAnimationFrame(pushDepth));
        requestAnimationFrame(pushDepth);

        // Hold to feed - the gating that needs the DOM stays on the main
        // thread; the engine only hears "feeding on/off".
        window.addEventListener("pointerdown", (event) => {
            if (document.body.dataset.activeTab !== "home") return;
            if (event.target.closest("a, button, .telemetry-card, .equation-card, input")) return;
            handle.setFeeding(true);
            window.dispatchEvent(new CustomEvent("portfolio:interacted", { detail: { scene: "home" } }));
        }, { passive: true });
        const endFeed = () => handle.setFeeding(false);
        window.addEventListener("pointerup", endFeed, { passive: true });
        window.addEventListener("pointercancel", endFeed, { passive: true });
        window.addEventListener("blur", endFeed);

        window.addEventListener("portfolio:tabchange", (event) => {
            handle.setTab(event.detail && event.detail.tab);
        });
        // The engine is built on Home's first activation, which means this
        // listener is registered while that very tabchange is mid-dispatch and
        // never hears it. Sync the tab once, up front, so the engine's energy
        // and on-Home gating are right from the first frame.
        handle.setTab(document.body.dataset.activeTab || TAB_NAMES[0]);
        document.addEventListener("visibilitychange", () => handle.setVisible(!document.hidden));

        // Debounced resize - each rebuild reallocates five framebuffers, so
        // one call 150ms after the drag settles is enough.
        let resizeTimer = 0;
        window.addEventListener("resize", () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                handle.setViewport(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1);
            }, 150);
        });

        const onMotion = () => handle.setReducedMotion(reducedMotion.matches);
        if (typeof reducedMotion.addEventListener === "function") reducedMotion.addEventListener("change", onMotion);
        else if (typeof reducedMotion.addListener === "function") reducedMotion.addListener(onMotion);

        if (handle.isMobile && window.DeviceOrientationEvent) {
            window.addEventListener("deviceorientation", (e) => handle.deviceOrientation(e.gamma, e.beta));
        }
    }

    // Run the spacetime lattice on the main thread (Canvas 2D). It paints
    // its own opaque cool background, so it needs no worker and no WebGL;
    // the old particle sim is kept only as an ultimate last resort.
    function runMainThread(cnv) {
        if (typeof createSpacetimeLattice !== "function") return false;
        const env = buildEnv();
        env.emitState = (state) => { window.__bhState = state; };
        env.setCanvasCssSize = (w, h) => { cnv.style.width = w + "px"; cnv.style.height = h + "px"; };
        // The bloom post-pass lives here rather than in the engine: all four
        // scenes share it, and the engine already takes everything else it
        // cannot measure for itself through env.
        env.makeBloom = (c, x) => createBloomPass(c, x);
        const engine = createSpacetimeLattice(cnv, env);
        if (!engine) return false;
        attachControls(engine);
        return true;
    }

    if (runMainThread(canvasEl)) return;
    runCanvas2D(canvasEl);
}

/* Canvas-2D particle fallback - used only when WebGL is unavailable. */
function runCanvas2D(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const performanceProfile = getPerformanceProfile();
    const stars = [];
    const ribbons = [];
    const plunges = [];
    const sparks = [];
    const shocks = [];
    const pointer = { x: 0.62, y: 0.42, tx: 0.62, ty: 0.42, active: false };
    const tabEnergy = {
        home: 1,
        profile: 0.72,
        resume: 0.64,
        accomplishments: 0.78,
        lens: 0.86,
        contact: 0.7
    };

    let width = 0;
    let height = 0;
    let ratio = 1;
    let centerX = 0;
    let centerY = 0;
    let time = 0;
    let energy = 1;
    let targetEnergy = 1;
    let feeding = false;
    let resonance = 0;
    let animationFrame = 0;
    let lastFrameTime = 0;
    let isVisible = true;
    let dtScale = 1;

    function getPerformanceProfile() {
        const memory = navigator.deviceMemory || 4;
        const cores = navigator.hardwareConcurrency || 4;
        const lowPower = reducedMotion.matches || memory <= 2 || cores <= 4;
        const midPower = !lowPower && (memory <= 4 || cores <= 6);

        if (reducedMotion.matches) {
            return { particleScale: 0.22, ratioCap: 1, sparks: false };
        }

        if (lowPower) {
            return { particleScale: 0.42, ratioCap: 1, sparks: false };
        }

        if (midPower) {
            return { particleScale: 0.68, ratioCap: 1.35, sparks: true };
        }

        return { particleScale: 1, ratioCap: 1.65, sparks: true };
    }

    class Star {
        constructor() {
            this.reset(true);
        }

        reset(initial = false) {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.depth = 0.25 + Math.random() * 1.1;
            this.size = 0.35 + Math.random() * 1.25;
            this.alpha = 0.22 + Math.random() * 0.65;
            this.twinkle = Math.random() * Math.PI * 2;

            if (!initial) {
                this.x = Math.random() < 0.5 ? -20 : width + 20;
            }
        }

        update() {
            const pullX = (pointer.x - 0.5) * this.depth * 0.32 * dtScale;
            const pullY = (pointer.y - 0.5) * this.depth * 0.24 * dtScale;
            this.x += pullX;
            this.y += pullY;
            this.twinkle += 0.025 * dtScale;

            if (this.x < -40 || this.x > width + 40 || this.y < -40 || this.y > height + 40) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha * (0.62 + Math.sin(this.twinkle) * 0.18);
            ctx.fillStyle = "#dff8ff";
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    class RibbonParticle {
        constructor() {
            this.reset(true);
        }

        reset(initial = false) {
            this.angle = Math.random() * Math.PI * 2;
            this.radius = (initial ? 0.55 : 0.9) * (getCoreRadius() * 1.6 + Math.random() * Math.max(width, height) * 0.62);
            this.speed = 0.004 + Math.random() * 0.01 + 2.8 / Math.sqrt(Math.max(this.radius, 80)) * 0.012;
            this.length = 14 + Math.random() * 50;
            this.width = 0.45 + Math.random() * 1.7;
            this.hue = 24 + Math.random() * 22;   // ember → amber gold
            this.alpha = 0.18 + Math.random() * 0.34;
            this.layer = Math.random();
        }

        update() {
            const gravity = Math.pow(0.9973 - energy * 0.00055, dtScale);
            this.angle += this.speed * energy * dtScale;
            this.radius *= gravity;

            if (this.radius < 58) {
                this.reset();
            }
        }

        getPoint(offset = 0) {
            const angle = this.angle - offset;
            const bend = Math.sin(angle * 2 + time * 0.7) * 18 * this.layer;
            const x = centerX + Math.cos(angle) * (this.radius + bend);
            const y = centerY + Math.sin(angle) * (this.radius * 0.31 + bend * 0.25);
            return { x, y };
        }

        draw() {
            const start = this.getPoint(this.length / Math.max(this.radius, 1));
            const end = this.getPoint(0);
            const approaching = Math.max(0, Math.cos(this.angle - 0.35));
            const lensed = 0.45 + approaching * 0.9;
            const streak = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
            streak.addColorStop(0, `hsla(${this.hue + 12}, 82%, 38%, 0)`);
            streak.addColorStop(0.58, `hsla(${this.hue}, 92%, ${44 + approaching * 20}%, ${0.34 * lensed})`);
            streak.addColorStop(1, `hsla(${this.hue - 16}, 100%, ${68 + approaching * 18}%, ${0.72 * lensed})`);

            ctx.save();
            ctx.globalAlpha = this.alpha * lensed;
            ctx.lineCap = "round";
            ctx.lineWidth = this.width;
            ctx.strokeStyle = streak;
            ctx.beginPath();
            ctx.moveTo(start.x, start.y);
            ctx.lineTo(end.x, end.y);
            ctx.stroke();
            ctx.restore();
        }
    }

    class PlungeParticle {
        constructor() {
            this.reset(true);
        }

        reset(initial = false) {
            const coreRadius = getCoreRadius();
            this.angle = Math.random() * Math.PI * 2;
            this.radius = coreRadius * (initial ? 1.35 + Math.random() * 2.8 : 3.2 + Math.random() * 1.1);
            this.speed = 0.018 + Math.random() * 0.02;
            this.width = 0.65 + Math.random() * 1.2;
            this.alpha = 0.18 + Math.random() * 0.3;
            this.phase = Math.random() * Math.PI * 2;
        }

        update() {
            const coreRadius = getCoreRadius();
            const gravityBoost = Math.max(1, coreRadius / Math.max(this.radius, 1));
            this.angle += this.speed * energy * (1 + gravityBoost * 0.55) * dtScale;
            this.radius *= Math.pow(0.989 - energy * 0.0008, dtScale);

            if (this.radius < coreRadius * 1.06) {
                this.reset();
            }
        }

        getPoint(radiusOffset = 0, angleOffset = 0) {
            const angle = this.angle + angleOffset;
            const radius = this.radius + radiusOffset;
            const shear = Math.sin(angle * 2.4 + this.phase + time) * 5;
            return {
                x: centerX + Math.cos(angle) * (radius + shear),
                y: centerY + Math.sin(angle) * (radius * 0.33 + shear * 0.22)
            };
        }

        draw() {
            const coreRadius = getCoreRadius();
            const fadeFromHorizon = Math.min(1, Math.max(0, (this.radius - coreRadius * 1.03) / (coreRadius * 1.2)));
            const approaching = Math.max(0, Math.cos(this.angle - 0.25));
            const head = this.getPoint(0, 0);
            const tail = this.getPoint(this.radius * 0.18, -0.24);
            const stream = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);

            stream.addColorStop(0, "rgba(70, 30, 6, 0)");
            stream.addColorStop(0.62, `rgba(222, 122, 38, ${0.18 + approaching * 0.18})`);
            stream.addColorStop(1, `rgba(255, 242, 218, ${0.32 + approaching * 0.28})`);

            ctx.save();
            ctx.globalAlpha = this.alpha * fadeFromHorizon;
            ctx.lineWidth = this.width;
            ctx.lineCap = "round";
            ctx.strokeStyle = stream;
            ctx.beginPath();
            ctx.moveTo(tail.x, tail.y);
            ctx.quadraticCurveTo(
                centerX + Math.cos(this.angle - 0.13) * this.radius * 0.9,
                centerY + Math.sin(this.angle - 0.13) * this.radius * 0.3,
                head.x,
                head.y
            );
            ctx.stroke();
            ctx.restore();
        }
    }

    class Spark {
        constructor(x, y, impulse = 1) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 7 * impulse;
            this.x = x;
            this.y = y;
            this.vx = Math.cos(angle) * speed;
            this.vy = Math.sin(angle) * speed * 0.55;
            this.life = 1;
            this.decay = 0.018 + Math.random() * 0.024;
            this.size = 0.8 + Math.random() * 2.2;
        }

        update() {
            const dx = centerX - this.x;
            const dy = centerY - this.y;
            const dist = Math.max(Math.hypot(dx, dy), 60);
            this.vx += (dx / dist) * 0.12 * dtScale;
            this.vy += (dy / dist) * 0.12 * dtScale;
            this.x += this.vx * dtScale;
            this.y += this.vy * dtScale;
            this.life -= this.decay * dtScale;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = Math.max(this.life, 0);
            ctx.fillStyle = "#fff4e2";
            ctx.shadowColor = "#ffa95c";
            ctx.shadowBlur = 12;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    function resize() {
        ratio = Math.min(window.devicePixelRatio || 1, performanceProfile.ratioCap);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * ratio);
        canvas.height = Math.floor(height * ratio);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        centerX = width * 0.77;
        centerY = height * 0.4;
        buildField();
        draw(16.667);
    }

    function buildField() {
        stars.length = 0;
        ribbons.length = 0;
        plunges.length = 0;

        const area = width * height;
        const scale = performanceProfile.particleScale;
        const starCount = Math.floor(Math.min(120, area / 12000) * scale);
        const ribbonCount = Math.floor(Math.min(100, area / 14000) * scale);
        const plungeCount = Math.floor(Math.min(40, area / 25000) * scale);

        for (let i = 0; i < starCount; i += 1) stars.push(new Star());
        for (let i = 0; i < ribbonCount; i += 1) ribbons.push(new RibbonParticle());
        for (let i = 0; i < plungeCount; i += 1) plunges.push(new PlungeParticle());
    }

    function getCoreRadius() {
        const base = width < 720 ? 0.195 : 0.315;
        return Math.max(width < 720 ? 86 : 172, Math.min(width, height) * base);
    }

    function setPointer(clientX, clientY, isActive = true) {
        pointer.tx = clientX / Math.max(width, 1);
        pointer.ty = clientY / Math.max(height, 1);
        pointer.active = isActive;
    }

    function burst(clientX, clientY) {
        if (!performanceProfile.sparks) return;

        const x = clientX || centerX;
        const y = clientY || centerY;
        const coreRadius = getCoreRadius();
        resonance = Math.min(1, resonance + 0.55);
        shocks.push({
            x: centerX,
            y: centerY,
            radius: Math.max(width, height) * 0.74,
            targetRadius: coreRadius * 1.18,
            alpha: 0.75,
            width: Math.max(2, coreRadius * 0.035)
        });

        const sparkCount = Math.floor(24 * performanceProfile.particleScale);
        for (let i = 0; i < sparkCount; i += 1) {
            sparks.push(new Spark(x, y, 1.2));
        }
    }

    function drawBackground() {
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, "#010208");
        gradient.addColorStop(0.42, "#04091d");
        gradient.addColorStop(0.72, "#08051b");
        gradient.addColorStop(1, "#010104");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        const halo = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, Math.max(width, height) * 0.75);
        halo.addColorStop(0, `rgba(255, 172, 92, ${0.15 * energy})`);
        halo.addColorStop(0.28, `rgba(196, 96, 26, ${0.11 * energy})`);
        halo.addColorStop(0.62, "rgba(50, 22, 8, 0.24)");
        halo.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);
    }

    function drawAbyssVeil() {
        const coreRadius = getCoreRadius();
        const resonanceGlow = resonance * 0.22;
        const veil = ctx.createRadialGradient(centerX, centerY, coreRadius * 0.8, centerX, centerY, coreRadius * 6.8);
        veil.addColorStop(0, "rgba(0, 0, 0, 0)");
        veil.addColorStop(0.34, `rgba(84, 40, 12, ${0.08 + resonanceGlow})`);
        veil.addColorStop(0.72, `rgba(22, 10, 4, ${0.24 + resonanceGlow * 0.5})`);
        veil.addColorStop(1, "rgba(1, 2, 8, 0)");

        ctx.save();
        ctx.fillStyle = veil;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "lighter";

        for (let i = 0; i < 5; i += 1) {
            const drift = Math.sin(time * 0.22 + i * 1.7) * coreRadius * 0.28;
            const x = centerX + coreRadius * (-1.8 + i * 0.78) + drift;
            const alpha = (0.035 + i * 0.006) * energy;
            const beam = ctx.createLinearGradient(x, height * 0.05, x + coreRadius * 0.5, height * 0.95);
            beam.addColorStop(0, "rgba(255, 176, 96, 0)");
            beam.addColorStop(0.46, `rgba(255, 176, 96, ${alpha})`);
            beam.addColorStop(1, "rgba(255, 176, 96, 0)");

            ctx.strokeStyle = beam;
            ctx.lineWidth = Math.max(1, coreRadius * 0.045);
            ctx.beginPath();
            ctx.moveTo(x, height * 0.04);
            ctx.bezierCurveTo(x + coreRadius * 0.28, height * 0.32, x - coreRadius * 0.1, height * 0.62, x + coreRadius * 0.42, height * 0.96);
            ctx.stroke();
        }

        ctx.restore();
    }

    function drawReferenceFlowWall() {
        const coreRadius = getCoreRadius();
        const streamCount = performanceProfile.particleScale < 0.6 ? 20 : 42;

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";

        for (let i = 0; i < streamCount; i += 1) {
            const t = i / Math.max(streamCount - 1, 1);
            const startX = width * (-0.16 + t * 0.6);
            const startY = height * (-0.12 + t * 0.08);
            const endX = centerX - coreRadius * (1.34 - t * 0.42);
            const endY = centerY + coreRadius * (0.98 + t * 0.26);
            const bend = Math.sin(-time * 0.24 + i * 0.7) * coreRadius * 0.1;
            const alpha = (0.026 + t * 0.08) * energy;
            const flow = ctx.createLinearGradient(startX, startY, endX, endY);

            flow.addColorStop(0, "rgba(46, 16, 4, 0)");
            flow.addColorStop(0.28, `rgba(158, 66, 16, ${alpha * 0.58})`);
            flow.addColorStop(0.68, `rgba(255, 168, 74, ${alpha * 1.2})`);
            flow.addColorStop(0.9, `rgba(255, 243, 222, ${alpha * 2.4})`);
            flow.addColorStop(1, `rgba(255, 251, 242, ${alpha * 1.3})`);

            ctx.strokeStyle = flow;
            ctx.lineWidth = Math.max(1.2, coreRadius * (0.014 + t * 0.024));
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.bezierCurveTo(
                width * (0.22 + t * 0.23),
                height * (0.0 + t * 0.25),
                centerX - coreRadius * (2.9 - t * 0.62) + bend,
                centerY - coreRadius * (1.75 - t * 0.5),
                endX,
                endY
            );
            ctx.stroke();
        }

        ctx.restore();
    }

    function drawEinsteinLensing() {
        const coreRadius = getCoreRadius();
        const arcCount = performanceProfile.particleScale < 0.6 ? 5 : 9;

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        ctx.translate(centerX, centerY);
        ctx.scale(1, 0.78);

        for (let i = 0; i < arcCount; i += 1) {
            const seed = i / Math.max(arcCount - 1, 1);
            const radius = coreRadius * (1.42 + seed * 0.42);
            const spin = time * (0.08 + seed * 0.05) + i * 0.72;
            const arcLength = Math.PI * (0.28 + seed * 0.22);
            const alpha = (0.1 + seed * 0.09) * energy;
            const gradient = ctx.createLinearGradient(-radius, -radius * 0.35, radius, radius * 0.35);

            gradient.addColorStop(0, "rgba(160, 66, 14, 0)");
            gradient.addColorStop(0.36, `rgba(255, 152, 58, ${alpha * 0.72})`);
            gradient.addColorStop(0.54, `rgba(255, 249, 238, ${alpha * 1.35})`);
            gradient.addColorStop(0.8, `rgba(206, 112, 42, ${alpha * 0.54})`);
            gradient.addColorStop(1, "rgba(160, 66, 14, 0)");

            ctx.strokeStyle = gradient;
            ctx.lineWidth = Math.max(1.4, coreRadius * (0.01 + seed * 0.01));
            ctx.beginPath();
            ctx.arc(0, 0, radius, spin, spin + arcLength);
            ctx.stroke();
        }

        ctx.strokeStyle = `rgba(255, 236, 208, ${0.12 * energy})`;
        ctx.lineWidth = Math.max(1.2, coreRadius * 0.008);
        ctx.beginPath();
        ctx.arc(0, 0, coreRadius * 1.52, Math.PI * 0.04, Math.PI * 1.92);
        ctx.stroke();
        ctx.restore();
    }

    function drawConvergingFilaments() {
        const coreRadius = getCoreRadius();
        const volumeCount = performanceProfile.particleScale < 0.6 ? 8 : 18;
        const filamentCount = performanceProfile.particleScale < 0.6 ? 16 : 38;

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        ctx.filter = `blur(${Math.max(6, coreRadius * 0.045)}px)`;

        for (let i = 0; i < volumeCount; i += 1) {
            const rawSeed = Math.sin(i * 18.233) * 23891.731;
            const seed = rawSeed - Math.floor(rawSeed);
            const phase = -time * (0.18 + seed * 0.14) + i * Math.PI * 2 / volumeCount;
            const startRadius = coreRadius * (3.6 + seed * 5.2);
            const endRadius = coreRadius * (1.12 + seed * 0.08);
            const startAngle = phase + Math.sin(time * 0.24 + i * 0.8) * 0.34;
            const endAngle = startAngle + Math.PI * (0.82 + seed * 0.72);
            const startX = centerX + Math.cos(startAngle) * startRadius * 2.08;
            const startY = centerY + Math.sin(startAngle) * startRadius * 0.54;
            const endX = centerX + Math.cos(endAngle) * endRadius;
            const endY = centerY + Math.sin(endAngle) * endRadius * 0.5;
            const volume = ctx.createLinearGradient(startX, startY, endX, endY);
            const alpha = (0.08 + seed * 0.14) * energy;

            volume.addColorStop(0, "rgba(56, 20, 5, 0)");
            volume.addColorStop(0.44, `rgba(214, 106, 26, ${alpha * 0.48})`);
            volume.addColorStop(0.76, `rgba(255, 198, 116, ${alpha * 1.1})`);
            volume.addColorStop(1, `rgba(255, 250, 240, ${alpha * 1.8})`);

            ctx.strokeStyle = volume;
            ctx.lineWidth = Math.max(8, coreRadius * (0.05 + seed * 0.04));
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.bezierCurveTo(
                centerX + Math.cos(startAngle + 0.78) * startRadius * 1.34,
                centerY + Math.sin(startAngle + 0.78) * startRadius * 0.42,
                centerX + Math.cos(endAngle - 0.46) * coreRadius * 1.62,
                centerY + Math.sin(endAngle - 0.46) * coreRadius * 0.58,
                endX,
                endY
            );
            ctx.stroke();
        }

        ctx.filter = "none";

        for (let i = 0; i < filamentCount; i += 1) {
            const rawSeed = Math.sin(i * 12.9898) * 43758.5453;
            const seed = rawSeed - Math.floor(rawSeed);
            const phase = -time * (0.24 + seed * 0.16) + i * Math.PI * 2 / filamentCount;
            const startRadius = coreRadius * (2.4 + seed * 5.4);
            const endRadius = coreRadius * (1.08 + seed * 0.12);
            const startAngle = phase + Math.sin(time * 0.18 + i) * 0.18;
            const endAngle = startAngle + Math.PI * (0.8 + seed * 0.72);
            const startX = centerX + Math.cos(startAngle) * startRadius * 1.95;
            const startY = centerY + Math.sin(startAngle) * startRadius * 0.52;
            const endX = centerX + Math.cos(endAngle) * endRadius;
            const endY = centerY + Math.sin(endAngle) * endRadius * 0.58;
            const controlA = {
                x: centerX + Math.cos(startAngle + 0.72) * startRadius * 1.32,
                y: centerY + Math.sin(startAngle + 0.72) * startRadius * 0.44
            };
            const controlB = {
                x: centerX + Math.cos(endAngle - 0.52) * coreRadius * 1.72,
                y: centerY + Math.sin(endAngle - 0.52) * coreRadius * 0.72
            };
            const alpha = (0.12 + seed * 0.22) * energy;
            const strand = ctx.createLinearGradient(startX, startY, endX, endY);

            strand.addColorStop(0, "rgba(62, 24, 7, 0)");
            strand.addColorStop(0.36, `rgba(226, 116, 30, ${alpha * 0.65})`);
            strand.addColorStop(0.76, `rgba(255, 202, 122, ${alpha * 1.25})`);
            strand.addColorStop(1, `rgba(255, 251, 242, ${alpha * 2.2})`);

            ctx.strokeStyle = strand;
            ctx.lineWidth = Math.max(1.1, coreRadius * (0.01 + seed * 0.018));
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.bezierCurveTo(controlA.x, controlA.y, controlB.x, controlB.y, endX, endY);
            ctx.stroke();
        }

        const sink = ctx.createRadialGradient(centerX, centerY, coreRadius * 0.86, centerX, centerY, coreRadius * 1.55);
        sink.addColorStop(0, "rgba(0, 0, 0, 0)");
        sink.addColorStop(0.48, `rgba(255, 158, 66, ${0.18 * energy})`);
        sink.addColorStop(0.76, `rgba(255, 244, 224, ${0.3 * energy})`);
        sink.addColorStop(1, "rgba(224, 124, 48, 0)");
        ctx.fillStyle = sink;
        ctx.beginPath();
        ctx.arc(centerX, centerY, coreRadius * 1.72, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    }

    function drawAccretionSheet() {
        const coreRadius = getCoreRadius();

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(-0.025 + (pointer.x - 0.5) * 0.028);
        ctx.scale(1, 0.135 + (pointer.y - 0.5) * 0.01);

        const diskGradient = ctx.createLinearGradient(-coreRadius * 5.8, 0, coreRadius * 5.3, 0);
        diskGradient.addColorStop(0, "rgba(52, 18, 5, 0)");
        diskGradient.addColorStop(0.16, "rgba(118, 42, 10, 0.38)");
        diskGradient.addColorStop(0.44, "rgba(232, 112, 24, 0.82)");
        diskGradient.addColorStop(0.62, "rgba(255, 204, 126, 0.98)");
        diskGradient.addColorStop(0.72, "rgba(255, 251, 240, 1)");
        diskGradient.addColorStop(0.87, "rgba(198, 92, 30, 0.62)");
        diskGradient.addColorStop(1, "rgba(56, 20, 6, 0)");

        for (let i = 0; i < 24; i += 1) {
            const radius = coreRadius * (0.86 + i * 0.24);
            const alpha = Math.max(0.018, (0.42 - i * 0.012) * energy);
            const lineWidth = Math.max(2.2, coreRadius * (0.1 - i * 0.0028));
            const wobble = Math.sin(time * 0.7 + i * 0.8) * 0.018;

            ctx.globalAlpha = alpha * 0.28;
            ctx.strokeStyle = "rgba(34, 14, 4, 0.9)";
            ctx.lineWidth = lineWidth * 1.3;
            ctx.beginPath();
            ctx.ellipse(0, 0, radius * 3.55, radius * (1 + wobble), 0, Math.PI * 1.02, Math.PI * 1.98);
            ctx.stroke();

            ctx.globalAlpha = alpha;
            ctx.strokeStyle = diskGradient;
            ctx.lineWidth = lineWidth;
            ctx.beginPath();
            ctx.ellipse(0, 0, radius * 3.95, radius * (1 + wobble), 0, Math.PI * 0.01, Math.PI * 0.99);
            ctx.stroke();

            if (i % 3 === 0) {
                ctx.globalAlpha = alpha * 0.46;
                ctx.strokeStyle = "rgba(255, 246, 228, 0.82)";
                ctx.lineWidth = Math.max(1, lineWidth * 0.15);
                ctx.beginPath();
                ctx.ellipse(0, 0, radius * 3.95, radius, 0, Math.PI * 0.42, Math.PI * 0.78);
                ctx.stroke();
            }
        }

        const mainBeam = ctx.createLinearGradient(-coreRadius * 5.8, 0, coreRadius * 5.6, 0);
        mainBeam.addColorStop(0, "rgba(48, 18, 5, 0)");
        mainBeam.addColorStop(0.36, "rgba(186, 78, 18, 0.38)");
        mainBeam.addColorStop(0.58, "rgba(255, 206, 128, 0.74)");
        mainBeam.addColorStop(0.7, "rgba(255, 252, 243, 0.96)");
        mainBeam.addColorStop(1, "rgba(62, 24, 7, 0)");
        ctx.globalAlpha = 0.82 * energy;
        ctx.strokeStyle = mainBeam;
        ctx.lineWidth = coreRadius * 0.18;
        ctx.beginPath();
        ctx.ellipse(0, 0, coreRadius * 8.3, coreRadius * 1.16, 0, Math.PI * 0.03, Math.PI * 0.97);
        ctx.stroke();
        ctx.restore();

        drawLensedDiskEchoes();

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ribbons.forEach((particle) => {
            particle.update();
            particle.draw();
        });
        ctx.restore();
    }

    function drawLensedDiskEchoes() {
        const coreRadius = getCoreRadius();
        const echoWidth = Math.max(9, coreRadius * 0.1);

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";

        const topGradient = ctx.createLinearGradient(centerX - coreRadius * 4.4, centerY - coreRadius * 3.25, centerX + coreRadius * 1.35, centerY - coreRadius * 0.15);
        topGradient.addColorStop(0, "rgba(58, 22, 6, 0)");
        topGradient.addColorStop(0.26, "rgba(206, 100, 26, 0.34)");
        topGradient.addColorStop(0.62, "rgba(255, 208, 130, 0.72)");
        topGradient.addColorStop(0.76, "rgba(255, 251, 240, 0.95)");
        topGradient.addColorStop(1, "rgba(150, 68, 22, 0)");

        ctx.globalAlpha = 0.96 * energy;
        ctx.strokeStyle = topGradient;
        ctx.lineWidth = echoWidth;
        ctx.beginPath();
        ctx.ellipse(centerX - coreRadius * 0.3, centerY - coreRadius * 0.03, coreRadius * 3.25, coreRadius * 1.75, -0.08, Math.PI * 1.02, Math.PI * 1.94);
        ctx.stroke();

        ctx.globalAlpha = 0.5 * energy;
        ctx.strokeStyle = "rgba(208, 106, 34, 0.8)";
        ctx.lineWidth = echoWidth * 0.7;
        ctx.beginPath();
        ctx.ellipse(centerX - coreRadius * 0.08, centerY + coreRadius * 0.07, coreRadius * 3.85, coreRadius * 1.48, -0.04, Math.PI * 0.03, Math.PI * 0.88);
        ctx.stroke();
        ctx.restore();
    }

    function drawPlungingRegion() {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        plunges.forEach((particle) => {
            particle.update();
            particle.draw();
        });
        ctx.restore();
    }

    function drawPhotonRing() {
        const coreRadius = getCoreRadius();
        const outerRadius = coreRadius * 1.12;
        const verticalRadius = Math.max(height * 0.74, coreRadius * 6.8);

        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";

        const lensGradient = ctx.createLinearGradient(centerX - outerRadius, centerY - verticalRadius, centerX + outerRadius, centerY + verticalRadius);
        lensGradient.addColorStop(0, "rgba(66, 26, 8, 0)");
        lensGradient.addColorStop(0.42, "rgba(255, 164, 74, 0.66)");
        lensGradient.addColorStop(0.5, "rgba(255, 250, 238, 0.96)");
        lensGradient.addColorStop(0.58, "rgba(255, 178, 90, 0.68)");
        lensGradient.addColorStop(1, "rgba(72, 28, 8, 0)");

        ctx.strokeStyle = lensGradient;
        ctx.lineWidth = Math.max(5, coreRadius * 0.12);
        ctx.beginPath();
        ctx.ellipse(centerX + coreRadius * 0.1, centerY, outerRadius * 0.5, verticalRadius, 0.018, -Math.PI * 0.37, Math.PI * 0.5);
        ctx.stroke();

        const bladeGradient = ctx.createLinearGradient(centerX - coreRadius * 0.2, centerY - verticalRadius * 0.8, centerX + coreRadius * 0.34, centerY + verticalRadius * 0.74);
        bladeGradient.addColorStop(0, "rgba(255, 170, 80, 0)");
        bladeGradient.addColorStop(0.42, "rgba(255, 210, 128, 0.55)");
        bladeGradient.addColorStop(0.5, "rgba(255, 251, 240, 0.96)");
        bladeGradient.addColorStop(0.58, "rgba(255, 182, 96, 0.5)");
        bladeGradient.addColorStop(1, "rgba(216, 116, 44, 0)");

        ctx.strokeStyle = bladeGradient;
        ctx.lineWidth = Math.max(6, coreRadius * 0.055);
        ctx.beginPath();
        ctx.moveTo(centerX + coreRadius * 0.05, -height * 0.08);
        ctx.bezierCurveTo(
            centerX + coreRadius * 0.4,
            height * 0.24,
            centerX + coreRadius * 0.08,
            height * 0.62,
            centerX - coreRadius * 0.18,
            height * 1.08
        );
        ctx.stroke();

        ctx.strokeStyle = "rgba(255, 174, 92, 0.34)";
        ctx.lineWidth = Math.max(2.5, coreRadius * 0.036);
        ctx.beginPath();
        ctx.arc(centerX, centerY, outerRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "rgba(255, 248, 234, 0.96)";
        ctx.lineWidth = Math.max(3.5, coreRadius * 0.078);
        ctx.beginPath();
        ctx.arc(centerX, centerY, outerRadius * 1.03, -Math.PI * 0.14, Math.PI * 0.38);
        ctx.stroke();
        ctx.restore();

        const glow = ctx.createRadialGradient(centerX, centerY, coreRadius * 0.35, centerX, centerY, coreRadius * 5.6);
        glow.addColorStop(0, "rgba(0, 0, 0, 1)");
        glow.addColorStop(0.18, "rgba(0, 0, 0, 1)");
        glow.addColorStop(0.25, `rgba(255, 228, 186, ${0.2 * energy})`);
        glow.addColorStop(0.44, `rgba(206, 102, 32, ${0.14 * energy})`);
        glow.addColorStop(0.72, `rgba(50, 22, 8, ${0.09 * energy})`);
        glow.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(centerX, centerY, coreRadius * 5.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#000";
        ctx.beginPath();
        ctx.arc(centerX, centerY, coreRadius * 1.16, 0, Math.PI * 2);
        ctx.fill();

        const shadowEdge = ctx.createRadialGradient(centerX, centerY, coreRadius * 0.9, centerX, centerY, coreRadius * 1.42);
        shadowEdge.addColorStop(0, "rgba(0, 0, 0, 0)");
        shadowEdge.addColorStop(0.52, "rgba(0, 0, 0, 0.62)");
        shadowEdge.addColorStop(0.78, "rgba(198, 96, 28, 0.26)");
        shadowEdge.addColorStop(1, "rgba(255, 226, 178, 0.42)");
        ctx.fillStyle = shadowEdge;
        ctx.beginPath();
        ctx.arc(centerX, centerY, coreRadius * 1.58, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawSparks() {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        for (let i = sparks.length - 1; i >= 0; i -= 1) {
            sparks[i].update();
            sparks[i].draw();
            if (sparks[i].life <= 0) sparks.splice(i, 1);
        }

        shocks.forEach((shock) => {
            const compression = Math.max(0, Math.min(1, 1 - (shock.radius - shock.targetRadius) / Math.max(width, height)));
            const outerGradient = ctx.createRadialGradient(centerX, centerY, Math.max(shock.radius - shock.width * 3, 0), centerX, centerY, shock.radius + shock.width * 4);
            outerGradient.addColorStop(0, "rgba(198, 96, 26, 0)");
            outerGradient.addColorStop(0.48, `rgba(255, 158, 68, ${shock.alpha * 0.32})`);
            outerGradient.addColorStop(0.55, `rgba(255, 244, 222, ${shock.alpha * (0.62 + compression * 0.42)})`);
            outerGradient.addColorStop(0.68, `rgba(208, 108, 40, ${shock.alpha * 0.22})`);
            outerGradient.addColorStop(1, "rgba(198, 96, 26, 0)");

            ctx.globalAlpha = shock.alpha;
            ctx.strokeStyle = outerGradient;
            ctx.lineWidth = shock.width * (1 + compression * 1.8);
            ctx.beginPath();
            ctx.arc(centerX, centerY, shock.radius, 0, Math.PI * 2);
            ctx.stroke();

            const shockLerp = 1 - Math.pow(1 - 0.13, dtScale);
            shock.radius += (shock.targetRadius - shock.radius) * shockLerp;
            shock.width *= Math.pow(0.96, dtScale);
            shock.alpha *= Math.pow(shock.radius < shock.targetRadius * 1.45 ? 0.86 : 0.94, dtScale);
        });

        for (let i = shocks.length - 1; i >= 0; i -= 1) {
            if (shocks[i].alpha < 0.03 || shocks[i].radius <= shocks[i].targetRadius * 1.04) shocks.splice(i, 1);
        }

        ctx.restore();
    }

    function drawForegroundLines() {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";

        const coreRadius = getCoreRadius();
        const arcCount = performanceProfile.particleScale < 0.6 ? 3 : 5;

        for (let i = 0; i < arcCount; i += 1) {
            const phase = time * 0.24 + i * 0.85;
            const alpha = (0.06 + i * 0.012) * energy;
            const y = centerY + coreRadius * (1.35 + i * 0.42);
            const sweep = ctx.createLinearGradient(width * 0.02, y, width * 0.98, y - coreRadius * 0.25);
            sweep.addColorStop(0, "rgba(58, 26, 8, 0)");
            sweep.addColorStop(0.46, `rgba(216, 116, 44, ${alpha})`);
            sweep.addColorStop(0.72, `rgba(255, 226, 186, ${alpha * 0.86})`);
            sweep.addColorStop(1, "rgba(58, 26, 8, 0)");

            ctx.strokeStyle = sweep;
            ctx.lineWidth = Math.max(0.8, coreRadius * 0.012);
            ctx.beginPath();
            ctx.moveTo(width * -0.05, y + Math.sin(phase) * coreRadius * 0.08);
            ctx.bezierCurveTo(
                width * 0.28,
                y - coreRadius * (0.24 + i * 0.04),
                width * 0.66,
                y + coreRadius * (0.18 + Math.sin(phase * 0.7) * 0.08),
                width * 1.06,
                y - coreRadius * 0.16
            );
            ctx.stroke();
        }

        ctx.restore();
    }

    function draw(dt) {
        dtScale = dt / 16.667;

        const pLerp = 1 - Math.pow(1 - 0.055, dtScale);
        pointer.x += (pointer.tx - pointer.x) * pLerp;
        pointer.y += (pointer.ty - pointer.y) * pLerp;
        centerX = width * (0.77 + (pointer.x - 0.5) * 0.026);
        centerY = height * (0.4 + (pointer.y - 0.5) * 0.026);
        const eLerp = 1 - Math.pow(1 - 0.035, dtScale);
        energy += ((feeding ? 1.6 : targetEnergy) - energy) * (feeding ? eLerp * 2.4 : eLerp);
        resonance *= Math.pow(0.92, dtScale);
        time += (reducedMotion.matches ? 0.004 : 0.016) * dtScale;

        // Publish live state for the telemetry readout, mirroring the WebGL
        // renderer, so the readout tracks this simulation on fallback devices.
        window.__bhState = {
            energy: energy,
            time: time,
            shock: Math.min(1, resonance),
            motion: Math.min(1, Math.hypot(pointer.tx - pointer.x, pointer.ty - pointer.y) * 8)
        };

        drawBackground();
        drawAbyssVeil();

        stars.forEach((star) => {
            star.update();
            star.draw();
        });

        drawEinsteinLensing();
        drawReferenceFlowWall();
        drawAccretionSheet();
        drawPlungingRegion();
        drawConvergingFilaments();
        drawPhotonRing();
        drawSparks();
        drawForegroundLines();
    }

    function animate(timestamp = 0) {
        if (!isVisible) return;

        const dt = Math.min(timestamp - lastFrameTime, 100);
        lastFrameTime = timestamp;

        if (dt > 0) {
            draw(dt);
        }

        if (!reducedMotion.matches) {
            animationFrame = window.requestAnimationFrame(animate);
        }
    }

    window.addEventListener("pointermove", (event) => {
        setPointer(event.clientX, event.clientY);

        if (performanceProfile.sparks && pointer.active && Math.random() > 0.91) {
            sparks.push(new Spark(event.clientX, event.clientY, 0.35));
        }
    });

    window.addEventListener("pointerleave", () => {
        pointer.tx = 0.62;
        pointer.ty = 0.42;
        pointer.active = false;
    });

    window.addEventListener("click", (event) => {
        burst(event.clientX, event.clientY);
    });

    // Hold to feed (Canvas fallback) - mirrors the WebGL renderer's plumbing
    window.addEventListener("pointerdown", (event) => {
        if (document.body.dataset.activeTab !== "home") return;
        if (event.target.closest("a, button, .telemetry-card, .equation-card, input")) return;
        feeding = true;
        window.dispatchEvent(new CustomEvent("portfolio:interacted", { detail: { scene: "home" } }));
    }, { passive: true });
    const endFeed = () => {
        if (!feeding) return;
        feeding = false;
        burst(centerX, centerY);
    };
    window.addEventListener("pointerup", endFeed, { passive: true });
    window.addEventListener("pointercancel", endFeed, { passive: true });
    window.addEventListener("blur", endFeed);

    window.addEventListener("portfolio:tabchange", (event) => {
        targetEnergy = tabEnergy[event.detail.tab] || 0.72;
        burst(centerX, centerY);
    });

    document.addEventListener("visibilitychange", () => {
        isVisible = !document.hidden;
        window.cancelAnimationFrame(animationFrame);

        if (isVisible) {
            lastFrameTime = performance.now();
            animate(lastFrameTime);
        }
    });

    const handleMotionPreference = () => {
        window.cancelAnimationFrame(animationFrame);
        animate(performance.now());
    };

    window.addEventListener("resize", resize);
    if (typeof reducedMotion.addEventListener === "function") {
        reducedMotion.addEventListener("change", handleMotionPreference);
    } else if (typeof reducedMotion.addListener === "function") {
        reducedMotion.addListener(handleMotionPreference);
    }

    resize();
    lastFrameTime = performance.now();
    animate(lastFrameTime);
}
