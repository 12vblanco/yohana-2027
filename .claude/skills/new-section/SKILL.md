---
name: new-section
description: Scaffold a new page section or gallery for the Yohana Frias site (component + CSS module + content type + site.json entry + nav anchor), following the project conventions. Use when adding a section, gallery, or major block, including the upgrade-phase galleries (Map, The Designer, etc.).
---

# New section

## Steps
1. **Content first.** Add a typed block to `src/content/types.ts` (`SiteContent`) and the matching data to
   `src/content/site.json`. No placeholder lorem: ask for real copy or leave a clearly marked TODO entry.
2. **Component.** Create `src/components/sections/<Name>.tsx` + `<Name>.module.css`:
   - `<section aria-labelledby="<anchor-id>">`, inner `<div className="stage …">`.
   - Headings: big yellow title = `font-size: var(--fs-title)`, sub-heading = `var(--fs-subtitle)`.
   - Yellow rule: `.inner::before { left: var(--rule-x); width: 3px; background: var(--c-yellow) }`.
   - Reuse UI primitives (`Img`, `Slideshow`, `Carousel3D`, `Callout`, `Button`, `Lightbox`) before writing new ones.
3. **Wire it.** Import into `src/App.tsx` in page order. If it belongs in the dot nav, add `{ id, label }` to
   `site.nav` and make sure an element with that `id` exists.
4. **Responsive.** Check 1440, 980 and 390 widths. Stack at ≤760px.
5. **Motion** (upgrade phase): GSAP/ScrollTrigger only inside a lazily imported module, with a reduced-motion fallback.
6. **Verify.** `npm run lint && npm run build`, then the `visual-diff` skill against production.
