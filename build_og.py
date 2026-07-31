#!/usr/bin/env python3
"""
Generate og.jpg - the 1200x630 card link previews show for this site.

Pasting the site anywhere (LinkedIn, Discord, iMessage, Slack) otherwise unfurls
as a blank rectangle, because a scraper never runs the page's JavaScript and so
never sees the simulations. This draws a still of the Home tab's 4D void - the
same tesseractic honeycomb spacetime-engine.js flies through, with the same
double 4D→3D→2D projection, palette, fog and vanishing-point glow - so the
preview is a real frame of the site's own geometry rather than a mock-up of it.

Run by hand after changing the look; the result is committed. It is deliberately
NOT part of the photos CI job: it depends on macOS system fonts, and the output
only changes when someone decides it should.

    python3 build_og.py
"""

import colorsys
import math
import os
import random

from PIL import Image, ImageDraw, ImageFilter, ImageFont

# ── EDIT ME: keep these in step with SITE in script.js ──
# The card carries your name and one line about you, drawn into the pixels -
# which is why regenerating it is a step of setting the template up rather
# than something you can skip.
FIRST_NAME = "Your"
LAST_NAME = "Name"
INITIALS = "YN"                      # the home-screen icon
EYEBROW = "YOUR FIELD  |  WHAT YOU DO"
STRAPLINE = "One line about what you do."

# JPEG, not PNG. The card is a smooth gradient render with a few thousand thin
# lattice strokes over it - lossless coding had it at 544 KB, where a quality-88
# JPEG is visually identical at a fraction of that. Every scraper that renders a
# link preview reads JPEG.
OUT = "og.jpg"
# iOS ignores SVG favicons, so the home-screen icon is a raster of the same
# monogram - the void's glow behind the site's initials.
ICON_OUT = "apple-touch-icon.png"
ICON_SIZE = 180
W, H = 1200, 630
SS = 2                      # supersample factor - drawn big, downscaled for AA

# ── The frozen frame of the flight (mirrors spacetime-engine.js) ──
# Vanishing point sits right of centre so the wordmark owns the left third.
VP = (W * 0.68, H * 0.5)
D4 = 2.4                    # 4D eye distance (w-perspective → cell nesting)
CAMDIST = 2.2               # 3D eye distance ahead of the nearest cell plane
FRAC = 0.35                 # how far through the current cell the camera is
A_XW = 0.62                 # the 4D rotation phase the engine rests at
A_YW = 0.62 * 0.83 + 0.6
HUE_A, HUE_B = 258.0, 190.0  # violet ← → cyan, keyed by rotated w

FONT_DIRS = ("/System/Library/Fonts", "/System/Library/Fonts/Supplemental",
             os.path.expanduser("~/Library/Fonts"))
FONT_CANDIDATES = ("Inter-Bold.ttf", "HelveticaNeue.ttc", "Helvetica.ttc", "Arial Bold.ttf")


def load_font(size, index=0):
    """The heaviest grotesque available, to echo the site's Inter headings."""
    for name in FONT_CANDIDATES:
        for d in FONT_DIRS:
            path = os.path.join(d, name)
            if os.path.exists(path):
                try:
                    return ImageFont.truetype(path, size, index=index)
                except Exception:
                    continue
    return ImageFont.load_default()


def lerp(a, b, t):
    return a + (b - a) * t


def build_honeycomb():
    """The engine's slab of the 4D lattice: 4x4 laterally, 8 cells deep, w=±1."""
    lx = ly = (-1.5, -0.5, 0.5, 1.5)
    nz = 8
    ws = (-1, 1)
    verts, edges = [], []
    index = {}
    for ix, x in enumerate(lx):
        for iy, y in enumerate(ly):
            for iz in range(nz + 1):
                for iw, w in enumerate(ws):
                    index[(ix, iy, iz, iw)] = len(verts)
                    verts.append((x, y, iz, w))
    for ix in range(len(lx)):
        for iy in range(len(ly)):
            for iz in range(nz + 1):
                for iw in range(len(ws)):
                    a = index[(ix, iy, iz, iw)]
                    if ix + 1 < len(lx):
                        edges.append((a, index[(ix + 1, iy, iz, iw)]))
                    if iy + 1 < len(ly):
                        edges.append((a, index[(ix, iy + 1, iz, iw)]))
                    if iz + 1 < nz + 1:
                        edges.append((a, index[(ix, iy, iz + 1, iw)]))
                    if iw + 1 < len(ws):
                        edges.append((a, index[(ix, iy, iz, iw + 1)]))
    return verts, edges, nz


def project(verts, nz):
    """The engine's double projection: rotate x-w and y-w, then 4D→3D→2D."""
    cxw, sxw = math.cos(A_XW), math.sin(A_XW)
    cyw, syw = math.cos(A_YW), math.sin(A_YW)
    cx, cy = VP
    fov = min(W, H) * 0.8
    fog_far = nz * 0.94
    out = []
    for (x, y, zi, w) in verts:
        depth = zi - FRAC
        if depth <= 0.02:
            out.append(None)
            continue
        x, w = x * cxw - w * sxw, x * sxw + w * cxw
        y, w = y * cyw - w * syw, y * syw + w * cyw
        s4 = D4 / (D4 - w)
        s3 = fov / (depth + CAMDIST)
        px = cx + x * s4 * s3
        py = cy + y * s4 * s3
        near = depth / 1.4 if depth < 1.4 else 1.0
        far = 1.0 - min(1.0, depth / fog_far)
        alpha = max(0.0, near * near * far)
        hue = HUE_B + (HUE_A - HUE_B) * max(0.0, min(1.0, (w + 1.6) / 3.2))
        out.append((px, py, depth, alpha, hue))
    return out


def edge_colour(hue, depth, alpha):
    """The engine's edge ink: hsla(hue, 92%, 68-depth*1.6 %, alpha)."""
    light = max(40.0, 68.0 - depth * 1.6) / 100.0
    r, g, b = colorsys.hls_to_rgb(hue / 360.0, light, 0.92)
    return (int(r * 255), int(g * 255), int(b * 255), int(min(0.9, alpha) * 255))


def draw_void(grid, glint, verts, edges, nz):
    """Edges binned back-to-front, then bright glints on the nearest vertices."""
    d = ImageDraw.Draw(grid)
    pts = project(verts, nz)
    glob = 0.72                       # a lively frame: mid-scroll energy
    order = sorted(
        (e for e in edges if pts[e[0]] and pts[e[1]]),
        key=lambda e: -(pts[e[0]][2] + pts[e[1]][2]))
    for a, b in order:
        ax, ay, ad, aa, ah = pts[a]
        bx, by, bd, ba, bh = pts[b]
        al = (aa + ba) * 0.5 * glob
        if al < 0.012:
            continue
        depth = (ad + bd) * 0.5
        width = max(1, int(round(max(0.4, (1 - depth / nz) * 2.3) * SS)))
        d.line([ax * SS, ay * SS, bx * SS, by * SS],
               fill=edge_colour((ah + bh) * 0.5, depth, al), width=width)

    g = ImageDraw.Draw(glint)
    for p in pts:
        if not p:
            continue
        px, py, depth, alpha, hue = p
        if depth > 2.4 or alpha <= 0:
            continue
        a = alpha * (1 - depth / 2.4) * 0.9 * glob
        if a < 0.03:
            continue
        rr = (2 + (1 - depth / 2.4) * 4.5) * SS
        r, gg, b = colorsys.hls_to_rgb(hue / 360.0, 0.94, 1.0)
        g.ellipse([px * SS - rr, py * SS - rr, px * SS + rr, py * SS + rr],
                  fill=(int(r * 255), int(gg * 255), int(b * 255), int(a * 255)))


def radial(size, centre, radius, inner, outer):
    """A radial gradient layer, built quarter-res and upscaled (it is all soft)."""
    w, h = size
    qw, qh = max(1, w // 4), max(1, h // 4)
    img = Image.new("RGBA", (qw, qh))
    px = img.load()
    cx, cy = centre[0] / 4, centre[1] / 4
    for y in range(qh):
        for x in range(qw):
            t = min(1.0, math.hypot(x - cx, y - cy) / (radius / 4))
            px[x, y] = tuple(int(lerp(inner[i], outer[i], t)) for i in range(4))
    return img.resize((w, h), Image.BILINEAR)


def main():
    random.seed(40)                   # the same sky every build
    size = (W * SS, H * SS)

    # Backdrop: the engine's cool vertical wash plus its violet/cyan nebulae.
    base = Image.new("RGBA", size, (2, 3, 12, 255))
    top = Image.new("RGBA", size, (0, 0, 0, 0))
    d = ImageDraw.Draw(top)
    for y in range(size[1]):
        t = y / size[1]
        v = 1 - abs(t - 0.5) * 2
        d.line([0, y, size[0], y], fill=(3, 5, 26, int(255 * v * 0.7)))
    base = Image.alpha_composite(base, top)
    base = Image.alpha_composite(base, radial(
        size, (W * 0.24 * SS, H * 0.2 * SS), max(size) * 0.55, (48, 28, 110, 120), (0, 0, 0, 0)))
    base = Image.alpha_composite(base, radial(
        size, (W * 0.82 * SS, H * 0.78 * SS), max(size) * 0.5, (18, 80, 100, 110), (0, 0, 0, 0)))

    # A thin scatter of far stars behind the lattice.
    sd = ImageDraw.Draw(base)
    for _ in range(170):
        sx, sy = random.random() * size[0], random.random() * size[1]
        r = random.random() * 1.6 * SS
        a = int(60 + random.random() * 120)
        sd.ellipse([sx - r, sy - r, sx + r, sy + r], fill=(210, 226, 255, a))

    # The void itself - edges and glints on their own layers so each can bloom.
    verts, edges, nz = build_honeycomb()
    grid = Image.new("RGBA", size, (0, 0, 0, 0))
    glint = Image.new("RGBA", size, (0, 0, 0, 0))
    draw_void(grid, glint, verts, edges, nz)

    # Light at the end of the tunnel, under the lattice.
    base = Image.alpha_composite(base, radial(
        size, (VP[0] * SS, VP[1] * SS), 240 * SS, (120, 190, 255, 150), (0, 0, 0, 0)))

    bloom = grid.filter(ImageFilter.GaussianBlur(8 * SS))
    base = Image.alpha_composite(base, bloom)
    base = Image.alpha_composite(base, grid)
    base = Image.alpha_composite(base, glint.filter(ImageFilter.GaussianBlur(2 * SS)))
    base = Image.alpha_composite(base, glint)

    # Darken the left third so the wordmark always has contrast under it.
    veil = Image.new("RGBA", size, (0, 0, 0, 0))
    vd = ImageDraw.Draw(veil)
    for i in range(int(W * 0.62)):
        a = int(215 * (1 - i / (W * 0.62)) ** 1.5)
        vd.rectangle([i * SS, 0, (i + 1) * SS, size[1]], fill=(2, 3, 10, a))
    base = Image.alpha_composite(base, veil)

    img = base.resize((W, H), Image.LANCZOS).convert("RGB")
    d = ImageDraw.Draw(img)

    d.text((72, 214), EYEBROW, font=load_font(19), fill=(150, 142, 232))
    d.text((68, 248), FIRST_NAME, font=load_font(104), fill=(245, 246, 255))
    d.text((68, 350), LAST_NAME, font=load_font(104), fill=(150, 160, 220))
    d.text((72, 476), STRAPLINE, font=load_font(23), fill=(176, 182, 210))

    img.save(OUT, "JPEG", quality=88, optimize=True, progressive=True)
    print(f"Wrote {OUT} ({W}x{H}, {os.path.getsize(OUT) / 1024:.0f} KB)")

    build_icon()


def build_icon():
    """The iOS home-screen icon: the monogram over the void's glow."""
    s = ICON_SIZE * SS
    icon = Image.new("RGBA", (s, s), (10, 10, 20, 255))
    icon = Image.alpha_composite(
        icon, radial((s, s), (s / 2, s / 2), s * 0.62, (43, 47, 107, 255), (10, 10, 20, 255))
    )
    d = ImageDraw.Draw(icon)
    font = load_font(int(76 * SS))
    d.text((s / 2, s / 2), INITIALS, font=font, fill=(245, 246, 255), anchor="mm")

    # Round the corners the way iOS masks them anyway, so it looks right everywhere.
    mask = Image.new("L", (s, s), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * 0.22), fill=255)
    icon.putalpha(mask)

    icon.resize((ICON_SIZE, ICON_SIZE), Image.LANCZOS).save(ICON_OUT, "PNG", optimize=True)
    print(f"Wrote {ICON_OUT} ({ICON_SIZE}x{ICON_SIZE}, {os.path.getsize(ICON_OUT) / 1024:.0f} KB)")


if __name__ == "__main__":
    main()
