# Coding standards

## TypeScript / React
- Strict TS, no `any`. Content types live in `src/content/types.ts`; extend them before using new fields.
- Function components only, named exports (except `App`). One component per file, co-located `*.module.css`.
- Components read from `site` (`src/content/index.ts`). No hard-coded copy in JSX.
- Keep components presentational. Shared behaviour goes in `src/lib/` hooks.

## Styling
- CSS Modules + design tokens (`src/styles/tokens.css`). Never hard-code a colour or font that has a token.
- Layout mirrors the Wix 980px "stage": use the global `.stage` class for centred content.
- The yellow vertical rule is a `::before` on the section's stage at `left: var(--rule-x)`.
- Mobile breakpoints: 760px (stack) and 640px (hide dot nav). Every new section must work at 390px.

## Media
- Content images: `<Img uri="ff0023_…" alt="…" sizes="…" />`. Always give a meaningful `alt` (empty only for decoration).
- Background video: `<BgVideo id="…" />`. It only loads when in view and honours reduced motion.
- New local image files: put them in `src/content/site.json` with a stable key and run the `optimize-media` skill.

## Motion and accessibility
- Respect `prefers-reduced-motion` (global CSS already shortens transitions; JS autoplay must check it).
- Everything interactive is a real `<button>`/`<a>`, keyboard reachable, with a visible focus ring.
- Hover-only content (callouts, talk outlines) must also show on focus and on touch (`@media (hover: none)`).

## Upgrades (GSAP / Lenis / R3F)
- Add the libraries only when the feature needs them, lazy-loaded (`React.lazy`/dynamic import) per section.
- Every animated feature needs a static fallback for reduced motion.

## Workflow
- One feature per branch → Netlify deploy preview → review → merge to `main`.
- Before committing: `npm run lint && npm run build`, then `npm run preview` + `npm run check`.
- Update `context/current-feature.md` at the start and end of each session.
