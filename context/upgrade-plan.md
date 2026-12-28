# Project Plan: Yohana Frias Portfolio Website

> Companion to `project-spec.md` (v0.1 draft). The spec defines *what* we're building; this plan defines *how and in what order*. Timeboxes are estimates for part-time freelance work alongside other clients; adjust once Phase 0 is done.

---

## Guiding rules

1. Content before code. No gallery gets built until its content exists. The critical path runs through Yohana, not the editor.
2. One feature, one branch, one Claude Code session. Summarise and `/clear` at the end of each session (per course workflow).
3. Riskiest things first. The 360 room and one flagship scrollytelling chapter get prototyped before anything else is polished.
4. The fallback (linear/reduced-motion mode) is built alongside, never after.
5. Every phase ends with something Yohana can see and react to.

---

## Phase 0 — Alignment & Content Kickoff

**Goal:** Yohana signs off on the concept and starts supplying content.

- [ ] Share the Threshold demo (Netlify Drop link) with framing message
- [ ] Walk her through `project-spec.md`; capture corrections
- [ ] Resolve open decisions with her:
  - Room visual direction (photographic / illustrated / abstract)
  - Which 3–4 projects are flagships, and which goes first
  - Bilingual motif wording; tone of voice
  - Domain name preference
- [ ] Hand her the **content inventory checklist** (from spec §4) as a shared doc she can fill in progressively
- [ ] She asks NMP about publishing floor plans / internal material (start now, it's slow)
- [ ] Agree the mobile strategy (recommendation: designed door-menu on mobile, full 360 on desktop)

**Exit criteria:** spec updated to v1.0, flagship #1 chosen, first batch of photos received.

## Phase 1 — Project Foundation

**Goal:** repo and AI context set up per the course workflow. ~1 session.

- [ ] Bootstrap manually: `npm create vite@latest` (React + TS), install GSAP, Lenis, three, @react-three/fiber, @react-three/drei
- [ ] Repo on GitHub, deploy pipeline to Netlify (preview deploys per branch)
- [ ] Run `/init`, then write `CLAUDE.md` pointing to context files
- [ ] Create `context/` folder:
  - `project-overview.md` (spec v1.0 run through AI formatting, with data models)
  - `coding-standards.md` (adapt reusable file: strict TS, no `any`, component conventions, GSAP patterns, styled-components or Tailwind decided here, once)
  - `ai-interaction.md` (reusable file)
  - `current-feature.md` (template with history)
- [ ] Define content schema as TS types + JSON files (`projects.json`, `talks.json`, `mapPoints.json`) with 1–2 real entries as proof
- [ ] `.claude/settings.json` project-scoped

**Deliverable:** deployed "hello Devstash-style" shell with routing skeleton and content types compiling.

## Phase 2 — Design System & Art Direction

**Goal:** the visual language locked before heavy build. ~2–3 sessions.

- [ ] Design tokens: palette (ink / paper / brass baseline from demo, refine with Yohana), type scale, spacing, motion values (durations, easings: "slow, weighted, curatorial")
- [ ] Exhibition-label component (title / date / medium / provenance) — the signature UI motif
- [ ] Global pieces: reduced-motion + calm mode switch, sound toggle stub, wayfinding nav for fallback mode
- [ ] One styled sample page reviewed with Yohana

**Deliverable:** living style tile page on the preview URL.

## Phase 3 — Risk Prototypes (in-repo)

**Goal:** prove the two hard things with real assets. ~3–4 sessions.

- [ ] **3a. The Threshold v2:** rebuild the demo room in R3F with the chosen visual direction, real assets, keyboard navigation of doors, mobile door-menu variant, performance pass (texture budget, lazy init)
- [ ] **3b. Flagship chapter #1:** one full scrollytelling case study (concept → floor plan → installation → opening) with real photos, GSAP ScrollTrigger pinning, LQIP image pipeline
- [ ] Measure: LCP on fallback route, FPS in room on a mid-range phone and laptop
- [ ] Review with Yohana; this is the go / adjust checkpoint for the whole concept

**Exit criteria:** both prototypes feel right and hit the performance budget (spec §8.5). If the room can't hit budget, invoke the cut line: 2D designed entrance for v1, room becomes v1.1.

## Phase 4 — Gallery Build-Out

**Goal:** all six galleries, built one per branch in this order (dependency and impact order):

- [ ] **Exhibitions** — remaining 2–3 flagship chapters + archive grid (largest, content-dependent)
- [ ] **The Designer** — about narrative, CV download, press kit
- [ ] **Media Design** — incl. bilingual panel interactive moment
- [ ] **The Map** — custom SVG PH + world maps, scroll-drawn arcs, typed pins, links into case studies
- [ ] **Sharing the Work** — talks timeline / programme cards, graduation-speech closing beat
- [ ] **Exit / Contact** — form (format decided in Phase 2), Netlify Forms + spam protection, direct links

Each gallery ships to the preview URL and gets a quick Yohana review before the next starts.

## Phase 5 — Hardening

**Goal:** production quality. ~2–3 sessions.

- [ ] Accessibility pass: keyboard flow end-to-end, screen-reader landmarks, focus states, contrast, full audit of calm/linear mode
- [ ] Performance pass: image formats (AVIF/WebP + srcset), code-splitting per gallery, preloading strategy, Lighthouse on throttled mobile
- [ ] SEO: prerender/meta per gallery, OG images, sitemap
- [ ] Vitest unit tests for content loaders, map data derivation, and utility logic; manual test script for the interactive paths
- [ ] Cross-browser/device sweep (Safari iOS is the usual GSAP/3D troublemaker)
- [ ] Codebase review session: security, dead code, duplication (per course periodic-review practice)

## Phase 6 — Launch

- [ ] Domain purchased and connected, HTTPS, redirects from Wix site if possible
- [ ] Final content proofread by Yohana (names, dates, credits, permissions confirmed)
- [ ] Privacy-friendly analytics
- [ ] Production deploy, post-deploy test of every door, form submission test
- [ ] Update her LinkedIn / Contra / ITP bios to the new URL
- [ ] Handover note for Yohana: how to request content updates (no CMS in v1)

## Post-launch (v1.1 candidates)

Ambient sound design, additional flagship chapters, room upgrade if it was cut, full Filipino translation, CMS if she updates often, case study of the build for Victor's own portfolio.

---

## Milestones summary

| # | Milestone | Depends on |
|---|-----------|------------|
| M0 | Concept sign-off + first content batch | Yohana |
| M1 | Repo + context files + deploy pipeline | M0 |
| M2 | Art direction locked | M0, M1 |
| M3 | Room v2 + flagship chapter #1 approved (go/adjust gate) | M2, content |
| M4 | All galleries on preview | M3, full content |
| M5 | Hardened release candidate | M4 |
| M6 | Live on her domain | M5 |

## Risk register (top 5)

| Risk | Mitigation |
|------|------------|
| Content trickles in slowly | Checklist handed over in Phase 0; build order follows content availability; never block on a single asset |
| NMP permission refusals reshape flagships | Ask in Phase 0; keep flagship list flexible until M3 |
| 360 room misses performance budget | Measured at M3 gate; pre-agreed cut line to 2D entrance |
| Scope creep ("can we also add…") | Spec §3 out-of-scope list; new ideas go to v1.1 list, not the build |
| Safari/iOS quirks late in build | Test on real iPhone from Phase 3 onward, not Phase 5 |

## Working agreements (Victor ↔ Yohana)

- Feedback turnaround target: 1 week per review checkpoint
- One consolidated feedback list per checkpoint, not drip-fed changes
- Content delivered to the shared checklist, originals at full resolution
- Anything not in the spec is a v1.1 conversation
