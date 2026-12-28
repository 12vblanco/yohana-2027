---
name: visual-diff
description: Compare the Yohana Frias site visually against a reference (the original Wix site, the live Netlify site, or a previous deploy) using scrolling Playwright screenshots. Use after layout/style changes, before merging a branch, or when asked "does it still look right".
---

# Visual diff

## Steps
1. Build and serve the candidate: `npm run build && npm run preview` (port 4173), in the background.
2. Capture both sides at the same viewport:
   ```
   node scripts/shoot-viewport.mjs http://localhost:4173 scripts/out/vp-local 1440 900
   node scripts/shoot-viewport.mjs <reference-url> scripts/out/vp-ref 1440 900
   ```
   Reference is usually the production Netlify URL. Use https://yohanarosalesfrias.wixsite.com/yohanafrias for clone fidelity.
   Repeat at `390 844` for mobile.
3. Read the matching `vNN.jpg` pairs and compare: section order, text, colours, spacing, missing images, overlaps.
   Scroll positions drift when section heights differ, so match by content, not by index.
4. Report the differences as a short list (section → issue → likely file).

## Notes
- Background videos and slideshows change between captures, so ignore frame differences inside them.
- `scripts/out/` is gitignored. Screenshots never get committed.
