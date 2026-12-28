# Workflow: Yohana Frias site with Claude Code (dev only)

Adapted from the Rizal client-site workflow (Jul–Dec 2026). The goal is the same: every decision is written down once,
every session starts from the same context, and every change reaches Yohana the same way.

**What differs from Rizal:** Yohana does not get a code folder or repo access. She reviews **Netlify deploy previews**
and the live site. So the Rizal client-sync and handover-export procedures (A and B) are dormant here (§9). The
everyday procedure is the preview → review → production loop (§8).

**Rule of thumb:** if a decision would be lost when the chat is cleared, it goes into `CLAUDE.md` or memory the same
day, with the date, the reason, and who decided.

---

## 1. Context layers

| Layer | File | Read by Claude | Holds |
|---|---|---|---|
| 1. Global rules | `~/.claude/CLAUDE.md` | Every session | Reply style only (brief, actionables first) |
| 2. Project notes | `Yohana-2027/CLAUDE.md` | Every session | Commands, gotchas, content rules, tokens, feature status, rejected list, open questions |
| 2b. Context docs | `Yohana-2027/context/*.md` | Session start / when relevant | `current-feature.md` (status + history), `project-overview.md` (structure), `coding-standards.md`, `upgrade-spec.md` / `upgrade-plan.md` (roadmap) |
| 3. Memory | `~/.claude/projects/-Users-vbl-Desktop--WEBSITES-Yohana-Yohana-2027/memory/` | Index every session | Rules from corrections, settled procedures, external facts |
| 4. The repo | `src/`, `public/`, `scripts/` | When working | Code, content, validator, media tools, QA |

---

## 2. Folder layout

```
_WEBSITES/Yohana/
├── Yohana-2027/                    ← dev repo (git). All work happens here.
│   ├── CLAUDE.md, CLAUDE-WORKFLOW.md, context/   ← dev-only notes
│   ├── .claude/skills/             ← project skills (add-content, optimize-media, visual-diff, deploy, new-section)
│   ├── .claude/settings.local.json ← pre-approved safe commands (gitignored)
│   ├── NEW-ASSETS/                 ← raw deliveries from Yohana, untouched (gitignored)
│   ├── prepared/                   ← web-ready encodes not used yet (gitignored)
│   ├── scripts/                    ← dev tools: Wix extraction, media pipeline, validator, QA
│   │   └── out/                    ← extraction cache: Wix dumps, originals, screenshots (gitignored)
│   ├── src/content/site.json       ← ALL copy + media refs (source of truth for the site)
│   ├── src/  public/  index.html  netlify.toml
├── Claude Project Set-up/          ← original concept docs (copied into context/)
├── old/                            ← tar.gz backups before risky changes (create when needed)
└── *.jpg, video1.mp4, logo.png     ← early loose assets: move into NEW-ASSETS/ when used
```

- Raw files from Yohana go into `NEW-ASSETS/` untouched. Web versions are produced by scripts (`add-image.mjs`,
  ffmpeg recipe in the `optimize-media` skill). Never hand-edit media.
- Remote: `https://github.com/12vblanco/yohana-2027` (Victor pushes). Netlify builds from it.

---

## 3. Layer 1: global `~/.claude/CLAUDE.md`

Already in place (response style). Keep project facts out of it.

---

## 4. Layer 2: project `CLAUDE.md`

First line stays `# Project notes (dev only — do not include in the client handover)`.

Each feature (v1 clone, then every upgrade gallery) gets a section with:
- **Status (date):** live / on a preview / postponed (*not cancelled*) / removed, and why.
- **Files:** every file it touches, one line each, plus the `site.json` shape it reads.
- **How to add another one:** numbered steps (`types.ts` → `site.json` → component → CSS → nav).
- **Final, approved values:** tokens, sizes, spacing. Mark "(final, approved)" only after Yohana or Victor approves.
- **What the user rejected (don't repeat).**
- **Open questions / offered, not done.**

Writing entries:
- Date every decision and say who made it: `Victor 2027-01-05`, `Yohana 2027-01-10`, or "picked by Claude, not yet confirmed".
- Name exact code places (component, CSS token, `site.json` path).
- When something is replaced, record the commit hash of the old version.

---

## 5. Layer 3: memory

Index `MEMORY.md`: one line per memory. Each file has frontmatter (`name`, `description`, `metadata.type`) and the
fact, then **Why:** and **How to apply:**.

| Memory | Type | Status |
|---|---|---|
| Reproduce source text verbatim | feedback | ✅ `verbatim-source-text.md` |
| Content corrections log | project | ✅ `content-corrections-log.md` (empty until Yohana's first revision) |
| Minimal code comments, no name/AI refs | feedback | ✅ `comment-hygiene.md` |
| Repo + Netlify | reference | ✅ `repo-and-deploy.md` (fill the Netlify site name/URL after import) |
| Project / feature status | project | ✅ `project-status.md` |
| No Wix stock assets | project | ✅ `no-wix-stock-assets.md` |
| Art-direction decisions | feedback | Add when a visual choice gets revisited twice |
| Temporarily disabled / dormant features | project | Add when it happens (e.g. upgrade features behind a flag) |

When to save: a correction or a non-obvious confirmed approach → feedback. A settled procedure → project.
An external system → reference. Don't save what the code or git log already shows.

---

## 6. Layer 4: repo conventions

| Rizal convention | Here |
|---|---|
| Content validator at build time | `scripts/validate-content.mjs`, run by `npm run build`. Media refs resolve, generated files exist, links valid, YouTube ids valid. Plus `site.json` is type-checked against `src/content/types.ts` by `tsc`. |
| `src/types.js` (JSDoc) | `src/content/types.ts`. Real TypeScript, so it ships (it's part of the build). |
| `scripts/test-content.js` | `npm run test:content`. Breaks a temp copy one rule at a time and checks each break is caught. |
| `CONTENT-STATUS.md` tracker | Not yet. Add `scripts/content-status.mjs` when Yohana starts delivering upgrade content (spec §4 inventory). |
| Media tools | `scripts/fetch-assets.mjs` (Wix), `scripts/add-image.mjs` (new images), ffmpeg recipe (videos). |
| UI strings in `en.json` | All copy in `src/content/site.json`. No hard-coded copy in components. |
| Design tokens | `src/styles/tokens.css`. CLAUDE.md refers to token names. |
| `.editorconfig`, `.gitignore` | In place. `NEW-ASSETS/`, `prepared/`, `scripts/out/`, `dist/`, `.claude/settings.local.json` are ignored. |
| `.claude/settings.local.json` | In place (npm scripts, QA scripts, read-only git). |

Scripts: `dev`, `build`, `typecheck`, `lint`, `validate`, `test:content`, `check:all` (lint + content test + build),
`preview` + `check [url]` (Playwright smoke test), `shots` (screenshots), `wix:extract` / `content:build` /
`assets:fetch` (migration).

**Visual checks:** Playwright from the repo's `node_modules` (`npm run shots -- <url> <dir> [w] [h]`), or the
`visual-diff` skill. Check 1440×900 and 390×844 before reporting any visual change as done.

---

## 7. Day-to-day loop

1. Session start: Claude reads the global `CLAUDE.md`, the project `CLAUDE.md`, `context/current-feature.md` and the memory index.
2. Ask for the change. Claude works on a feature branch with `npm run dev`.
3. Claude checks it: `npm run check:all`, then screenshots for visual changes.
4. Decisions, approvals and rejections go into `CLAUDE.md` (and memory if it's a rule) in the same session.
   `context/current-feature.md` gets updated at the start and end.
5. Commit when Victor asks. Messages are short and plain. **Victor pushes.**
   **Never credit Claude:** no `Co-Authored-By`, no "Generated with Claude" or similar lines in commits, PRs,
   code or docs that ship. Victor is the only author.

### Yohana's revision feedback
1. Collect it as one consolidated list per review (spec working agreement).
2. Apply the changes.
3. Log every text change in `content-corrections-log` memory: date, `site.json` path, before → after.
4. Record approvals and rejections in `CLAUDE.md`.

---

## 8. Procedure: preview → review → production (replaces handover)

1. Feature branch → `npm run check:all` → commit (when asked) → Victor pushes the branch.
2. Netlify builds a deploy preview (`deploy-preview-<n>--<site>.netlify.app` or a branch deploy).
3. `npm run check -- <preview-url>` and the `visual-diff` skill against production.
4. Send Yohana the preview link. Her feedback follows §7.
5. When approved: merge to `main` (Victor). Netlify publishes. Run `npm run check -- <production-url>`.
6. Note the date and merged commit in `context/current-feature.md` history.

Before risky changes (dependency upgrades, big refactors, the R3F room): `tar -czf ../old/yohana-2027-backup-<DDMMYY>.tar.gz --exclude=node_modules --exclude=dist .`

---

## 9. Dormant procedures (from Rizal), use only if the delivery model changes

**A. Client sync.** Only if Yohana (or her institution) gets edit access to a copy. Then: clone theirs into the
scratchpad (never as a remote), back up dev to `../old/`, diff against the last delivered state, let their non-code
changes win, 3-way merge code, update `types.ts` for new fields, build both and diff the HTML, then record their commit hash.

**B. Handover export.** Only if she moves hosting or asks for the source. Build a clean folder
`../yohana-2027-<Nth>-revision-<DDMMYY>/` from dev:
- Ship: `src/ public/ index.html netlify.toml vite.config.ts tsconfig*.json package.json package-lock.json .gitignore`.
- Exclude: `CLAUDE*.md`, `context/`, `.claude/`, `scripts/`, `NEW-ASSETS/`, `prepared/`, `dist/`, `node_modules/`, `.git`, `.DS_Store`.
- Handover `package.json`: `build` = `tsc -b && vite build` (the validator lives in `scripts/`), and drop the
  dev-only deps (`playwright`, `sharp`, `oxlint`).
- Verify: `npm ci && npm run build` in a scratchpad copy. Built HTML must match dev (hashes normalised). Grep for
  `claude`, `anthropic`, `Victor`, `scripts/` must come back clean.
- If this becomes regular, turn it into an `export-handover` skill.

---

## 10. Skills and tools

| Skill / tool | Used for |
|---|---|
| `add-content` (project) | New or edited projects, talks, articles, photos, videos, copy |
| `optimize-media` (project) | New images (`add-image.mjs`), video encoding, size budgets |
| `visual-diff` (project) | Screenshot comparison vs Wix / production / previous deploy |
| `deploy` (project) | Checks, then the branch/preview/production loop (§8). Victor pushes. |
| `new-section` (project) | Scaffolding upgrade galleries (Map, The Designer, …) |
| `run` | Launching the site to see a change |
| `code-review` / `security-review` | Before merging big upgrades, and before launch |
| `docx` / `pdf` | Reading Yohana's CV, docs and credit sheets (source text) |
| `fewer-permission-prompts` | Extending `.claude/settings.local.json` |
| Scratchpad | Temp clones, test builds, backups in progress. Nothing temporary goes in the repo. |

---

## 11. Setup checklist (this project)

- [x] Folder layout, raw-asset folders gitignored
- [x] Global `CLAUDE.md` (response style)
- [x] Project `CLAUDE.md` from the template
- [x] Memories: verbatim text, comment hygiene, corrections log, repo/deploy, status, no Wix stock
- [x] Content validator + typed content + `test:content` + `check`
- [x] `.claude/settings.local.json`
- [x] Project skills
- [x] No Claude contributor credit in commits/PRs
- [ ] First push (Victor) → Netlify import → record site name/URL in `repo-and-deploy` memory and `CLAUDE.md`
- [ ] First review with Yohana → start the corrections log
