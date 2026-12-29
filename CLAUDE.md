# Project notes (dev only — do not include in the client handover)

Yohana Frias portfolio. A faithful Vite + React + TS rebuild of her Wix site
(https://yohanarosalesfrias.wixsite.com/yohanafrias), hosted on Netlify. Next phase:
upgrades from `context/upgrade-spec.md` + `context/upgrade-plan.md`. Workflow conventions: `CLAUDE-WORKFLOW.md`.

Read at session start: `context/current-feature.md` (status), `context/project-overview.md` (structure),
`context/coding-standards.md` (conventions).

## Stack and commands
- `npm run dev`: dev server. `npm run build`: validate content → tsc → vite build (must be green before commits).
- `npm run lint`: oxlint. `npm run validate`: content check only. `npm run test:content`: validator self-test.
- `npm run check:all`: lint + content test + build (run before every commit).
- `npm run preview` then `npm run check [url]`: Playwright smoke test (broken images, console errors, anchors,
  carousel lightbox, video embed). External links are only warned about.
- `npm run shots -- <url> <outDir> [w] [h]`: scrolling viewport screenshots (visual checks).
- `npm run assets:fetch`: Wix media → `public/media/*.webp` + `src/content/media.json`. `node scripts/add-image.mjs <files>`: new local images.
  `npm run assets:youtube`: YouTube poster frames → `public/media/youtube/` (rerun when a video is added).
- CSS module classes render as readable `component__class` names (`vite.config.ts`); sections carry `*-section` ids.
- Project skills: `add-content`, `optimize-media`, `visual-diff`, `deploy`, `new-section` (`.claude/skills/`).

## Git / deploy
- Remote `origin` = https://github.com/12vblanco/yohana-2027.git. **Victor pushes. Claude commits only when asked and never pushes.**
- **Never credit Claude as contributor**: no `Co-Authored-By` trailers or "Generated with" lines in commits/PRs (user decision 2026-12-28).
- Netlify imports the repo (Victor). `main` = production; branches/PRs = deploy previews. Loop: `CLAUDE-WORKFLOW.md` §8.

## Gotchas
- Node `fetch` to bmitpglobalnetwork.org / napier.ac.uk times out from this machine (curl works). Inquirer returns 403 to bots. The link check only warns.
- Wix originals for 2 images return 403 (broken on Wix too). They are listed in `KNOWN_MISSING` in `scripts/validate-content.mjs`.
- `sharp().composite().resize()` resizes before compositing, so render the composite to a buffer first.

## Content rules
- Source of truth = the Wix site (extracted 2026-12-28 to `src/content/site.json`). Text is reproduced verbatim,
  including her British spelling. Flag typos instead of fixing them.
- Talk titles were transcribed from the slide images (Wix had none). Picked by Claude, not yet confirmed.
- Not copied (licensed to Wix sites only): Wix stock media (`84770f_` page-background video, `0da768_` grid tile,
  `11062b_` icons) and the Wix torn-edge divider shape. They are recreated in CSS/SVG instead.

## Design tokens (`src/styles/tokens.css`). Taken from Wix computed styles, not yet approved by Yohana
- Yellow `--c-yellow #ddd92a`, ink `--c-ink #414141`, paper `--c-paper #e1e1e1`, navy page bg `--c-navy #05053d`.
- Type: Libre Baskerville (serif, self-hosted via @fontsource), Helvetica Neue stack (sans).
- 980px centred stage, yellow vertical rule at `--rule-x: 39px`.

## v1 clone
### Status (2026-12-28)
Built and QA'd locally (desktop + 390px mobile). Not pushed or deployed yet.
### Deviations from Wix (picked by Claude, not yet confirmed)
- Responsive layout added (Wix had desktop-only).
- 3D carousel / slideshow images open a lightbox with the Wix title + description (Wix showed no captions).
- Background videos re-encoded to 540p and lazy-played. YouTube loads only on click (youtube-nocookie).
- Added 2026-12-28 at Victor's request: animated signature logo, hero "watch video" modal, adaptive dot-nav colours
  (`data-nav-tone` per section), carousel drag + autoplay (concepts runs the opposite way), looping masonry photo
  strip, ripped-paper edges on the case study, talk cards at their image ratio with the Wix yellow hover panel.
- Added 2026-12-29 at Victor's request: callouts pop out of their tail corner when scrolled into view
  (`src/lib/useInView.ts`); hover swaps title → body in sequence instead of a simultaneous crossfade.
- 2026-12-29, Victor: hero background = `NEW-ASSETS/Showreel.mp4` (Victor's 13 s trim), burned-in "Let’s make exhibitions." text removed per frame with LaMa inpainting (title card blacked out), slowed to 80% + frame-blended to 30 fps (~16.2 s loop, `showreel-hero`).
- 2026-12-29, Victor: both "Design Development Portfolio" buttons point to the Drive folder (the one under *recent exhibitions* went to the Napier profile on Wix).
- 2026-12-29, Yohana's feedback round (22 items): hero "watch video" modal removed; no left yellow rules anywhere (About's column divider kept);
  Exhibition Design → Media Production = plain `--c-slate` background, no strip videos, Media Production heading hidden (still the nav anchor);
  aurora photo moved behind Talks + Blogs; About = plain `--c-paper` (ribbon pattern dropped); callouts turn `--c-ink` on hover;
  dot-nav labels always visible; videography spinner + yellow arrow hover; talk hover panel = card size (scrolls if long);
  blog cards get a yellow outline on hover; Instagram/LinkedIn icons shown unlinked while `meta.instagram`/`meta.linkedin` are empty.
### Open questions / offered, not done
- Nav labels still say "Exhibition Design" / "Media Production" (headings renamed/removed). Ask Yohana if they should change.
- "From Philippines to Scotland" blog card has no link on Wix.
- Two missing images need re-supplying from Yohana.
- Domain, analytics and the Netlify site name are undecided.

## What the user rejected (don't repeat)
- (none yet)

## Client merges
- (none yet)
