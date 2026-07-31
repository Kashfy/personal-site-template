# images/

Drop your photographs in here as `.jpg`, then run:

```bash
python3 build_photos.py
```

That reads every JPEG in this folder and writes:

- **`../photos.js`** — the gallery data the site loads: title, caption, tags,
  aspect ratio, an accent colour sampled from the frame, and the EXIF the optics
  simulation reads (focal length, aperture, shutter, ISO, sensor).
- **`thumbs/`** — a 400/800/1200/1600/2400 px WebP ladder per photo, so a phone
  never downloads a 6000 px frame.
- **`../photo_dates.json`** — a ledger freezing each photo's gallery date, so the
  ordering stays put even if a file's timestamp changes later.

Until there is at least one photo here, the gallery renders the placeholder tiles
in `profile.photos` (`script.js`) and everything still works.

## Before you commit anything

**Check your photos for GPS.** Phones and many cameras write the exact
coordinates of every shot into the file, and this site *uses* them: any geotagged
frame gets a pin on the rotating globe on the gallery tab, at about 10 metre
precision, with a link out to a map. Photographs taken at home, published with a
timestamp, will show where you live.

See what is in a file before you publish it:

```bash
python3 -c "from PIL import Image; print(Image.open('images/your-photo.jpg').getexif())"
```

To strip location while keeping the shot settings the optics simulation reads,
remove just the GPS block (`exiftool -gps:all= images/*.jpg`), or export from your
editor with location sharing turned off. If you would rather keep the pins, keep
them deliberately — the globe is a good thing to have when the frames are of
places rather than of home.

## Titles, captions and tags

`build_photos.py` takes a title from the filename and a caption from the EXIF
description if there is one. To write your own, open `tag_photos.html` from a
local server and edit them there — it saves a `captions.json` next to the site,
which overrides the generated text per filename and drives the gallery's tag
filter.

## downloads/

Optional. If you want the lightbox's download button to offer more than one size,
put pre-sized JPEGs in `downloads/<filename-without-extension>/`. With no folder
there, the download button serves the gallery image itself.
