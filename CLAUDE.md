# Project notes (dev only — do not include in the client handover)

Yohana Frias portfolio. A faithful Vite + React + TS rebuild of her Wix site
(https://yohanarosalesfrias.wixsite.com/yohanafrias), hosted on Netlify. Next phase:
upgrades from `context/upgrade-spec.md` + `context/upgrade-plan.md`. Workflow conventions: `CLAUDE-WORKFLOW.md`.

Read at session start: `context/current-feature.md` (status), `context/project-overview.md` (structure),
`context/coding-standards.md` (conventions).

## Stack and commands
- `npm run dev`: dev server. `npm run build`: validate content → tsc → `scripts/prerender.mjs` (client + SSR build, page
  prerendered into dist/index.html, canonical/OG/JSON-LD/robots/sitemap from `SITE_URL` or Netlify's `URL`). Must be green before commits.
- `npm run a11y [url]`: axe-core WCAG 2.2 AA audit at desktop + phone widths (run against `npm run preview`).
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
  blog cards get a yellow outline on hover; Instagram icon shown unlinked while `meta.instagram` is empty.
- 2026-12-29, Victor: phones (≤640px) get a burger button + full-screen section menu instead of the dot nav. Slideshow captions sit
  below the image on ≤760px. Talk cards show the image only on phones/touch
  (no host + outline panel); cards and callouts centred on phones; phone hero = headline then intro, centred over the video.
  Vertical rhythm (tokens.css): `--section-top/bottom` 6rem/2rem and `--sub-top/bottom` 4rem/2rem; phones 3rem/1rem and 2rem/1rem.
  Every section below the hero uses them (ripped edges and the About callout overlap keep their own offsets on top).
  Recent-exhibitions captions capped at 5 lines on phones (`--caption-lines`); full text in the lightbox.
- 2026-12-29, Victor: original backgrounds, soft light glows + film grain drawn in CSS (`.glow-bg` in global.css, colours set
  per section via `--glow-N` / `--glow-N-at` / `--grain`): About (gold/white on grey), Exhibition + Media (gold/indigo on
  `--c-slate`), Talks + Blogs (violet/blue/gold on `#0b0a26`). The aurora photo is no longer used.
- 2026-12-29: Hibla ng Lahing blog image re-supplied (`NEW-ASSETS/edited DSC_0203.jpg` → `local/hibla-ng-lahing-japan.jpg`). Body uses `overflow-x: clip` (with `hidden`, the 3D carousels widened the phone layout viewport to ~594px).
- 2026-12-29, Victor: About "I’ve spent {years} years" (from 1 Oct 2015) and footer "© {year}" are live tokens in site.json,
  driven by `src/lib/today.ts` (build date for the prerender, then the visitor's date; ticks at midnight).
- 2026-12-29, Victor: text selection/copy and native image dragging disabled site-wide (`user-select`/`-webkit-user-drag` in global.css, copy/cut/dragstart blocked in main.tsx).
- 2026-12-29, Victor (a11y + SEO pass): "Pause motion / Restart motion" text button, bottom-left of the hero only
  (`ui/MotionToggle.tsx`, state in `src/lib/motion.ts`: paused by default under prefers-reduced-motion, remembered in
  localStorage) stops videos, carousels, slideshows, photo strip. Two-tone focus ring; talk details + callouts readable by
  screen readers; captions only live-announce when not autoplaying; new-tab hints; `lang=en-GB`. Netlify SPA catch-all
  redirect removed (unknown paths now 404).
- 2026-12-29, Victor: CV button removed (and `public/docs/` PDF). Email is stored reversed + base64 (`meta.emailObfuscated`);
  mailto links get the real address only on hover/focus/tap (`src/lib/email.ts`); no plain address in HTML, JS or JSON-LD.
- 2026-12-29, Victor: Media Production has no top/bottom padding; the photo strip runs to the section edge as the break into Talks.
- 2026-12-29, Victor: callout tails sit opposite the bubble's side (right-hand bubble → tail left, left-hand → tail right).
  Tried overlapping every callout across its section edge like About's: rejected visually, reverted.
- 2026-12-29, Victor: open phone menu shows the animated signature + name bottom-left (replays on each open; `ui/Signature.tsx`
  shared with the header). About on ≤860px: photo and buttons share one width (the longest button's).
- 2026-12-29, Victor: LinkedIn icon removed; Instagram = https://www.instagram.com/yohanaworks/.
- 2027-01-01, Victor (security pass): enforced CSP + Permissions-Policy in `netlify.toml`. New third-party embeds, fonts or
  analytics need a CSP change there; editing the inline script in `index.html` needs a new hash (the build prints it).
  Unknown paths return 404 and go straight to the home page (`public/404.html`).
### Open questions / offered, not done
- Nav labels still say "Exhibition Design" / "Media Production" (headings renamed/removed). Ask Yohana if they should change.
- "From Philippines to Scotland" blog card has no link on Wix.
- One missing image still needs re-supplying from Yohana (`KNOWN_MISSING` in validate-content.mjs).
- Domain, analytics and the Netlify site name are undecided.

## What the user rejected (don't repeat)
- Callouts overlapping section edges (other than the About one over the hero), 2026-12-29.

## Client merges
- (none yet)
