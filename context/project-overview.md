# Project overview

## What this is
A single-page portfolio for Yohana Frias (exhibition designer, National Museum of the Philippines;
MA Heritage & Exhibition Design, Edinburgh Napier; British Museum ITP fellow).
v1 is a faithful clone of her Wix site, moved to Netlify. v2+ follows `upgrade-spec.md`.

## Page structure (top → bottom)
| Section | Component | Anchor id |
|---|---|---|
| Header bar (signature + name) | `sections/Hero.tsx` → `SiteHeader` | — |
| Hero video, intro, "Let's make exhibitions." | `sections/Hero.tsx` → `Hero` | `introduction` |
| About Me (photo, buttons, bio, "Designer not Artist" callout) | `sections/About.tsx` | — |
| Exhibition Design strip, floor plans + concepts (3D carousels), "Work from Home?" callout, recent exhibitions slideshow | `sections/ExhibitionDesign.tsx` | `exhibition-design` |
| Media Production strip, "Bilingual Layouts" callout, design & layout slideshows, video playlist, photography strip | `sections/MediaProduction.tsx` | `media-production` |
| Talks & Workshops (10 slide cards, hover = host + outline), "From Concept to Gallery" callout | `sections/Talks.tsx` | `talks-workshops` |
| Blogs & Articles (6 cards → external posts) | `sections/Blogs.tsx` | `blogs-articles` |
| Case Study (MA dissertation, request-a-copy mailto) | `sections/CaseStudy.tsx` | `case-study` |
| Contact footer (email, Instagram, legal) | `sections/Contact.tsx` | `contact` |
| Right-side dot nav | `ui/DotNav.tsx` | — |

## Architecture
- Vite + React 19 + TypeScript (strict), CSS Modules + `src/styles/tokens.css` variables.
- `src/content/site.json`: all copy and media refs, typed by `src/content/types.ts`.
- `src/content/media.json`: generated manifest (dimensions, widths, blur placeholder) per media URI.
- `public/media/`: generated WebP at 640/1280/1920/2400 widths; `public/media/video/`: muted 540p background loops + posters.
- `public/docs/yohana-frias-cv.pdf`: CV (was a Wix file link).
- UI primitives in `src/components/ui/`: Img, BgVideo, Callout, Button, Lightbox, Carousel3D, Slideshow,
  VideoPlaylist, PhotoStrip, StripHeader, TornEdge, DotNav, icons.

## Migration tooling (`scripts/`)
1. `extract-wix.mjs`: renders Wix in Playwright and saves `page.html`, `structure.json`, `wix-page.json` and reference screenshots to `scripts/out/`.
2. `extract-extra.mjs`: carousel iframes, background images, video URLs.
3. `build-content.mjs`: Wix page JSON → `src/content/site.json` (one-off; edit site.json directly now).
4. `fetch-assets.mjs`: downloads and optimises media, and writes `media.json`. Re-run after adding media URIs.
5. `check-site.mjs`, `shoot-viewport.mjs`: QA.

## Known content issues inherited from Wix (ask Yohana)
- 2 images return 403 on Wix itself (Iceland basalt columns photo, "Hibla … goes to Japan!" blog image). They are skipped.
- "From Philippines to Scotland" blog card has no link on Wix.
- The "Design Development Portfolio" button under *recent exhibitions* links to the Napier profile, not the Drive portfolio (Wix data).
- The Wix site has no real mobile layout. This build adds responsive stacking.
