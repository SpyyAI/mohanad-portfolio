# Project media

Drop your screenshots and demo clips here, then reference them from
`data/content.ts` on the matching project's `media` field.

## How to add media to a project

1. Put a file in this folder, e.g. `lesionlens.png` or `lesionlens.mp4`.
2. In `data/content.ts`, add a `media` field to that project:

```ts
// A screenshot:
media: { type: "image", src: "/projects/lesionlens.png", alt: "LesionLens dashboard" },

// A demo video (plays muted on hover; sound + controls in the lightbox):
media: {
  type: "video",
  src: "/projects/lesionlens.mp4",
  poster: "/projects/lesionlens-poster.jpg", // still frame shown when idle
  alt: "LesionLens detection demo",
},
```

Paths are relative to `/public`, so a file at `public/projects/lesionlens.png`
is referenced as `/projects/lesionlens.png`.

Omit the `media` field entirely for a text-only card — it renders exactly as before.

## Recommended specs

- **Images:** 16:9, ~1280×720 up to 1920×1080, PNG or JPG. Compress before committing.
- **Videos:** MP4 (H.264), muted-friendly, short (5–20s) loops, ≤ ~1080p. A `poster`
  image is strongly recommended so the card shows a clean still before hover.
- Aim to keep each file small (a few MB) for fast loads.

## Compressing a video

If `ffmpeg` is installed, this keeps full length, caps at 1080p, and generates
a poster frame — used for all the videos currently in this folder:

```bash
ffmpeg -i "source.mp4" \
  -vf "scale='min(1920,iw)':'min(1080,ih)':force_original_aspect_ratio=decrease" \
  -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p \
  -c:a aac -b:a 128k -movflags +faststart \
  "public/projects/name.mp4"

ffmpeg -ss 00:00:01 -i "public/projects/name.mp4" -frames:v 1 -q:v 3 "public/projects/name-poster.jpg"
```

## Note

`placeholder.svg` is a generic "add a demo" fallback graphic — not currently
wired to any project. Use it as a starting `media.src` for a new project
before you have a real screenshot or clip.
