#!/usr/bin/env python3
"""
Generate photos.js from whatever image files live in images/.

The photography gallery is data-driven: script.js renders one tile per entry in
the photo list and the lightbox shows the full frame. This script IS that list -
it scans images/, reads each photo's real dimensions and its embedded title /
caption metadata, and writes photos.js, which the page loads before rendering.

Captions come from the photo's own metadata (the fields Lightroom, Capture One,
Photos, etc. write when you set a Title / Caption on export), checked in order:
    title   : XMP dc:title -> IPTC Object Name -> EXIF XPTitle -> filename
    caption : XMP dc:description -> IPTC Caption-Abstract -> EXIF ImageDescription
    tags    : XMP dc:subject (keywords) -> IPTC Keywords

So the whole workflow is: caption a photo in your editor, drop it in images/,
push. The GitHub Action runs this script and commits the refreshed photos.js.

captions.json overrides any of the three per filename (see read_photo): set
"tags": ["Landscape", "Sunset"] there to tag a photo without re-exporting it.

Nothing but Pillow is required. Run locally with `python3 build_photos.py`, or
point it at another folder with `python3 build_photos.py some/other/dir`.
"""

import colorsys
import datetime
import html
import json
import os
import re
import sys

from PIL import Image, ImageOps, IptcImagePlugin
from PIL.ExifTags import GPSTAGS, TAGS

# Full-resolution download copies can be very large (e.g. 15000x10000); allow
# Pillow to open them without a decompression-bomb warning/error.
Image.MAX_IMAGE_PIXELS = None

IMAGES_DIR = sys.argv[1] if len(sys.argv) > 1 else "images"
OUTPUT_FILE = "photos.js"
# Persisted "date this photo entered the gallery", per filename. It's the source
# of truth for gallery ordering (newest first) and survives git/CI, which reset
# real file timestamps. A photo's date is stamped once - from its EXIF capture
# date, or its file-modified time when there's no EXIF - then frozen here so the
# order is stable; new photos land on top. Hand-editable to reorder a photo.
DATES_FILE = "photo_dates.json"
EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".tif", ".tiff"}

# Subfolder of IMAGES_DIR holding an optional download ladder: <stem>/<key>.jpg.
# Nothing here creates it; drop pre-sized JPEGs in yourself if you want the
# lightbox to offer more than one size.
DOWNLOADS_SUBDIR = "downloads"
# Filename stem -> the label the site's resolution picker shows.
DOWNLOAD_LABELS = {"4096": "4096 px", "6000": "6000 px", "full": "Full",
                   "original": "Original"}

# Subfolder of IMAGES_DIR holding the gallery thumbnails: <stem>-<width>.webp.
#
# The gallery tiles must never load the originals: those are up to 6000x4000 and
# ~1.5 MB each, and 36 of them at once is ~54 MB for a grid whose tiles render a
# few hundred pixels wide. These tiers are what the tiles actually load, picked
# per-device by the srcset/sizes the site writes (see renderPhotos in script.js).
#
# Widths are derived from what a tile actually renders at, times the device pixel
# ratio - that product is what the browser matches against `sizes`. The grid is 3
# columns above 1020px, 2 down to 680px, 1 below (see .photo-grid in style.css),
# so a tile is roughly 30vw / 45vw / 92vw:
#
#     1x phone   ~350 css px  -> ~350 device px  -> 400
#     2x phone   ~350         -> ~700            -> 800
#     2x desktop ~356-560     -> ~712-1120       -> 800 / 1200
#     3x phone   ~350         -> ~1050           -> 1200
#     2x @2560px ~776         -> ~1552           -> 1600
#
# The 2x tiers matter most - that's the bulk of real traffic - which is why 800
# exists between 400 and 1200 rather than a rounder 600/1200 ladder that would
# push every 2x device up to 1200 for no visible gain. A tier wider than the
# original is skipped rather than upscaled, so small photos carry fewer tiers.
#
# 2400 is the one tier no tile ever asks for. It exists for the lightbox, which
# renders a frame up to ~1040 css px wide - ~2080 device px on a retina desktop,
# above the 1600 tier. Without it the viewer's only honest candidate at that size
# is the original: a 3 MB JPEG where a ~400 KB WebP is indistinguishable.
THUMBS_SUBDIR = "thumbs"
THUMB_WIDTHS = (400, 800, 1200, 1600, 2400)
THUMB_QUALITY = 82

# ── Sensor geometry, for the optics readout ────────────────────────────────────
# The Photography tab can recompute a photo's real depth of field, angle of view
# and diffraction limit from its EXIF. Every one of those needs the sensor size,
# which EXIF only gives indirectly: FocalLengthIn35mmFilm implies a crop factor
# (35mm-equivalent / true focal), and that is the rigorous route - it's per-lens,
# so a phone's main and telephoto modules resolve separately even though they
# report the same model name.
#
# When a camera omits that tag (Canon bodies generally do) there is nothing in the
# file to derive it from - FocalPlaneXResolution only works against the *native*
# pixel width, which resized exports no longer carry - so the crop factor has to be
# looked up by model. Only cameras that actually appear in the gallery are listed;
# anything unknown falls back to full-frame and is labelled as an assumption rather
# than passed off as measured.
CROP_FACTORS = {
    "canon eos r10": 1.6,        # APS-C, 22.3 × 14.9 mm
    "samsung sm-g991u1": 4.8,    # Galaxy S21 main camera, 1/1.76" sensor
}
FULL_FRAME_W = 36.0              # sensor width of the 35mm reference format, mm
FULL_FRAME_COC = 0.03            # its standard circle of confusion, mm

# EXIF tag ids we read directly.
EXIF_MAKE = 0x010F
EXIF_MODEL = 0x0110
EXIF_DATETIME = 0x0132
# Attribution, read from whatever your camera or editor wrote and carried over
# onto the generated thumbnails so the tiles keep their credit.
EXIF_ARTIST = 0x013B
EXIF_COPYRIGHT = 0x8298
EXIF_IMAGE_DESCRIPTION = 0x010E
EXIF_XP_TITLE = 0x9C9B
EXIF_DATETIME_ORIGINAL = 0x9003
EXIF_SUB_IFD = 0x8769   # the Exif sub-IFD, where the shot settings actually live
GPS_IFD = 0x8825


def title_from_filename(filename):
    """`night-signal.jpg` -> `Night signal` - a sane default when there's no metadata title."""
    stem = os.path.splitext(filename)[0]
    words = re.split(r"[-_\s]+", stem.strip())
    words = [w for w in words if w]
    if not words:
        return filename
    text = " ".join(words)
    return text[:1].upper() + text[1:]


def _raw_xmp(img):
    """Pull the raw XMP packet out of a JPEG or PNG, or return "" if none."""
    # PNG stores XMP as an iTXt chunk that Pillow exposes in img.info.
    for key in ("XML:com.adobe.xmp", "xmp"):
        val = img.info.get(key)
        if val:
            return val.decode("utf-8", "ignore") if isinstance(val, bytes) else val
    # JPEG stores XMP in an APP1 segment prefixed with the Adobe namespace URI.
    for marker, content in getattr(img, "applist", []):
        if marker == "APP1" and content.startswith(b"http://ns.adobe.com/xap/1.0/\x00"):
            return content.split(b"\x00", 1)[1].decode("utf-8", "ignore")
    return ""


def _xmp_field(xmp, tag):
    """Read a dc:* field from an XMP packet, handling both the plain and rdf:li-wrapped forms."""
    if not xmp:
        return ""
    # Language-alternative form: <dc:title><rdf:Alt><rdf:li ...>TEXT</rdf:li>...
    m = re.search(rf"<{tag}>\s*<rdf:Alt>.*?<rdf:li[^>]*>(.*?)</rdf:li>", xmp, re.S)
    if not m:
        # Plain form: <dc:title>TEXT</dc:title>
        m = re.search(rf"<{tag}>(.*?)</{tag}>", xmp, re.S)
    if not m:
        return ""
    text = re.sub(r"<[^>]+>", "", m.group(1))   # strip any stray inner tags
    return html.unescape(text).strip()


def _iptc_field(img, record):
    """Read an IPTC dataset (record is a (2, n) key) as text, or "" if absent."""
    try:
        info = IptcImagePlugin.getiptcinfo(img)
    except Exception:
        info = None
    if not info:
        return ""
    val = info.get(record)
    if isinstance(val, (list, tuple)):
        val = val[0] if val else b""
    if isinstance(val, bytes):
        return val.decode("utf-8", "ignore").strip()
    return str(val).strip() if val else ""


def _xmp_keywords(xmp):
    """Read dc:subject (an rdf:Bag of keywords) from XMP as a list of strings.

    These are the keywords Lightroom, Bridge, digiKam, etc. write, so a photo
    keyworded in your editor arrives already tagged - the same "caption it in your
    editor and it just works" flow as titles/captions.
    """
    if not xmp:
        return []
    m = re.search(r"<dc:subject>\s*<rdf:Bag>(.*?)</rdf:Bag>", xmp, re.S)
    if not m:
        return []
    items = re.findall(r"<rdf:li[^>]*>(.*?)</rdf:li>", m.group(1), re.S)
    return [html.unescape(re.sub(r"<[^>]+>", "", it)).strip() for it in items]


def _iptc_keywords(img):
    """Read every IPTC Keywords (2, 25) dataset as a list of strings."""
    try:
        info = IptcImagePlugin.getiptcinfo(img)
    except Exception:
        info = None
    if not info:
        return []
    val = info.get((2, 25))
    if val is None:
        return []
    if not isinstance(val, (list, tuple)):
        val = [val]
    out = []
    for v in val:
        if isinstance(v, bytes):
            v = v.decode("utf-8", "ignore")
        v = str(v).strip()
        if v:
            out.append(v)
    return out


def _normalize_tags(tags):
    """Clean a tag list: coerce to str, strip, drop blanks, de-dup case-insensitively.

    Order is preserved (first spelling of a duplicate wins) so the site shows tags
    in the order you wrote them.
    """
    out, seen = [], set()
    for t in tags or []:
        t = str(t).strip()
        key = t.lower()
        if t and key not in seen:
            seen.add(key)
            out.append(t)
    return out


def _exif_text(exif, tag, utf16=False):
    """Read an EXIF tag as text. XP* tags are UTF-16LE byte blobs; the rest are plain strings."""
    if exif is None:
        return ""
    val = exif.get(tag)
    if not val:
        return ""
    if isinstance(val, bytes):
        enc = "utf-16-le" if utf16 else "utf-8"
        return val.decode(enc, "ignore").replace("\x00", "").strip()
    return str(val).strip()


def _num(val):
    """Coerce an EXIF value (int, float, or Pillow rational) to float, or None."""
    if val is None:
        return None
    try:
        return float(val)
    except (TypeError, ValueError, ZeroDivisionError):
        return None


def _named_ifd(exif, ifd_id):
    """Return a sub-IFD as a {tag-name: value} dict, or {} if it can't be read."""
    if exif is None:
        return {}
    try:
        raw = exif.get_ifd(ifd_id)
    except Exception:
        return {}
    return {TAGS.get(k, k): v for k, v in (raw or {}).items()}


def _camera(exif):
    """A single human camera name from Make + Model, without duplicating the brand."""
    make = _exif_text(exif, EXIF_MAKE)
    model = _exif_text(exif, EXIF_MODEL)
    if model and make and not model.lower().startswith(make.lower()):
        return f"{make} {model}"
    return model or make


def _fmt_shutter(exposure):
    """0.004 -> `1/250 s`; 2.0 -> `2 s`; 1.3 -> `1.3 s`."""
    v = _num(exposure)
    if v is None or v <= 0:
        return ""
    if v >= 1:
        return f"{v:.0f} s" if v == int(v) else f"{v:.1f} s"
    return f"1/{round(1 / v)} s"


def _fmt_datetime(raw):
    """`2022:09:22 20:13:41` -> `Sep 22, 2022 · 8:13 PM` (portable, no %-I)."""
    raw = (raw or "").strip()
    if not raw:
        return ""
    for fmt in ("%Y:%m:%d %H:%M:%S", "%Y:%m:%d %H:%M"):
        try:
            d = datetime.datetime.strptime(raw, fmt)
        except ValueError:
            continue
        hour = d.hour % 12 or 12
        ampm = "AM" if d.hour < 12 else "PM"
        return f"{d.strftime('%b')} {d.day}, {d.year} · {hour}:{d.minute:02d} {ampm}"
    return ""


def _iso_datetime(raw):
    """`2022:09:22 20:13:41` -> `2022-09-22T20:13:41`.

    A machine-sortable, JS-parsable version of the same capture time
    `_fmt_datetime` renders for display. Used to seed a photo's gallery date when
    it has EXIF; "" when there's no capture date, so we fall back to file time.
    """
    raw = (raw or "").strip()
    if not raw:
        return ""
    for fmt in ("%Y:%m:%d %H:%M:%S", "%Y:%m:%d %H:%M"):
        try:
            d = datetime.datetime.strptime(raw, fmt)
        except ValueError:
            continue
        return d.strftime("%Y-%m-%dT%H:%M:%S")
    return ""


def _file_mtime_iso(path):
    """A file's last-modified time as `2026-07-10T14:33:58`, or "" if unreadable.

    The fallback ordering key for photos with no EXIF capture date (edited
    exports usually have it stripped): a freshly added/edited file is newer than
    the rest, so it sorts to the top.
    """
    try:
        ts = os.path.getmtime(path)
    except OSError:
        return ""
    return datetime.datetime.fromtimestamp(ts).strftime("%Y-%m-%dT%H:%M:%S")


def _gps_decimal(coord, ref):
    """A (deg, min, sec) tuple plus a N/S/E/W ref -> signed decimal degrees, or None."""
    try:
        d, m, s = (_num(x) or 0.0 for x in coord)
    except (TypeError, ValueError):
        return None
    dec = d + m / 60.0 + s / 3600.0
    if str(ref).upper() in ("S", "W"):
        dec = -dec
    return dec


def _read_location(exif):
    """Turn the GPS IFD into a display string + a map link, or None if there's no fix."""
    raw = {}
    try:
        raw = exif.get_ifd(GPS_IFD) if exif is not None else {}
    except Exception:
        raw = {}
    if not raw:
        return None
    g = {GPSTAGS.get(k, k): v for k, v in raw.items()}
    lat = _gps_decimal(g.get("GPSLatitude"), g.get("GPSLatitudeRef"))
    lon = _gps_decimal(g.get("GPSLongitude"), g.get("GPSLongitudeRef"))
    if lat is None or lon is None:
        return None
    ns = "N" if lat >= 0 else "S"
    ew = "E" if lon >= 0 else "W"
    return {
        "text": f"{abs(lat):.4f}°{ns}, {abs(lon):.4f}°{ew}",
        "url": f"https://www.openstreetmap.org/?mlat={lat:.5f}&mlon={lon:.5f}#map=13/{lat:.5f}/{lon:.5f}",
    }


def read_exif_meta(exif, width, height):
    """Build the shot-settings dict shown beside the photo in the lightbox.

    Only keys with a real value are included, so stripped exports simply show
    less. Dimensions are always present because they come from the pixels, not
    the metadata.
    """
    sub = _named_ifd(exif, EXIF_SUB_IFD)
    meta = {}

    def put(key, value):
        if value:
            meta[key] = value

    put("camera", _camera(exif))
    put("lens", str(sub.get("LensModel", "")).strip())
    put("taken", _fmt_datetime(
        str(sub.get("DateTimeOriginal", "")).strip()
        or _exif_text(exif, EXIF_DATETIME_ORIGINAL)
        or _exif_text(exif, EXIF_DATETIME)
    ))

    aperture = _num(sub.get("FNumber"))
    put("aperture", f"f/{aperture:g}" if aperture else "")
    put("shutter", _fmt_shutter(sub.get("ExposureTime")))

    iso = sub.get("ISOSpeedRatings")
    if isinstance(iso, (list, tuple)):
        iso = iso[0] if iso else None
    iso = _num(iso)
    put("iso", f"ISO {int(iso)}" if iso else "")

    focal = _num(sub.get("FocalLength"))
    put("focal", f"{focal:g} mm" if focal else "")

    bias = _num(sub.get("ExposureBiasValue"))
    if bias is not None:
        put("exposure", "0 EV" if bias == 0 else f"{bias:+g} EV")

    brightness = _num(sub.get("BrightnessValue"))
    if brightness is not None:
        put("brightness", f"{brightness:.1f} EV")

    if width and height:
        put("dimensions", f"{width} × {height}")

    location = _read_location(exif)
    if location:
        meta["location"] = location

    return meta


def _crop_factor(exif, sub, focal):
    """This shot's crop factor, and how it was arrived at.

    Returns (crop, provenance). Provenance is surfaced in the UI so a derived
    number is never mistaken for a measured one.
    """
    eq = _num(sub.get("FocalLengthIn35mmFilm"))
    if eq and focal:
        # Exact, and specific to the lens that took this frame.
        return eq / focal, "measured"

    camera = _camera(exif).strip().lower()
    if camera in CROP_FACTORS:
        return CROP_FACTORS[camera], "model"

    return 1.0, "assumed"


def read_optics(exif):
    """The numbers the optics readout needs to recompute this frame, or None.

    Distinct from read_exif_meta, which formats EXIF for *display*: this is the
    machine-readable physics - focal length, f-number, exposure time, ISO and the
    sensor geometry every depth-of-field and diffraction result depends on. Only
    returned when a photo carries enough EXIF to be worth simulating (a focal
    length and an f-number at minimum).
    """
    sub = _named_ifd(exif, EXIF_SUB_IFD)
    focal = _num(sub.get("FocalLength"))
    fnum = _num(sub.get("FNumber"))
    if not focal or not fnum:
        return None

    crop, provenance = _crop_factor(exif, sub, focal)

    iso = sub.get("ISOSpeedRatings")
    if isinstance(iso, (list, tuple)):
        iso = iso[0] if iso else None
    iso = _num(iso)

    optics = {
        "f": round(focal, 2),
        "fnum": round(fnum, 2),
        # Crop factor and everything that follows from it. A 6.86 mm phone lens and
        # a 45 mm APS-C lens are only comparable through these.
        "crop": round(crop, 3),
        "fEq": round(focal * crop),
        "sensorW": round(FULL_FRAME_W / crop, 2),
        "coc": round(FULL_FRAME_COC / crop, 4),
        "sensor": provenance,
    }
    exposure = _num(sub.get("ExposureTime"))
    if exposure:
        optics["shutter"] = exposure
    if iso:
        optics["iso"] = int(iso)
    return optics


def _human_size(nbytes):
    """1234567 -> `1.2 MB`; 5000 -> `4.9 KB`."""
    if nbytes >= 1024 * 1024:
        return f"{nbytes / 1024 / 1024:.1f} MB"
    if nbytes >= 1024:
        return f"{nbytes / 1024:.0f} KB"
    return f"{nbytes} B"


def read_downloads(stem, gallery_href, gallery_path, gallery_w, gallery_h):
    """List the downloadable sizes of a photo, smallest first.

    Prefers a ladder of pre-sized JPEGs in images/downloads/<stem>/ if you have
    put one there. When there is no ladder, falls back to the single gallery
    image so downloads keep working - the site treats the last (largest) entry as
    the default full-resolution download.
    """
    folder = os.path.join(IMAGES_DIR, DOWNLOADS_SUBDIR, stem)
    variants = []
    if os.path.isdir(folder):
        for fname in sorted(os.listdir(folder)):
            if os.path.splitext(fname)[1].lower() not in EXTENSIONS:
                continue
            fpath = os.path.join(folder, fname)
            try:
                with Image.open(fpath) as vimg:
                    w, h = ImageOps.exif_transpose(vimg).size
            except Exception:
                continue
            key = os.path.splitext(fname)[0].lower()
            variants.append({
                "label": DOWNLOAD_LABELS.get(key, key.upper()),
                "href": f"{IMAGES_DIR}/{DOWNLOADS_SUBDIR}/{stem}/{fname}",
                "w": w, "h": h,
                "size": _human_size(os.path.getsize(fpath)),
                "_edge": max(w, h),
            })
        variants.sort(key=lambda v: v["_edge"])

    if not variants:
        try:
            nbytes = os.path.getsize(gallery_path)
        except OSError:
            nbytes = 0
        variants = [{
            "label": "Original", "href": gallery_href,
            "w": gallery_w, "h": gallery_h,
            "size": _human_size(nbytes), "_edge": max(gallery_w, gallery_h),
        }]

    for v in variants:
        del v["_edge"]
    return variants


def _thumb_exif(exif):
    """A minimal EXIF blob carrying just Artist + Copyright, or None if neither is set.

    Thumbnails are re-encodes, and re-encoding strips everything the original
    carried. But the tiles are the most-copied asset on the site, so it is worth
    carrying the plain attribution across: it is the cheapest provenance layer
    there is and costs well under a kilobyte. Anything in downloads/ is left
    exactly as you put it there.
    """
    if exif is None:
        return None
    artist = _exif_text(exif, EXIF_ARTIST)
    copyright_ = _exif_text(exif, EXIF_COPYRIGHT)
    if not artist and not copyright_:
        return None
    out = Image.Exif()
    if artist:
        out[EXIF_ARTIST] = artist
    if copyright_:
        out[EXIF_COPYRIGHT] = copyright_
    return out.tobytes()


def build_thumbs(path, filename, width, height, exif):
    """Render the gallery thumbnail ladder for one photo; return its srcset entries.

    Returns [{"href": ..., "w": ...}, ...] smallest first - one per THUMB_WIDTHS
    tier narrower than the original, or a single native-width thumb when the photo
    is smaller than every tier. Each entry's `w` is the thumbnail's true pixel
    width, which is what the browser matches against `sizes`.

    Existing thumbs newer than their source are reused, so a normal CI run that
    adds one photo only encodes that photo.
    """
    if not width or not height:
        return []

    stem = os.path.splitext(filename)[0]
    folder = os.path.join(IMAGES_DIR, THUMBS_SUBDIR)
    os.makedirs(folder, exist_ok=True)

    tiers = [w for w in THUMB_WIDTHS if w < width] or [width]
    try:
        src_mtime = os.path.getmtime(path)
    except OSError:
        src_mtime = 0

    entries, todo = [], []
    for tier in tiers:
        dst = os.path.join(folder, f"{stem}-{tier}.webp")
        entries.append({"href": f"{IMAGES_DIR}/{THUMBS_SUBDIR}/{stem}-{tier}.webp",
                        "w": tier})
        # Reuse a thumb that's already at least as new as the photo it came from.
        try:
            if os.path.getmtime(dst) >= src_mtime:
                continue
        except OSError:
            pass
        todo.append((tier, dst))

    if not todo:
        return entries

    try:
        with Image.open(path) as raw:
            base = ImageOps.exif_transpose(raw).convert("RGB")
            tags = _thumb_exif(exif)
            for tier, dst in todo:
                # Resize to an exact width (not thumbnail()'s max-edge box) so a
                # portrait photo still lands at the tier's width - that's the
                # number `sizes` is compared against.
                h = max(1, round(base.height * tier / base.width))
                im = base.resize((tier, h), Image.LANCZOS)
                im.save(dst, "WEBP", quality=THUMB_QUALITY, method=6,
                        **({"exif": tags} if tags else {}))
                print(f"    - thumb {os.path.basename(dst)} ({tier}x{h})")
    except Exception as exc:
        print(f"  ! thumbnails failed for {filename}: {exc}", file=sys.stderr)
        return []

    return entries


def prune_thumbs(keep_hrefs):
    """Delete thumbnails that no longer belong to any photo in the gallery.

    Removing a photo from images/ should leave nothing behind - otherwise the
    thumbs pile up in the repo forever, which defeats the point of generating
    small ones. `keep_hrefs` is every thumb href the fresh build just emitted.
    """
    folder = os.path.join(IMAGES_DIR, THUMBS_SUBDIR)
    if not os.path.isdir(folder):
        return 0
    keep = {os.path.normpath(h) for h in keep_hrefs}
    removed = 0
    for fname in sorted(os.listdir(folder)):
        path = os.path.normpath(os.path.join(folder, fname))
        if path in keep:
            continue
        try:
            os.remove(path)
            removed += 1
            print(f"  - dropped stale thumb {fname}")
        except OSError as exc:
            print(f"  ! could not remove {fname}: {exc}", file=sys.stderr)
    return removed


def _accent_color(img):
    """A representative colour for a photo, as `#rrggbb` - used to tint its tags.

    Quantizes a downscaled copy to a handful of colours and picks the one that
    best balances "how much of the frame it covers" against "how vivid it is", so
    a photo's tag chips echo its dominant hue rather than a muddy average. The
    result is normalized into a mid-light, saturated range so the tint stays
    legible whether the photo is nearly black or blown-out.
    """
    try:
        im = ImageOps.exif_transpose(img).convert("RGB")
    except Exception:
        return None
    im.thumbnail((64, 64))
    try:
        q = im.quantize(colors=6, method=Image.Quantize.FASTOCTREE)
    except Exception:
        return None
    palette = q.getpalette() or []
    counts = q.getcolors() or []          # [(pixel_count, palette_index), ...]
    if not palette or not counts:
        return None

    def rgb(idx):
        return tuple(palette[idx * 3:idx * 3 + 3])

    def vividness(c):
        r, g, b = (x / 255 for x in c)
        _, l, s = colorsys.rgb_to_hls(r, g, b)
        return s * (1 - abs(l - 0.5) * 1.2)   # penalize near-black / near-white / grey

    # Prefer a frequent colour, but nudge toward vivid ones so a large dark
    # background doesn't always win.
    best = max(counts, key=lambda ci: (ci[0] ** 0.5) * (0.15 + vividness(rgb(ci[1]))))
    r, g, b = (x / 255 for x in rgb(best[1]))
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    l = min(0.68, max(0.52, l))
    s = min(0.9, max(0.5, s))
    r, g, b = colorsys.hls_to_rgb(h, l, s)
    return "#%02x%02x%02x" % (round(r * 255), round(g * 255), round(b * 255))


def read_photo(path, filename, overrides=None):
    """Return a gallery entry dict for one image, or None if it can't be opened.

    A captions.json entry for this filename overrides the title/detail/tags (an
    empty string blanks the caption; an empty list clears the tags), so you can
    caption or tag photos without renaming or re-signing them.
    """
    try:
        img = Image.open(path)
    except Exception as exc:
        print(f"  ! skipping {filename}: {exc}", file=sys.stderr)
        return None

    with img:
        # Oriented dimensions: honour the EXIF orientation flag so portrait shots
        # from a phone report their upright width/height, not the stored ones.
        width, height = ImageOps.exif_transpose(img).size

        exif = None
        try:
            exif = img.getexif()
        except Exception:
            exif = None
        xmp = _raw_xmp(img)

        title = (
            _xmp_field(xmp, "dc:title")
            or _iptc_field(img, (2, 5))
            or _exif_text(exif, EXIF_XP_TITLE, utf16=True)
            or title_from_filename(filename)
        )
        caption = (
            _xmp_field(xmp, "dc:description")
            or _iptc_field(img, (2, 120))
            or _exif_text(exif, EXIF_IMAGE_DESCRIPTION)
        )
        # Tags default to the photo's embedded keywords; captions.json can override.
        tags = _normalize_tags(_xmp_keywords(xmp) or _iptc_keywords(img))
        # Representative colour, used by the site to tint this photo's tag chips.
        accent = _accent_color(img)
        meta = read_exif_meta(exif, width, height)
        # The same EXIF as numbers, for the optics simulation to recompute from.
        optics = read_optics(exif)
        # Ordering uses the real shot time when there is one, else the file's
        # stored timestamp - the same value read_exif_meta formats for display.
        sub = _named_ifd(exif, EXIF_SUB_IFD)
        taken = (
            str(sub.get("DateTimeOriginal", "")).strip()
            or _exif_text(exif, EXIF_DATETIME_ORIGINAL)
            or _exif_text(exif, EXIF_DATETIME)
        )

    ov = (overrides or {}).get(filename, {})
    if "title" in ov:
        title = ov["title"]
    if "detail" in ov:
        caption = ov["detail"]
    if "tags" in ov:
        tags = _normalize_tags(ov["tags"])

    gcd = _gcd(width, height) or 1
    image_href = f"{IMAGES_DIR}/{filename}"
    stem = os.path.splitext(filename)[0]
    downloads = read_downloads(stem, image_href, path, width, height)
    thumbs = build_thumbs(path, filename, width, height, exif)
    # "Dimensions" should describe the actual photo, not the scaled-down preview -
    # so report the largest downloadable size (full-res when there's a ladder;
    # the gallery size otherwise).
    largest = downloads[-1]
    meta["dimensions"] = f"{largest['w']} × {largest['h']}"

    entry = {
        "image": image_href,
        "title": title,
        "detail": caption,
        "tags": tags,
        "accent": accent or "",
        "aspect": f"{width // gcd} / {height // gcd}",
        "meta": meta,
        # The shot's physics, for the optics readout to recompute from. None when
        # the photo carries too little EXIF to simulate.
        "optics": optics,
        # What the grid tiles load. `image` stays the full-size frame for the
        # lightbox; the tiles must use these instead.
        "thumbs": thumbs,
        "downloads": downloads,
        # Ordering scratch fields, stripped before output. `_seed` is the date to
        # use when this photo isn't in photo_dates.json yet: its EXIF capture date
        # if any, else its file-modified time.
        "_name": filename,
        "_seed": _iso_datetime(taken) or _file_mtime_iso(path),
    }
    # Photos with no usable EXIF simply don't offer the optics readout.
    if not entry["optics"]:
        del entry["optics"]
    # `accent` only feeds the tag chips, so it rides along with the tags: keep both
    # for tagged photos, and keep untagged photos lean (no "tags": [], no accent).
    if not entry["tags"]:
        del entry["tags"]
        del entry["accent"]
    elif not entry["accent"]:
        del entry["accent"]
    return entry


def _gcd(a, b):
    while b:
        a, b = b, a % b
    return a


def _load_dates():
    """Read photo_dates.json (filename -> ISO date), or {} if it isn't there yet."""
    if not os.path.exists(DATES_FILE):
        return {}
    try:
        with open(DATES_FILE, encoding="utf-8") as fh:
            data = json.load(fh)
        return {k: str(v) for k, v in data.items()} if isinstance(data, dict) else {}
    except Exception as exc:
        print(f"  ! ignoring {DATES_FILE}: {exc}", file=sys.stderr)
        return {}


def _save_dates(dates):
    """Write photo_dates.json newest-first (so it reads like the gallery)."""
    ordered = dict(sorted(dates.items(), key=lambda kv: (kv[1], kv[0]), reverse=True))
    with open(DATES_FILE, "w", encoding="utf-8") as fh:
        json.dump(ordered, fh, indent=2, ensure_ascii=False)
        fh.write("\n")


def main():
    if not os.path.isdir(IMAGES_DIR):
        print(f"No {IMAGES_DIR}/ folder yet - writing an empty gallery.")
        files = []
    else:
        files = sorted(
            f for f in os.listdir(IMAGES_DIR)
            if os.path.splitext(f)[1].lower() in EXTENSIONS
        )

    overrides = {}
    if os.path.exists("captions.json"):
        try:
            with open("captions.json", encoding="utf-8") as fh:
                overrides = json.load(fh)
        except Exception as exc:
            print(f"  ! ignoring captions.json: {exc}", file=sys.stderr)

    photos = []
    for filename in files:
        entry = read_photo(os.path.join(IMAGES_DIR, filename), filename, overrides)
        if entry:
            photos.append(entry)
            print(f"  + {filename}  ->  {entry['title']!r} ({entry['aspect']})")

    # Drop thumbnails left behind by photos that are no longer in images/.
    prune_thumbs([t["href"] for p in photos for t in p.get("thumbs", [])])

    # Resolve each photo's gallery date from photo_dates.json, stamping any photo
    # not seen before (with its EXIF/file seed) and dropping entries whose photo
    # is gone. Writing it back keeps the order stable across future builds - CI
    # and fresh checkouts reset file timestamps, so we can't recompute them.
    dates = _load_dates()
    resolved = {}
    for p in photos:
        name = p["_name"]
        ts = dates.get(name) or p["_seed"]
        resolved[name] = ts
        p["sortTs"] = ts
    if resolved != dates:
        _save_dates(resolved)
        print(f"  ~ updated {DATES_FILE} ({len(resolved)} entr{'y' if len(resolved) == 1 else 'ies'})")

    # Newest first: by gallery date, then filename, both descending.
    photos.sort(key=lambda p: (p["sortTs"], p["_name"]), reverse=True)
    for p in photos:
        del p["_name"]
        del p["_seed"]

    body = json.dumps(photos, indent=2, ensure_ascii=False)
    contents = (
        "// AUTO-GENERATED by build_photos.py - do not edit by hand.\n"
        "// Titles and captions come from each photo's embedded metadata;\n"
        "// to change one, edit the photo's Title/Caption in your photo editor and re-export.\n"
        "// `sortTs` (gallery order, newest first) is kept in photo_dates.json.\n"
        f"window.PHOTOS = {body};\n"
    )
    with open(OUTPUT_FILE, "w", encoding="utf-8") as fh:
        fh.write(contents)

    print(f"\nWrote {OUTPUT_FILE} with {len(photos)} photo(s).")


if __name__ == "__main__":
    main()
