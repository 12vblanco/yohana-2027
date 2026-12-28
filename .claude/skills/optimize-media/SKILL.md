---
name: optimize-media
description: Optimise images and videos for the Yohana Frias site (responsive WebP, size budget, background video encoding). Use when adding new image or video files, when Lighthouse flags image weight, or when re-syncing media from Wix.
---

# Optimise media

## Images
- New local files: `node scripts/add-image.mjs <files...>`. It writes WebP at 640/1280/1920 (+ original up to 2400)
  to `public/media/local-<slug>-<w>.webp`, registers the key in `src/content/media.json`, and warns over 400 KB per file.
- Wix-sourced files: `npm run assets:fetch` (idempotent, cached in `scripts/out/originals/`).
- Render with `<Img uri sizes>`. Always pass a realistic `sizes` so the browser picks the small file.
- Above-the-fold images only: `eager`.

## Background videos
Encode muted, 540p, H.264, faststart:
```
ffmpeg -i in.mp4 -an -vf scale=-2:540 -c:v libx264 -crf 30 -preset slow -movflags +faststart -pix_fmt yuv420p public/media/video/<id>.mp4
```
Poster: first frame as WebP (`<id>-poster.webp`, ≤1600px wide). Budget: about 3 MB per loop. Trim long clips to 20–30 s.

## Budgets
- Any single image file ≤ 400 KB; hero/LCP image ≤ 200 KB.
- Run Lighthouse (mobile) on the Netlify preview: Performance ≥ 90.

## Check
`npm run build && npm run preview`, then `npm run check` (fails on broken images).
