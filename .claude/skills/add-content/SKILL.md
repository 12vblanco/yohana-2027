---
name: add-content
description: Add or edit portfolio content (exhibition, slideshow image, talk/workshop, blog/article, photo, YouTube video, about text) in the Yohana Frias site. Use when the user gives new text, images, links or videos to put on the site, or asks to change existing copy.
---

# Add or edit content

All copy and media references live in `src/content/site.json` (typed by `src/content/types.ts`).
Components render whatever is there, so content changes rarely touch components.

## Steps
1. Find the target list in `site.json`:
   - Exhibitions slideshow → `exhibitionDesign.recent.items`
   - Floor plans / concepts carousels → `exhibitionDesign.floorPlans.items` / `.concepts.items`
   - Design & layout slideshows → `mediaProduction.designLayout.galleries[0|1]`
   - Videos → `mediaProduction.videos.items` (`{ youtubeId, title }`)
   - Photos → `mediaProduction.photography.items` (`{ src, w, h, alt }`)
   - Talks → `talks.items` (`{ title, image, host, hostLabel, outline[] }`)
   - Articles → `blogs.items` (`{ src, w, h, title, description, href }`)
   - About text and buttons → `about`
2. New image files: run `node scripts/add-image.mjs <path...>`. It prints keys such as `local/my-photo.jpg`.
   Use that key as `src` / `image`, and set `w`/`h` from the printed size.
3. Write alt text and captions in Yohana's voice: first person, British spelling, the same tone as the existing entries.
4. If a new field is needed, add it to `types.ts` first, then the component.
5. Verify: `npm run build` (type-check catches shape errors), then `npm run dev` and look at the section.

## Rules
- Never hard-code copy in components.
- Do not reorder existing items unless asked. Order is Yohana's curation.
- External links open in a new tab automatically (`Button` / `Blogs` handle it).
- Ask before publishing NMP (National Museum of the Philippines) internal material. Permissions are an open question in the spec.
