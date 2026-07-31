// ═══════════════════════════════════════════════════════════════════
//  4D void engine - the Home-tab backdrop.
//
//  The camera flies forward, forever, through a TESSERACTIC HONEYCOMB:
//  four-dimensional space tiled by hypercubes (the regular {4,3,3,4}
//  honeycomb). A slab of that lattice is rotated in 4D - so the cells
//  turn themselves inside-out as they rush past - then double-projected
//  4D→3D→2D and drawn as a glowing corridor receding to a vanishing
//  point. Scroll accelerates the flight; the pointer steers the look;
//  a click folds space with a burst of speed. Content floats above it.
//
//  Runs on the main thread with Canvas 2D - no worker, no WebGL. It keeps
//  the SAME control API and canvas the earlier backdrops used
//  (pointerMove, shock, setFeeding, setTab, setScrollDepth, ...) so
//  script.js wires it unchanged, and it still publishes window.__bhState
//  (now carrying `hyper`, `cam`, `speed`, `fps`) so the telemetry -
//  rewritten around 4D geometry and navigation - reads live values.
//
//  Rendering is budgeted three ways:
//    · every soft radial glow (glints, motes, tunnel core) is baked once
//      into a sprite per hue bucket and stamped with drawImage - no
//      per-frame gradient allocation;
//    · the nebula backdrop (gradient wash + three colour glows) is baked
//      to an offscreen canvas on resize and redrawn with a slow drift;
//    · lattice edges are batched into quantised style buckets, so a
//      frame issues tens of strokes instead of one per edge.
//  On top of that a quality governor watches the real frame time and
//  steps the backing-store resolution down (and back up) so the flight
//  stays smooth on hardware the device probe can't predict.
//
//  (The factory is still named createSpacetimeLattice, and the file
//  spacetime-engine.js, so the existing <script> tag and initSpacetime()
//  wiring need no change. The scene it draws is the 4D void.)
//
//  env = {
//    reducedMotion: bool,
//    viewport: { innerWidth, innerHeight, dpr },
//    caps: { isMobile, deviceMemory, cores },
//    setCanvasCssSize(cssW, cssH),   // element style (no-op if absent)
//    emitState(stateObj)             // -> window.__bhState
//  }
//  Returns the control-API object.
// ═══════════════════════════════════════════════════════════════════
function createSpacetimeLattice(canvas, env) {
    env = env || {};
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return null;

    const emitState = env.emitState || function () {};
    const setCanvasCssSize = env.setCanvasCssSize || function () {};
    let reducedMotion = !!env.reducedMotion;

    // Full-frame bloom, supplied by the host (see env.makeBloom). Optional -
    // without it the corridor draws exactly as it did before.
    const bloom = typeof env.makeBloom === "function" ? env.makeBloom(canvas, ctx) : null;

    const caps = env.caps || {};
    const isMobile = !!caps.isMobile;
    const deviceMemory = caps.deviceMemory || 4;
    const cores = caps.cores || 4;
    const lowPower = reducedMotion || deviceMemory <= 2 || cores <= 4 || isMobile;

    const vp = env.viewport || {};
    let vpW = vp.innerWidth || 1;
    let vpH = vp.innerHeight || 1;
    let dpr = Math.min(vp.dpr || 1, isMobile ? 2 : 2.2);

    // ─── Palette (cool iridescent) ──────────────────────────────────
    const HUE_A = 258;   // violet
    const HUE_B = 190;   // cyan
    const HUE_GREEN = 158;

    // ─── Projection / flight tunables ───────────────────────────────
    const D4 = 2.4;        // 4D eye distance (w-perspective → cell nesting)
    const CAMDIST = 2.2;   // 3D eye distance ahead of the nearest cell plane
    const SPREAD = 1.0;    // lateral world scale

    // ─── State ──────────────────────────────────────────────────────
    let width = 0, height = 0;               // CSS px
    let startTime = now();
    let lastFrame = startTime;
    let raf = 0;
    let running = false;
    let isVisible = true;
    let onHome = true;

    const pointer = {
        x: 0.5, y: 0.5,
        cx: 0.5, cy: 0.5,
        active: false,
        vx: 0, vy: 0,
        lastMoveT: -1e9
    };

    let feeding = false;
    let feedAmt = 0;
    let energy = 1, targetEnergy = 1;
    let shock = 0;
    let motion = 0;
    // Scroll depth 0..1: how far the visitor has descended Home. Drives the
    // flight speed and the 4D spin, so the void rushes and everts faster as
    // you read down toward the navigation readouts.
    let scrollDepth = 0, targetScrollDepth = 0;
    let tilt = { x: 0, y: 0, tx: 0, ty: 0 };

    let camZ = 0;            // distance travelled through the honeycomb (cells)
    let speed = 0;           // current forward speed (cells/s)
    let hyperAngle = reducedMotion ? 0.62 : 0;   // 4D rotation phase
    let lastCell = 0;        // integer cell index, for the wall-crossing pulse
    let cellPulse = 0;       // flares to 1 as the camera pierces a cell wall

    let stars = [];          // far, fixed backdrop beacons
    let motes = [];          // volumetric dust drifting through the void
    let streaks = [];        // warp speed lines, alive only when flying hard
    let rings = [];          // expanding fold-space pulses, spawned by clicks
    let ribbons = [];        // aurora sheets drifting far behind the lattice
    let packets = [];        // light coursing along the corridor's edges
    let comet = null;        // the rare visitor
    let nextComet = 0;
    let raysAngle = 0;       // slow turn of the vanishing-point god-rays

    // ─── Quality governor ───────────────────────────────────────────
    // The device probe picks a starting point, but only the frame clock
    // knows the truth. An EMA of real frame time steps the backing store
    // down when the flight drags and back up when there is headroom.
    const Q_SCALE = [1, 0.85, 0.7, 0.55];
    let qLevel = 0;
    let emaDt = 1 / 60;
    let lastQChange = startTime;
    // Mobile GPUs pay per pixel; an even 30 fps reads smoother there than
    // an uneven 40-something. Desktops run uncapped and let the governor
    // handle the rest.
    const minFrameMs = isMobile ? (1000 / 30 - 2) : 0;

    // ─── Baked sprites: one radial gradient per (kind, hue bucket) ──
    // Stamping a pre-rendered glow with drawImage costs a fraction of
    // building a CanvasGradient per particle per frame.
    const SPRITES = new Map();
    function glowSprite(kind, hue) {
        const bucket = Math.round(hue / 8) * 8;
        const key = kind + bucket;
        let spr = SPRITES.get(key);
        if (spr) return spr;
        const S = 64, h = S / 2;
        spr = document.createElement("canvas");
        spr.width = S; spr.height = S;
        const g = spr.getContext("2d");
        const grad = g.createRadialGradient(h, h, 0, h, h, h);
        if (kind === "glint") {          // hot core - lattice vertices
            grad.addColorStop(0, "hsla(" + bucket + ",100%,94%,1)");
            grad.addColorStop(0.45, "hsla(" + bucket + ",100%,86%,0.38)");
            grad.addColorStop(1, "hsla(" + bucket + ",100%,80%,0)");
        } else {                         // soft - out-of-focus motes
            grad.addColorStop(0, "hsla(" + bucket + ",90%,80%,1)");
            grad.addColorStop(0.55, "hsla(" + bucket + ",90%,76%,0.32)");
            grad.addColorStop(1, "hsla(" + bucket + ",90%,70%,0)");
        }
        g.fillStyle = grad;
        g.fillRect(0, 0, S, S);
        SPRITES.set(key, spr);
        return spr;
    }
    function stamp(spr, x, y, r, a) {
        if (a <= 0.004) return;
        ctx.globalAlpha = a > 1 ? 1 : a;
        ctx.drawImage(spr, x - r, y - r, r * 2, r * 2);
        ctx.globalAlpha = 1;
    }

    // The light at the end of the tunnel, baked once: the stop colours
    // never change, only its position and overall alpha do.
    let coreSprite = null;
    function bakeCoreSprite() {
        const S = 256, h = S / 2;
        coreSprite = document.createElement("canvas");
        coreSprite.width = S; coreSprite.height = S;
        const g = coreSprite.getContext("2d");
        const grad = g.createRadialGradient(h, h, 0, h, h, h);
        grad.addColorStop(0, "hsla(196,100%,80%,1)");
        grad.addColorStop(0.5, "hsla(230,90%,60%,0.4)");
        grad.addColorStop(1, "hsla(250,90%,55%,0)");
        g.fillStyle = grad;
        g.fillRect(0, 0, S, S);
    }

    // God-rays: a fan of uneven light shafts baked once, then drawn at the
    // vanishing point with a slow turn - the void's light made volumetric.
    let raysSprite = null;
    function bakeRaysSprite() {
        const S = 512, h = S / 2;
        raysSprite = document.createElement("canvas");
        raysSprite.width = S; raysSprite.height = S;
        const g = raysSprite.getContext("2d");
        g.translate(h, h);
        const N = 26;
        for (let i = 0; i < N; i++) {
            const L = h * (0.5 + Math.random() * 0.5);
            const wHalf = 2 + Math.random() * 8;
            const grad = g.createLinearGradient(0, 0, 0, -L);
            const hue = Math.random() < 0.7 ? 200 : 254;
            grad.addColorStop(0, "hsla(" + hue + ",95%,82%,0.5)");
            grad.addColorStop(0.35, "hsla(" + hue + ",95%,76%,0.16)");
            grad.addColorStop(1, "hsla(" + hue + ",95%,70%,0)");
            g.save();
            g.rotate((i / N) * Math.PI * 2 + (Math.random() - 0.5) * 0.2);
            g.fillStyle = grad;
            g.beginPath();
            g.moveTo(0, 0);
            g.lineTo(-wHalf, -L);
            g.lineTo(wHalf, -L);
            g.closePath();
            g.fill();
            g.restore();
        }
    }

    // ─── Tesseractic honeycomb geometry ─────────────────────────────
    // A slab of the 4D hypercubic lattice: a small lateral grid (x,y),
    // extruded deep along the travel axis (z), doubled across the fourth
    // dimension (w = ±1). Edges join vertices that differ by one step in
    // exactly one of the four axes - so each cell is a genuine tesseract.
    // Built once; positions are re-projected every frame as the camera
    // flies (z) and the lattice rotates (w).
    let HC = { verts: [], edges: [], NZ: 1 };
    let PX = new Float32Array(0), PY = new Float32Array(0),
        PZ = new Float32Array(0), PA = new Float32Array(0), PH = new Float32Array(0);

    function buildHoneycomb() {
        const LX = lowPower ? [-1, 1] : [-1.5, -0.5, 0.5, 1.5];
        const LY = lowPower ? [-1, 1] : [-1.5, -0.5, 0.5, 1.5];
        const NZ = lowPower ? 6 : 8;         // depth planes 0..NZ
        const WS = [-1, 1];
        const nX = LX.length, nY = LY.length, nZ = NZ + 1, nW = WS.length;
        const index = (ix, iy, iz, iw) => ((ix * nY + iy) * nZ + iz) * nW + iw;

        const verts = [];
        for (let ix = 0; ix < nX; ix++)
            for (let iy = 0; iy < nY; iy++)
                for (let iz = 0; iz < nZ; iz++)
                    for (let iw = 0; iw < nW; iw++)
                        verts.push({ x: LX[ix], y: LY[iy], zi: iz, w: WS[iw] });

        const edges = [];
        for (let ix = 0; ix < nX; ix++)
            for (let iy = 0; iy < nY; iy++)
                for (let iz = 0; iz < nZ; iz++)
                    for (let iw = 0; iw < nW; iw++) {
                        const a = index(ix, iy, iz, iw);
                        if (ix + 1 < nX) edges.push([a, index(ix + 1, iy, iz, iw)]);
                        if (iy + 1 < nY) edges.push([a, index(ix, iy + 1, iz, iw)]);
                        if (iz + 1 < nZ) edges.push([a, index(ix, iy, iz + 1, iw)]);
                        if (iw + 1 < nW) edges.push([a, index(ix, iy, iz, iw + 1)]);
                    }

        HC = { verts, edges, NZ };
        const n = verts.length;
        PX = new Float32Array(n); PY = new Float32Array(n);
        PZ = new Float32Array(n); PA = new Float32Array(n); PH = new Float32Array(n);
    }

    function now() {
        return (typeof performance !== "undefined" && performance.now)
            ? performance.now() : Date.now();
    }

    // ─── Sizing ─────────────────────────────────────────────────────
    // applyPixelRatio touches only the backing store, so the governor can
    // re-scale mid-flight without regenerating stars or motes (no visible
    // pop). resize() is the full rebuild for genuine viewport changes.
    function applyPixelRatio() {
        const eff = dpr * Q_SCALE[qLevel];
        canvas.width = Math.max(1, Math.round(width * eff));
        canvas.height = Math.max(1, Math.round(height * eff));
        ctx.setTransform(eff, 0, 0, eff, 0, 0);
    }

    function resize() {
        width = vpW;
        height = vpH;
        applyPixelRatio();
        setCanvasCssSize(width, height);
        buildStars();
        buildMotes();
        buildStreaks();
        buildRibbons();
        buildPackets();
        bakeBackground();
        bakeVignette();
    }

    function buildStars() {
        const count = lowPower ? 60 : Math.round((width * height) / 13000);
        stars = [];
        for (let i = 0; i < count; i++) {
            const t = Math.random();
            let hue = 210 + Math.random() * 60;
            if (Math.random() < 0.14) hue = HUE_GREEN + Math.random() * 20;
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: 0.4 + Math.random() * (t * t) * 1.5,
                a: 0.22 + Math.random() * 0.5,
                col: "hsl(" + hue.toFixed(0) + ",90%,86%)",
                tw: Math.random() * Math.PI * 2,
                tws: 0.4 + Math.random() * 1.1
            });
        }
    }

    // Motes: soft out-of-focus dust drifting through the void, a depth cue.
    function buildMotes() {
        const count = lowPower ? 0 : Math.round((width * height) / 42000);
        motes = [];
        for (let i = 0; i < count; i++) {
            const z = 0.2 + Math.random() * 1.3;
            let hue = 200 + Math.random() * 66;
            if (Math.random() < 0.18) hue = HUE_GREEN + Math.random() * 22;
            motes.push({
                x: Math.random() * width,
                y: Math.random() * height,
                z,
                r: (0.6 + Math.random() * 2.4) * z,
                a: (0.05 + Math.random() * 0.16),
                spr: glowSprite("soft", hue),
                dx: (Math.random() - 0.5) * 6,
                dy: (Math.random() - 0.5) * 6,
                tw: Math.random() * Math.PI * 2,
                tws: 0.3 + Math.random() * 0.7
            });
        }
    }

    // Warp streaks: thin radial speed lines that fade in only when the
    // flight is fast - scrolling deep, holding to warp, or right after a
    // fold. Each lives on a fixed bearing and rushes outward from the
    // vanishing point, then respawns near the centre.
    function buildStreaks() {
        const count = reducedMotion ? 0 : (lowPower ? 26 : 48);
        streaks = [];
        for (let i = 0; i < count; i++) {
            streaks.push({
                ang: Math.random() * Math.PI * 2,
                r: Math.pow(Math.random(), 1.5),        // 0..1 radius fraction
                sp: 0.55 + Math.random() * 0.9,
                hue: Math.random() < 0.5 ? HUE_B + Math.random() * 18 : HUE_A - Math.random() * 24
            });
        }
    }

    // Aurora ribbons: two or three vast sine sheets drifting far behind
    // the lattice, like curtains of ionised gas at the edge of the void.
    function buildRibbons() {
        const count = lowPower ? 2 : 3;
        const hues = [HUE_GREEN + 8, HUE_B + 4, HUE_A + 40];
        ribbons = [];
        for (let i = 0; i < count; i++) {
            ribbons.push({
                yc: height * (0.16 + 0.6 * ((i + Math.random() * 0.6) / count)),
                amp: height * (0.045 + Math.random() * 0.075),
                k: (Math.PI * 2) / (width * (0.55 + Math.random() * 0.7)),
                ph: Math.random() * Math.PI * 2,
                sp: 0.1 + Math.random() * 0.14,
                hue: hues[i % hues.length],
                a: 0.026 + Math.random() * 0.024,
                lw: 20 + Math.random() * 26
            });
        }
    }

    // Light packets: bright motes of energy coursing along the lattice's
    // own edges - the corridor reads as live circuitry, not dead wire.
    function buildPackets() {
        const count = reducedMotion ? 0 : (lowPower ? 8 : 18);
        packets = [];
        for (let i = 0; i < count; i++) {
            packets.push({ e: -1, pos: Math.random(), sp: 0.3 + Math.random() * 0.55 });
        }
    }

    function respawnPacket(p) {
        const edges = HC.edges;
        for (let tries = 0; tries < 8; tries++) {
            const e = (Math.random() * edges.length) | 0;
            const a = edges[e][0], b = edges[e][1];
            if (PA[a] > 0.05 && PA[b] > 0.05 && PZ[a] < 3.4 && PZ[b] < 3.4) {
                p.e = e;
                p.pos = Math.random() * 0.25;
                return;
            }
        }
        p.e = -1;
    }

    // ─── Baked backdrop: gradient wash + nebula glows ───────────────
    // Re-rendered only on resize, at half resolution (it is all soft
    // gradient, so the upscale is invisible), then slid a few pixels per
    // frame so the nebulae still breathe.
    const BG_PAD = 56;                       // CSS px of drift headroom
    let bgCanvas = null;
    function bakeBackground() {
        const scale = 0.5;
        const w = Math.max(1, Math.ceil((width + BG_PAD * 2) * scale));
        const h = Math.max(1, Math.ceil((height + BG_PAD * 2) * scale));
        bgCanvas = document.createElement("canvas");
        bgCanvas.width = w; bgCanvas.height = h;
        const g = bgCanvas.getContext("2d");

        const bg = g.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, "#01020a");
        bg.addColorStop(0.5, "#03051a");
        bg.addColorStop(1, "#01020a");
        g.fillStyle = bg;
        g.fillRect(0, 0, w, h);

        g.globalCompositeOperation = "lighter";
        const glow = (cx, cy, R, rgb, a) => {
            const gr = g.createRadialGradient(cx, cy, 0, cx, cy, R);
            gr.addColorStop(0, "rgba(" + rgb + "," + a + ")");
            gr.addColorStop(1, "rgba(" + rgb + ",0)");
            g.fillStyle = gr;
            g.fillRect(0, 0, w, h);
        };
        glow(w * 0.24, h * 0.22, Math.max(w, h) * 0.62, "110,64,255", 0.16);
        glow(w * 0.8, h * 0.74, Math.max(w, h) * 0.58, "44,190,225", 0.13);
        glow(w * 0.55, h * 0.92, Math.max(w, h) * 0.5, "64,220,168", 0.07);

        // Wisps: a scatter of small tinted clouds clustered along two loose
        // diagonal bands, so the backdrop reads as torn nebulosity rather
        // than three clean spotlights. Baked, so the richness is free.
        const WISP_RGB = ["150,90,255", "70,190,235", "230,90,200", "80,225,180"];
        const nWisp = lowPower ? 8 : 15;
        for (let i = 0; i < nWisp; i++) {
            const band = i % 2;
            const p = Math.random();
            const bx = w * (band ? 0.1 + p * 0.55 : 0.4 + p * 0.55) + (Math.random() - 0.5) * w * 0.16;
            const by = h * (band ? 0.05 + p * 0.5 : 0.45 + p * 0.5) + (Math.random() - 0.5) * h * 0.14;
            glow(bx, by, Math.max(w, h) * (0.06 + Math.random() * 0.14),
                 WISP_RGB[i % WISP_RGB.length], 0.03 + Math.random() * 0.05);
        }
        g.globalCompositeOperation = "source-over";
    }

    // Soft dark vignette to seat the corridor inside a volume of space.
    // The gradient is rebuilt on resize, not per frame.
    let vignette = null;
    function bakeVignette() {
        vignette = ctx.createRadialGradient(
            width * 0.5, height * 0.46, Math.min(width, height) * 0.2,
            width * 0.5, height * 0.5, Math.max(width, height) * 0.75);
        vignette.addColorStop(0, "rgba(1,2,8,0)");
        vignette.addColorStop(1, "rgba(1,2,8,0.6)");
    }

    // ─── Interaction API ────────────────────────────────────────────
    function pointerMove(nx, ny) {
        const t = now();
        const dt = Math.max(1, t - pointer.lastMoveT);
        pointer.vx = (nx - pointer.x) / dt * 1000;
        pointer.vy = (ny - pointer.y) / dt * 1000;
        const sp = Math.hypot(pointer.vx, pointer.vy);
        motion = Math.min(1, motion + Math.min(0.5, sp * 0.35));
        pointer.lastMoveT = t;
        pointer.x = nx;
        pointer.y = ny;
        pointer.active = true;
    }

    function pointerLeave() { pointer.active = false; }

    // Click folds space: a burst of forward speed, a bright flash, and a
    // chromatic ring racing out from the vanishing point.
    function shockFn() {
        shock = 1;
        if (!reducedMotion) {
            if (rings.length > 3) rings.shift();
            rings.push({ t: 0 });
        }
    }

    function setFeeding(on) { feeding = !!on; }

    const tabEnergy = { home: 1, projects: 0.7, photography: 0.82, contact: 0.66 };
    function setTab(tab) {
        targetEnergy = tabEnergy[tab] != null ? tabEnergy[tab] : 0.7;
        onHome = (tab == null || tab === "home");
        if (!onHome) targetScrollDepth = 0;   // the flight belongs to Home
        maybeStart();
    }

    function setScrollDepth(p) {
        if (typeof p !== "number" || !isFinite(p)) return;
        targetScrollDepth = p < 0 ? 0 : (p > 1 ? 1 : p);
        maybeStart();
    }

    function maybeStart() {
        if (running && isVisible && onHome && !raf) { lastFrame = now(); raf = requestAnimationFrame(frame); }
    }

    function setVisible(v) { isVisible = !!v; maybeStart(); }

    function setViewport(w, h, d) {
        vpW = w; vpH = h; dpr = Math.min(d || dpr, isMobile ? 2 : 2.2);
        resize();
    }

    function setReducedMotion(rm) {
        reducedMotion = !!rm;
        if (reducedMotion) { hyperAngle = 0.62; speed = 0; streaks = []; rings = []; comet = null; }
        else buildStreaks();
        buildPackets();
    }

    function deviceOrientation(gamma, beta) {
        if (gamma == null || beta == null) return;
        tilt.tx = Math.max(-1, Math.min(1, gamma / 35));
        tilt.ty = Math.max(-1, Math.min(1, (beta - 45) / 45));
    }

    // ─── Edge batching ──────────────────────────────────────────────
    // Every edge's colour, alpha and width derive from (hue, depth,
    // alpha). Quantising those into buckets lets a frame collapse ~800
    // individual strokes into a few dozen - one path per surviving
    // bucket. Bucket arrays persist across frames (length reset, not
    // reallocated) to stay off the garbage collector.
    const edgeBuckets = new Map();   // key -> {pts:[], hue, depth, alpha}
    function bucketFor(hq, dq, aq, hue, depth, alpha) {
        const key = (hq * 64 + dq) * 24 + aq;
        let b = edgeBuckets.get(key);
        if (!b) { b = { pts: [], n: 0, hue: hue, depth: depth, alpha: alpha }; edgeBuckets.set(key, b); }
        return b;
    }

    // ─── The 4D void: project the honeycomb and draw it as a corridor ─
    function drawHyperVoid() {
        const verts = HC.verts, edges = HC.edges, NZ = HC.NZ;
        const n = verts.length;
        const frac = camZ - Math.floor(camZ);

        // 4D rotation in the x–w and y–w planes: mixing each lateral axis
        // with the fourth dimension is what everts the cells as they pass.
        const aXW = hyperAngle, aYW = hyperAngle * 0.83 + 0.6;
        const cXW = Math.cos(aXW), sXW = Math.sin(aXW);
        const cYW = Math.cos(aYW), sYW = Math.sin(aYW);

        // Vanishing point steered by pointer + device tilt (look around).
        const cx = width * 0.5 + (pointer.cx - 0.5) * width * 0.17 + tilt.x * width * 0.1;
        const cy = height * 0.5 + (pointer.cy - 0.5) * height * 0.17 + tilt.y * height * 0.1;
        // The cell-wall pulse gives the FOV a tiny kick - piercing a wall
        // reads as a physical impulse, a mile-marker in hyperspace.
        const FOV = Math.min(width, height) * 0.8 * (1 + cellPulse * 0.014);
        const fogFar = NZ * 0.94;

        // Relativistic colour: how hard we lean the palette with speed.
        // Ahead (deep, near the vanishing point) blueshifts toward hot
        // cyan-white; the cells sweeping past the canopy redden toward
        // violet-magenta - Doppler + aberration, painted not simulated.
        const blue = Math.max(0, Math.min(1, (speed - 0.9) / 4));

        for (let i = 0; i < n; i++) {
            const v = verts[i];
            let x = v.x, y = v.y, w = v.w;
            const depth = v.zi - frac;                  // cells ahead of camera
            if (depth <= 0.02) { PA[i] = 0; PZ[i] = depth; continue; }

            let x1 = x * cXW - w * sXW; w = x * sXW + w * cXW; x = x1;   // x–w
            let y1 = y * cYW - w * sYW; w = y * sYW + w * cYW; y = y1;   // y–w

            const s4 = D4 / (D4 - w);                   // 4D → 3D (nesting)
            const X = x * s4 * SPREAD, Y = y * s4 * SPREAD;
            const s3 = FOV / (depth + CAMDIST);         // 3D → 2D (tunnel)
            PX[i] = cx + X * s3;
            PY[i] = cy + Y * s3;
            PZ[i] = depth;
            // Dim the huge foreground cells so the eye is drawn down the tube,
            // and fog the far end so the void reads as endless.
            const near = depth < 1.4 ? depth / 1.4 : 1;
            const far = 1 - Math.min(1, depth / fogFar);
            PA[i] = Math.max(0, near * near * far);
            PH[i] = HUE_B + (HUE_A - HUE_B) * Math.max(0, Math.min(1, (w + 1.6) / 3.2));
        }

        // Light at the end of the tunnel: a soft core at the vanishing
        // point - one baked sprite, stamped at the live position/alpha.
        // It burns brighter the harder the blueshift, and blinks faintly
        // as each cell wall is pierced.
        //
        // These levels were cut back when the bloom pass arrived, and had to
        // be. This core is already a hand-painted glow: a big smooth blob of
        // near-white, which is precisely what survives the bloom's threshold
        // untouched, gets blurred wider still and added back over itself. The
        // one thing on screen that least needs blooming is the thing that
        // blooms hardest, and at the foot of the page - full scroll depth,
        // full blueshift - it compounded into a white slab across the
        // vanishing point. Dimmer here, so it lands where it always did once
        // bloom has had its say.
        const coreR = Math.min(width, height) * 0.34;
        const vga = 0.07 + scrollDepth * 0.10 + shock * 0.16 + blue * 0.09 + cellPulse * 0.045;
        stamp(coreSprite, cx, cy, coreR, vga);
        if (blue > 0.05) stamp(coreSprite, cx, cy, coreR * 0.4, blue * 0.24);

        const glob = 0.46 + energy * 0.14 + scrollDepth * 0.4 + shock * 0.5 + cellPulse * 0.16;
        ctx.lineCap = "round";

        // Bin every visible edge by quantised style, then stroke each bin
        // once. hue 12° steps, depth ~0.25-cell steps, alpha 0.05 steps.
        for (let e = 0; e < edges.length; e++) {
            const a = edges[e][0], b = edges[e][1];
            const aa = PA[a], ab = PA[b];
            if (aa <= 0 || ab <= 0) continue;
            const al = Math.min(0.9, (aa + ab) * 0.5 * glob);
            if (al < 0.012) continue;
            const depth = (PZ[a] + PZ[b]) * 0.5;
            const hue = (PH[a] + PH[b]) * 0.5;
            const hq = Math.round(hue / 12);
            const dq = Math.min(63, Math.round(depth * 4));
            const aq = Math.min(23, Math.round(al * 20));
            const bk = bucketFor(hq, dq, aq, hq * 12, dq * 0.25, aq * 0.05);
            bk.pts[bk.n] = PX[a]; bk.pts[bk.n + 1] = PY[a];
            bk.pts[bk.n + 2] = PX[b]; bk.pts[bk.n + 3] = PY[b];
            bk.n += 4;
        }

        // Chromatic aberration while space folds: right after a click the
        // whole corridor is drawn twice more, offset a few pixels and split
        // into a red-violet / cyan pair, so its rim tears spectrally.
        const chroma = shock > 0.06 ? Math.min(1, shock * 1.3) : 0;
        const abPx = chroma * 5;

        // ── Focus plane ────────────────────────────────────────────────
        // The corridor used to be drawn sharp at every distance, which is the
        // one thing that gave it away as a diagram: a real camera flying down
        // a tunnel cannot hold two cells and forty cells in focus at once.
        // Focus sits a little way ahead of the camera and RACES FURTHER OUT
        // as the flight quickens, the way your eye pushes down the road as you
        // accelerate - so diving deeper doesn't just move the walls faster, it
        // changes what the lens is looking at. Everything nearer than the
        // plane is defocused below; the far end is left crisp, because that is
        // where the eye is being sent.
        const focus = 1.15 + Math.min(3.2, speed * 0.62) + scrollDepth * 0.5;

        edgeBuckets.forEach((b) => {
            if (!b.n) return;
            // Blueshift is applied per bucket: every edge in a bucket shares
            // a quantised depth, so the shift is uniform inside it.
            let hue = b.hue, light = Math.max(40, 68 - b.depth * 1.6);
            if (blue > 0.01) {
                const farness = Math.min(1, b.depth / fogFar);
                hue += (166 - hue) * blue * farness * 0.8;        // ahead → hot cyan
                hue += (300 - hue) * blue * (1 - farness) * 0.5;  // beside → red-violet
                light += blue * farness * 16;
            }
            const baseW = Math.max(0.4, (1 - b.depth / NZ) * 2.3);
            const strokeAll = () => {
                ctx.beginPath();
                for (let i = 0; i < b.n; i += 4) {
                    ctx.moveTo(b.pts[i], b.pts[i + 1]);
                    ctx.lineTo(b.pts[i + 2], b.pts[i + 3]);
                }
                ctx.stroke();
            };

            // How far out of focus this bucket is. Every edge in a bucket
            // shares a quantised depth, so one number covers the whole bin.
            const coc = b.depth < focus ? Math.min(1, (focus - b.depth) / focus) : 0;

            if (coc > 0.06) {
                // Defocus, drawn as a circle of confusion rather than a blur:
                // strokes of the same edge at widening widths and falling
                // alpha. Canvas has no cheap per-stroke blur, but a soft wide
                // pass under a dimmed core is what a defocused line actually
                // looks like - and it costs paths per bucket, of which there
                // are a few dozen, rather than a filter over the whole frame.
                //
                // Defocus REDISTRIBUTES light, it does not create any. That is
                // the whole discipline of this block: each pass emits roughly
                // alpha x width, so widening a stroke without dividing its
                // alpha by the same factor pours extra light into the frame.
                // Done naively it blows the far end of the corridor into a
                // white slab at speed, because the focus plane races out and
                // most of the tunnel ends up defocused at once.
                //
                // So the two soft passes carry 0.35 and 0.45 of the edge's
                // light, spread over their own widths, and the core gives up
                // exactly what they take (0.8). The three sum back to the one
                // sharp stroke they replaced, at any amount of defocus.
                const soft = coc * coc;
                const wide = 1 + soft * 5, mid = 1 + soft * 2.6;
                if (!lowPower) {
                    ctx.strokeStyle = "hsla(" + hue.toFixed(0) + ",92%," +
                        Math.min(86, light + soft * 12).toFixed(0) + "%," +
                        (b.alpha * 0.35 * soft / wide).toFixed(3) + ")";
                    ctx.lineWidth = baseW * wide;
                    strokeAll();
                }
                ctx.strokeStyle = "hsla(" + hue.toFixed(0) + ",92%," +
                    light.toFixed(0) + "%," + (b.alpha * 0.45 * soft / mid).toFixed(3) + ")";
                ctx.lineWidth = baseW * mid;
                strokeAll();
                // The core keeps only what focus it still has, so a near cell
                // reads as a wide soft smear and a cell on the focus plane
                // resolves to a hard bright line.
                ctx.strokeStyle = "hsla(" + hue.toFixed(0) + ",92%," +
                    light.toFixed(0) + "%," + (b.alpha * (1 - soft * 0.8)).toFixed(3) + ")";
                ctx.lineWidth = baseW;
                strokeAll();
            } else {
                ctx.strokeStyle = "hsla(" + hue.toFixed(0) + ",92%," +
                    light.toFixed(0) + "%," + b.alpha.toFixed(3) + ")";
                ctx.lineWidth = baseW;
                strokeAll();
            }

            if (abPx > 0.35) {
                const abA = (b.alpha * 0.32 * chroma).toFixed(3);
                ctx.save();
                ctx.lineWidth = Math.max(0.4, (1 - b.depth / NZ) * 1.6);
                ctx.translate(abPx, 0);
                ctx.strokeStyle = "hsla(320,95%,68%," + abA + ")";
                strokeAll();
                ctx.translate(-abPx * 2, 0);
                ctx.strokeStyle = "hsla(190,100%,72%," + abA + ")";
                strokeAll();
                ctx.restore();
            }
            b.n = 0;
        });

        // Bright glints on the nearest vertices, so the corridor sparkles
        // where it's rushing past - stamped from baked sprites. These sit in
        // front of the focus plane too, so they swell into soft bokeh discs
        // rather than staying pin-sharp: a defocused highlight is the most
        // recognisable thing a lens does, and it is the cue that sells the
        // corridor as something being flown through rather than drawn.
        for (let i = 0; i < n; i++) {
            const depth = PZ[i];
            if (PA[i] <= 0 || depth > 2.4) continue;
            const a = PA[i] * (1 - depth / 2.4) * 0.8 * glob;
            if (a < 0.02) continue;
            const coc = depth < focus ? Math.min(1, (focus - depth) / focus) : 0;
            const soft = coc * coc;
            // Same energy rule as the edges above, and it bites harder here: a
            // sprite spreads over an AREA, so a disc 2.6x wider covers nearly
            // seven times the pixels. Alpha has to fall as the square of the
            // swell or a handful of near vertices quietly light the whole
            // frame. Dividing by k^2 keeps each glint worth what it was worth
            // sharp - a big soft disc that is genuinely dim, which is what an
            // out-of-focus highlight looks like.
            const k = 1 + soft * 2.6;
            const rr = (2 + (1 - depth / 2.4) * 4.5) * k;
            stamp(glowSprite("glint", PH[i]), PX[i], PY[i], rr, a / (k * k));
        }

        return { cx: cx, cy: cy, blue: blue };
    }

    // ─── Warp streaks & fold rings ──────────────────────────────────
    // Speed made visible: past a cruising threshold, thin radial lines
    // race outward from the vanishing point, longer and brighter the
    // faster the flight. Reads as starlight smearing past the canopy.
    function drawStreaks(dt, cx, cy) {
        const rush = Math.max(0, speed - 0.85);
        if (rush <= 0.01 || !streaks.length) return;
        const vis = Math.min(1, rush * 0.55);
        const Rmax = Math.hypot(width, height) * 0.62;
        ctx.lineCap = "round";
        for (let i = 0; i < streaks.length; i++) {
            const s = streaks[i];
            s.r += dt * s.sp * (0.12 + s.r * 1.6) * (0.4 + rush * 0.5);
            if (s.r > 1) {
                s.r = 0.03 + Math.random() * 0.1;
                s.ang = Math.random() * Math.PI * 2;
            }
            const r0 = s.r * Rmax;
            const len = (0.025 + s.r * 0.11) * Rmax * Math.min(1.6, 0.4 + rush * 0.45);
            const ca = Math.cos(s.ang), sa = Math.sin(s.ang);
            const a = vis * s.r * 0.6;
            if (a < 0.015) continue;
            ctx.strokeStyle = "hsla(" + s.hue.toFixed(0) + ",95%,78%," + a.toFixed(3) + ")";
            ctx.lineWidth = 0.8 + s.r * 1.4;
            ctx.beginPath();
            ctx.moveTo(cx + ca * r0, cy + sa * r0);
            ctx.lineTo(cx + ca * (r0 + len), cy + sa * (r0 + len));
            ctx.stroke();
        }
    }

    // Fold pulse: each click sends a ring racing out from the vanishing
    // point, drawn twice with a slight radius and hue offset so its rim
    // splits chromatically - space tearing along the fold.
    function drawRings(dt, cx, cy) {
        if (!rings.length) return;
        const Rmax = Math.hypot(width, height) * 0.75;
        for (let i = rings.length - 1; i >= 0; i--) {
            const rg = rings[i];
            rg.t += dt;
            const p = rg.t / 0.9;
            if (p >= 1) { rings.splice(i, 1); continue; }
            const ease = 1 - Math.pow(1 - p, 3);
            const R = 12 + ease * Rmax;
            const a = (1 - p) * (1 - p) * 0.55;
            ctx.lineWidth = 2.2 - p * 1.4;
            ctx.strokeStyle = "hsla(190,100%,80%," + a.toFixed(3) + ")";
            ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = "hsla(258,95%,74%," + (a * 0.7).toFixed(3) + ")";
            ctx.beginPath(); ctx.arc(cx, cy, R * 0.965, 0, Math.PI * 2); ctx.stroke();
        }
    }

    // ─── Aurora ribbons ─────────────────────────────────────────────
    // Two passes per ribbon: a wide faint wash and a narrow brighter core.
    // Under reduced motion they hang still - ambience, not animation.
    function drawRibbons(T) {
        if (!ribbons.length) return;
        const phase = reducedMotion ? 0 : T;
        const parX = (pointer.cx - 0.5) * 26;
        const parY = (pointer.cy - 0.5) * 18;
        ctx.lineCap = "round";
        for (let i = 0; i < ribbons.length; i++) {
            const rb = ribbons[i];
            const breathe = 0.75 + 0.25 * Math.sin(phase * 0.3 + rb.ph * 2);
            for (let pass = 0; pass < 2; pass++) {
                ctx.strokeStyle = "hsla(" + rb.hue + ",90%," + (pass ? 78 : 66) + "%," +
                    (rb.a * (pass ? 1.7 : 1) * breathe).toFixed(3) + ")";
                ctx.lineWidth = pass ? rb.lw * 0.32 : rb.lw;
                ctx.beginPath();
                for (let x = -40; x <= width + 40; x += 30) {
                    const y = rb.yc + parY
                        + Math.sin(x * rb.k + rb.ph + phase * rb.sp) * rb.amp
                        + Math.sin(x * rb.k * 2.3 - phase * rb.sp * 0.7) * rb.amp * 0.3;
                    x <= -40 + 1 ? ctx.moveTo(x + parX, y) : ctx.lineTo(x + parX, y);
                }
                ctx.stroke();
            }
        }
    }

    // ─── God-rays at the vanishing point ────────────────────────────
    function drawRays(dt, cx, cy) {
        if (!raysSprite) return;
        if (!reducedMotion) raysAngle += dt * (0.02 + scrollDepth * 0.03);
        const a = (0.1 + scrollDepth * 0.14 + shock * 0.28 + feedAmt * 0.1) * energy;
        if (a < 0.01) return;
        const S = Math.min(width, height) * 1.9;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(raysAngle);
        ctx.globalAlpha = Math.min(0.5, a);
        ctx.drawImage(raysSprite, -S / 2, -S / 2, S, S);
        ctx.restore();
        ctx.globalAlpha = 1;
    }

    // ─── Light packets riding the lattice edges ─────────────────────
    function drawPackets(dt) {
        if (!packets.length) return;
        const edges = HC.edges;
        for (let i = 0; i < packets.length; i++) {
            const p = packets[i];
            if (p.e < 0) { respawnPacket(p); continue; }
            const a = edges[p.e][0], b = edges[p.e][1];
            if (PA[a] <= 0.03 || PA[b] <= 0.03) { respawnPacket(p); continue; }
            p.pos += dt * p.sp * (0.7 + speed * 0.25);
            if (p.pos >= 1) { respawnPacket(p); continue; }
            const x = PX[a] + (PX[b] - PX[a]) * p.pos;
            const y = PY[a] + (PY[b] - PY[a]) * p.pos;
            const al = Math.min(PA[a], PA[b]);
            const spr = glowSprite("glint", PH[a]);
            const q = Math.max(0, p.pos - 0.07);
            stamp(spr, PX[a] + (PX[b] - PX[a]) * q, PY[a] + (PY[b] - PY[a]) * q, 2.6, al * 0.35);
            stamp(spr, x, y, 4.2, al * 0.95);
        }
    }

    // ─── The comet - a rare visitor arcing across the deep field ────
    function drawComet(tSec) {
        if (reducedMotion) return;
        if (!comet) {
            if (tSec > nextComet) {
                const down = Math.random() < 0.65;
                const x0 = -60, y0 = height * (down ? 0.1 : 0.75) + (Math.random() - 0.5) * height * 0.1;
                const x1 = width + 60, y1 = height * (down ? 0.7 : 0.2) + (Math.random() - 0.5) * height * 0.1;
                const flip = Math.random() < 0.5;
                comet = {
                    t0: tSec,
                    dur: 2.8 + Math.random() * 1.8,
                    x0: flip ? x1 : x0, y0: y0,
                    x1: flip ? x0 : x1, y1: y1,
                    // control point bows the path away from the straight chord
                    cx: width * (0.3 + Math.random() * 0.4),
                    cy: Math.min(y0, y1) - height * (0.08 + Math.random() * 0.14),
                    hue: Math.random() < 0.7 ? 198 : 168
                };
            }
            return;
        }
        const p = (tSec - comet.t0) / comet.dur;
        if (p >= 1) { comet = null; nextComet = tSec + 45 + Math.random() * 50; return; }
        const bell = Math.sin(p * Math.PI);
        const at = (q) => {
            const u = 1 - q;
            return [
                u * u * comet.x0 + 2 * u * q * comet.cx + q * q * comet.x1,
                u * u * comet.y0 + 2 * u * q * comet.cy + q * q * comet.y1
            ];
        };
        const spr = glowSprite("glint", comet.hue);
        for (let k = 16; k >= 1; k--) {
            const q = p - k * 0.011;
            if (q < 0) continue;
            const [tx, ty] = at(q);
            stamp(spr, tx, ty, 3 + (1 - k / 16) * 9, bell * 0.4 * (1 - k / 16));
        }
        const [hx, hy] = at(p);
        stamp(spr, hx, hy, 16, bell * 0.9);
        stamp(glowSprite("glint", 210), hx, hy, 6, bell);
    }

    // ─── Background, stars, motes ───────────────────────────────────
    function drawBackground(t) {
        const T = (t - startTime) / 1000;
        // Slide the baked nebula a few pixels on two slow sines - the same
        // breathing the old per-frame gradients had, at a sliver of the cost.
        const dx = Math.sin(T * 0.11) * (BG_PAD * 0.55);
        const dy = Math.cos(T * 0.09) * (BG_PAD * 0.55);
        ctx.drawImage(bgCanvas, -BG_PAD + dx, -BG_PAD + dy,
                      width + BG_PAD * 2, height + BG_PAD * 2);

        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < stars.length; i++) {
            const st = stars[i];
            const a = st.a * (0.55 + 0.45 * Math.sin(T * st.tws + st.tw));
            ctx.globalAlpha = a;
            ctx.fillStyle = st.col;
            ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;

        drawMotes(T, true);
        ctx.globalCompositeOperation = "source-over";
    }

    function drawMotes(T, behind) {
        const parX = (pointer.cx - 0.5) * 60 - tilt.x * 30;
        const parY = (pointer.cy - 0.5) * 60 - tilt.y * 30;
        for (let i = 0; i < motes.length; i++) {
            const m = motes[i];
            const isBehind = m.z < 0.8;
            if (isBehind !== behind) continue;
            const a = m.a * (0.5 + 0.5 * Math.sin(T * m.tws + m.tw));
            let x = m.x + m.dx * T + parX * m.z;
            let y = m.y + m.dy * T + parY * m.z;
            x = ((x % width) + width) % width;
            y = ((y % height) + height) % height;
            stamp(m.spr, x, y, m.r * 3.2, a);
        }
    }

    function drawVignette() {
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 0, width, height);
    }

    // ─── Frame ──────────────────────────────────────────────────────
    let stateEmit = 0;
    function frame() {
        raf = 0;
        if (!running) return;
        const t = now();

        // Even-cadence cap for phones: skip the odd vsync entirely.
        if (minFrameMs && t - lastFrame < minFrameMs) {
            if (isVisible && onHome) raf = requestAnimationFrame(frame);
            return;
        }

        let dt = (t - lastFrame) / 1000;
        lastFrame = t;
        if (dt > 0.1) dt = 0.1;

        // Governor: fold the real frame time into an EMA and step the
        // backing store down when we drag, back up when there is headroom.
        // The 2s/6s cooldowns keep it from oscillating.
        emaDt += (dt - emaDt) * 0.05;
        if (t - lastQChange > 2000 && emaDt > 0.03 && qLevel < Q_SCALE.length - 1) {
            qLevel++; lastQChange = t; applyPixelRatio();
        } else if (t - lastQChange > 6000 && emaDt < 0.017 && qLevel > 0) {
            qLevel--; lastQChange = t; applyPixelRatio();
        }

        energy += (targetEnergy - energy) * Math.min(1, dt * 2.4);
        feedAmt += ((feeding ? 1 : 0) - feedAmt) * Math.min(1, dt * (feeding ? 3.2 : 2.2));
        pointer.cx += (pointer.x - pointer.cx) * Math.min(1, dt * 6);
        pointer.cy += (pointer.y - pointer.cy) * Math.min(1, dt * 6);
        tilt.x += (tilt.tx - tilt.x) * Math.min(1, dt * 2);
        tilt.y += (tilt.ty - tilt.y) * Math.min(1, dt * 2);
        shock += (0 - shock) * Math.min(1, dt * 1.8);
        motion += (0 - motion) * Math.min(1, dt * 1.8);
        scrollDepth += (targetScrollDepth - scrollDepth) * Math.min(1, dt * 3.2);

        if (!reducedMotion) {
            // Fly forward: gentle drift at rest, accelerating hard with
            // scroll, hold-to-warp, and the click burst.
            const targetSpeed = (0.55 + scrollDepth * 2.6 + feedAmt * 1.8 + shock * 3.2) * energy;
            speed += (targetSpeed - speed) * Math.min(1, dt * 3);
            camZ += dt * speed;
            hyperAngle += dt * (0.12 + scrollDepth * 0.24 + energy * 0.05);

            // Piercing a cell wall flares the lattice for a beat - the
            // honeycomb's own odometer, felt rather than read.
            const cellNow = Math.floor(camZ);
            if (cellNow !== lastCell) { lastCell = cellNow; cellPulse = 1; }
        }
        cellPulse += (0 - cellPulse) * Math.min(1, dt * 5.5);

        drawBackground(t);

        const T = (t - startTime) / 1000;
        const vpx = width * 0.5 + (pointer.cx - 0.5) * width * 0.17 + tilt.x * width * 0.1;
        const vpy = height * 0.5 + (pointer.cy - 0.5) * height * 0.17 + tilt.y * height * 0.1;

        ctx.globalCompositeOperation = "lighter";
        drawRibbons(T);
        drawRays(dt, vpx, vpy);
        const vpPt = drawHyperVoid();
        drawPackets(dt);
        drawStreaks(dt, vpPt.cx, vpPt.cy);
        drawRings(dt, vpPt.cx, vpPt.cy);
        if (motes.length) drawMotes(T, false);
        drawComet(T);
        ctx.globalCompositeOperation = "source-over";

        // ── Bloom, over the finished scene and under the vignette ───────
        // Strength tracks the flight: cruising, the corridor has a quiet
        // sheen; dive, warp or fold space and it blows out. The chromatic
        // split is held back for the violent moments - a fold and hard
        // blueshift - so the fringing reads as the lens being overwhelmed
        // rather than as a permanent defect in it.
        // The governor's bottom rung skips the pass outright: at that point
        // the device is already struggling and frame rate is worth more than
        // glow.
        if (bloom && qLevel < 3) {
            // These terms are small on purpose. Diving already brightens the
            // scene underneath twice over - the lattice's own `glob` climbs
            // with scrollDepth, and the tunnel core climbs with both depth and
            // blueshift - so a bloom term that also ramped hard with depth was
            // compounding a compound, and the bottom of the page washed out to
            // white. Bloom's job at depth is to keep the sheen proportional,
            // not to add a third ramp of its own.
            const strength = 0.42 + energy * 0.12 + scrollDepth * 0.18
                + shock * 0.55 + cellPulse * 0.1 + vpPt.blue * 0.16;
            const chroma = lowPower ? 0 : Math.min(1, shock * 0.9 + vpPt.blue * 0.55);
            bloom.render(width, height, strength, chroma);
        }

        drawVignette();

        if (t - stateEmit > 66) {
            stateEmit = t;
            // Doppler factor for the telemetry: the flight's speed read as a
            // fraction of c (1 cell/s ≡ 0.1c), through the relativistic
            // formula D = √((1+β)/(1−β)) - the same shift tinting the walls.
            const beta = Math.min(0.9, speed * 0.1);
            emitState({
                energy: energy + scrollDepth * 0.6 + feedAmt * 0.4,
                shock: shock,
                motion: motion,
                feeding: feeding,
                hyper: hyperAngle,
                cam: camZ,
                speed: speed,
                doppler: Math.sqrt((1 + beta) / (1 - beta)),
                fps: 1 / Math.max(emaDt, 1e-4),
                quality: qLevel
            });
        }

        if (isVisible && onHome) raf = requestAnimationFrame(frame);
        else raf = 0;
    }

    // ─── Boot ───────────────────────────────────────────────────────
    buildHoneycomb();
    bakeCoreSprite();
    bakeRaysSprite();
    nextComet = 18 + Math.random() * 30;
    resize();
    running = true;
    lastFrame = now();
    raf = requestAnimationFrame(frame);
    emitState({ energy: 1, shock: 0, motion: 0, hyper: hyperAngle, cam: 0, speed: 0, doppler: 1, fps: 60, quality: 0 });

    return {
        isMobile: isMobile,
        pointerMove: pointerMove,
        pointerLeave: pointerLeave,
        shock: shockFn,
        setFeeding: setFeeding,
        setTab: setTab,
        setScrollDepth: setScrollDepth,
        setVisible: setVisible,
        setViewport: setViewport,
        setReducedMotion: setReducedMotion,
        deviceOrientation: deviceOrientation,
        destroy: function () { running = false; if (raf) cancelAnimationFrame(raf); }
    };
}

if (typeof window !== "undefined") window.createSpacetimeLattice = createSpacetimeLattice;
