# Client website workflow with Claude Code

A reusable setup for client website projects built with Claude Code. It comes from the Rizal digital exhibition project (Jul–Dec 2026) and is written so you can copy it into a new project and adapt it.

The goal is to keep the project on track: every decision is written down once, every session starts from the same context, and every client handover is built the same way.

---

## 1. How the system works

The workflow uses four layers of context and two repeatable procedures.

| Layer | File | Read by Claude | Holds |
|---|---|---|---|
| 1. Global rules | `~/.claude/CLAUDE.md` | Every session, every project | How you want Claude to work and reply |
| 2. Project notes | `<repo>/CLAUDE.md` | Every session in this repo | Architecture, approved design values, decisions, open questions, "rejected" list |
| 3. Memory | `~/.claude/projects/<repo-path>/memory/` | Index every session; files when relevant | Rules learned from corrections, procedures, client and external facts |
| 4. The repo | `content/`, `src/`, `scripts/`… | When working | Code, content, the validator, dev-only tools |

| Procedure | Trigger phrase | Where it is defined |
|---|---|---|
| A. Client sync (merge their edits into dev) | "merge the client's changes", or before any export | Memory: `client-repo.md` |
| B. Handover export (clean folder) | "export a clean folder" / "update the Nth revision folder" | Memory: `export-handover-folder.md` |

**Rule of thumb:** if a decision would be lost when the chat is cleared, it goes into one of these files the same day, with the date and the reason.

---

## 2. Folder layout

```
_WEBSITES/<Client> Web/
├── <project>-demo/                   ← dev repo (git). Everything happens here.
│   ├── CLAUDE.md                     ← dev-only project notes (never shipped)
│   ├── CONTENT-STATUS.md             ← generated content tracker (never shipped)
│   ├── NEW-ASSETS /                  ← raw client deliveries, gitignored, never shipped
│   ├── prepared/                     ← web-ready encodes not yet used, gitignored
│   ├── scripts/                      ← dev-only tools (image keying, crops, video encode, migration)
│   ├── .claude/settings.local.json   ← per-project command permissions
│   ├── content/  src/  js/  css/  assets-src/  static/  infra/  build.js
│   └── tsconfig.json, playwright.config.js, src/types.js   ← dev-only checks
├── <project>-1st-revision-DDMMYY/    ← clean handover folders, one per delivery
├── <project>-2nd-revision-DDMMYY/
├── …
└── old/                              ← backups (tar.gz of dev before risky merges), retired copies
```

- The dev repo is the only place where work happens. Handover folders are built from it, never edited by hand (except the in-place update in procedure B).
- Raw client files stay in `NEW-ASSETS /` untouched. Curated copies go into `content/` and `assets-src/`.
- The client gets a folder, not access to the dev repo. Dev git history contains your name and `CLAUDE.md`.

---

## 3. Layer 1: global `~/.claude/CLAUDE.md`

This applies to every project. It controls how Claude replies to you. Current version:

```markdown
# Response style

Brief. To the point. Actionables when there are any.

- Lead with the answer or the steps. Numbered list if more than one step.
- No background, rationale, trade-offs or alternatives unless asked.
- Do not over-explain. If he asks "why" or "explain", then go deeper.
- Warnings only when genuinely vital, not every caveat worth noting.
- Still report failures, blockers and wrong premises plainly — briefly.
```

Keep project facts out of this file.

---

## 4. Layer 2: project `CLAUDE.md` (dev only)

This is the single source of truth for how the project is built and what was decided. Claude reads it at the start of every session.

### What goes in it

1. **First line:** `# Project notes (dev only — do not include in the client handover)`.
2. **Feature sections**, one per feature. Each has the same sub-blocks:
   - **Status (date):** what is live, what is postponed (and that it is *not cancelled*), what was deleted and why.
   - **Files:** every file the feature touches, with one line on its role. Include the content schema as a JSON example.
   - **How to add another one:** numbered steps (type list → template → client JS → CSS → strings).
   - **Final, approved values:** exact layout, colours (as design tokens), sizes, spacing, radii and shadows. Mark the section "(final, approved)" so they are not changed later.
   - **What the user rejected (don't repeat):** a bullet list of rejected designs. This saves the most rework.
   - **Open questions / offered, not done:** things waiting on you or the client.
3. **Client merges:** date, their commit hash, and what their changes added.
4. **Content rules,** such as "titles follow the client's docs, not a code convention", with the source document named.
5. **Origin notes:** where ported code came from and what was dropped.
6. **Environment gotchas:** for example, "the watcher doesn't always pick up CSS edits — run a full build", or "a build run during the watcher can fail with ENOENT; wait and rerun".

### How to write entries

- Date every decision (`user decision 2026-12-12`) and give the reason in a few words.
- Name the exact code places: functions, classes, tokens.
- Say who decided: you, the client, or "picked by Claude, not yet confirmed".
- When something is replaced, note where the old version is (a commit hash).

---

## 5. Layer 3: memory

**Location:** `~/.claude/projects/<repo-path-with-dashes>/memory/`. It is created per project automatically.

**Index:** `MEMORY.md` is loaded every session. It has one line per memory, no content:

```markdown
- [Title](file.md) — one-line hook
```

**Each memory file:**

```markdown
---
name: kebab-case-slug
description: one line, used to decide relevance
metadata:
  type: user | feedback | project | reference
---

The fact or rule.
**Why:** what happened (with date) that made this a rule.
**How to apply:** when and how to use it. Links: [[other-memory]].
```

### The memories that made this project work, generalised

Write these again for the new project in the first week. The Rizal versions are in brackets.

| Memory | Type | Rule |
|---|---|---|
| Reproduce source text verbatim | feedback | Copy client text exactly: same paragraphs, fields and title order as their docs. Never invent fields (such as "condition"), never split or "correct" text; flag typos instead. Ask before restructuring. |
| Content corrections log | project | Every text change made at the client's request, with date and file. Check it before "fixing" text back to the source docs. |
| Minimal code comments, no name | feedback | Comments only when needed and functional only. Never your name, email, AI references, feature numbers or pointers to dev-only files. The code ships to the client. |
| Export clean folder | project | The full handover recipe (procedure B), including folder naming history and what to exclude. |
| Client repo | reference | The client's repo URL; that they edit it; the last merged commit; their version wins; never push from dev. |
| Feature status | project | Pointer to the CLAUDE.md section, plus a short status line. |
| Art-direction decision | feedback | A visual decision that kept being revisited (museum grey #4d4c4c), with its history so it isn't reopened. |
| Temporarily disabled feature | project | What was switched off at the client's request and exactly how to restore it (translations FIL/DE). |
| Dormant feature | project | Built, not in use, keep it (launch countdown). Stops "cleanups" from deleting it. |

### When to save a memory

- You correct Claude, or confirm an approach that wasn't obvious → **feedback**.
- A procedure has been settled and should run the same way without re-asking → **project**.
- An external system (client repo, staging URL, dashboard) → **reference**.
- Don't save what the code or git log already shows.

---

## 6. Layer 4: repo conventions that keep things stable

| File | Purpose |
|---|---|
| `src/content.js` (validator) | Every content JSON is checked at build time: allowed keys, required fields, image paths exist, cross-references resolve. A typo fails the build loudly instead of shipping. |
| `src/types.js` + `tsconfig.json` | JSDoc typedefs, type-checked with `tsc --noEmit`. Dev-only; stripped from the handover. |
| `scripts/test-content.js` | Breaks a temporary copy of the content one rule at a time and checks the validator catches each break. |
| `scripts/content-status.mjs` → `CONTENT-STATUS.md` | Generated tracker of what the client has delivered and what is still pending. |
| `scripts/` (images, video, models, migrate) | Repeatable media tools: background keying, card crops, scan-bed removal, video encoding, 3D posters. Re-run instead of hand-editing media. Each has a README or a note in CLAUDE.md. |
| `content/i18n/en.json` | All UI strings. No hardcoded English in templates. |
| Design tokens in CSS | Colours and spacing only as tokens (`--exhibit-frame-dark`). Decisions in CLAUDE.md refer to token names. |
| `.editorconfig` | UTF-8, LF line endings, 2 spaces, final newline. |
| `.gitignore` | `node_modules/ dist/ .cache/ .DS_Store`, plus raw assets (`/NEW-ASSETS /`, `/prepared/`), test output and staging folders. |
| `.claude/settings.local.json` | Pre-approved safe commands (`npm run *`, validators, link checker) to cut permission prompts. |

### Dev `package.json` vs handover `package.json`

- **Dev scripts:** `dev` (watch, serve and live reload), `build`, `typecheck`, `test:content`, `test:e2e`, and `check` (all of them plus html-validate and a link checker).
- **Handover:** only `build` and only the dependencies the build needs.
- **Lesson from this project:** the client's lean `package.json` replaced the dev one during a merge ("their version wins"), and the dev scripts were lost. For the new project, put the dev scripts somewhere a merge won't overwrite, or treat `package.json` as an explicit exception in procedure A.

### Visual checks

Screenshots use headless Chrome through Playwright, run from the project's `node_modules`. Scroll the page first if sections reveal on scroll. Use this to confirm any visual change before reporting it done.

---

## 7. Day-to-day loop

1. Start the session. Claude reads the global `CLAUDE.md`, the project `CLAUDE.md` and the memory index.
2. Ask for the change. Claude works in the dev repo with the watcher running.
3. Claude checks the result: build, validator, screenshots for visual changes.
4. When something is decided, approved or rejected, Claude updates the project `CLAUDE.md` (and memory if it's a rule) in the same session.
5. Commit when you ask. Commit messages are short and plain.

### Client revision feedback

1. Apply the changes.
2. Log every text change in the "Content corrections" memory: date, file, before → after.
3. Apply matching changes to translated or disabled variants too, if they exist.

---

## 8. Procedure A: client sync (before every export)

Their repo is the master. They edit it directly (alt text, SEO fields, small fixes).

1. Clone their repo into the scratchpad. Never add it as a remote of the dev repo.
2. Back up dev first: `tar.gz` into `../old/<project>-backup-before-merge-DDMMYY.tar.gz`.
3. Diff their repo against the **last export folder** (that is the common base).
4. Merge into dev:
   - Non-code files (content, CSS, assets): their version wins.
   - JS: 3-way merge with `git merge-file dev base theirs` (base = last export folder), so dev-only JSDoc and comments survive.
   - New fields they added: also add them to `src/types.js`.
   - Decide `package.json` explicitly (see section 6).
5. Verify: build both and diff the built HTML (with hashed filenames normalised). They must be identical.
6. Record the merged commit hash in the `client-repo` memory and in the project `CLAUDE.md`. That hash is the base for next time.

---

## 9. Procedure B: handover export

### Mode 1: new clean folder ("export a clean folder", "new revision")

Name: `../<project>-<Nth>-revision-<DDMMYY>`. Never overwrite an existing folder. Build it fresh from dev, not by copying the previous folder.

1. **Comment check:** review code changed since the last export. Remove dev narrative, feature numbers, names, and references to `scripts/` or other excluded files. Check build error strings too.
2. **Build dev** once to make sure it is green.
3. **Copy only the shipped folders** (rsync, excluding `.DS_Store`): for example `assets-src/ build.js content/ css/ js/ src/ static/ infra/ netlify.toml`.
4. **Strip dev-only typing in the export:**
   - Delete `src/types.js`.
   - Remove JSDoc type comments and `// @ts-check` using a real parser (TypeScript from the repo's `node_modules`, walking every token). Never use regex on JS: template strings break it.
   - Keep short functional comments.
   - Collapse 3 or more blank lines to 2.
   - Files that haven't changed since the last export must come out byte-identical to the previous folder.
5. **Drop unreferenced assets:** grep each asset file name in content, src, JS and CSS.
6. **Exclude:** `CLAUDE.md`, `CONTENT-STATUS.md`, raw assets, `scripts/`, `prepared/`, `dist/`, `node_modules/`, test config and output, `tsconfig.json`, `.git`, `.DS_Store`.
7. **Handover `package.json`:** name, version, private, type module, Node engine, `build` script only, build dependencies only. Keep the client's lockfile and `.gitignore` unless dependencies changed.
8. **Verify:**
   - Copy the folder to the scratchpad, then run `npm ci && npm run build` there. The export itself stays without `node_modules/` and `dist/`.
   - Diff the built HTML against the dev build (hashes normalised). Expect 0 differences.
   - Grep the export for your name, `claude`, `anthropic`, `@ts-`, `types.js`, `scripts/`. Exclude media and the lockfile; allow real names that appear in client content.
   - Check the client repo for commits since the last merge.
9. **Report briefly.** Don't commit unless asked.

### Mode 2: update the latest folder in place ("update the 8th revision folder")

1. List the changes since the export: `git diff --stat <export-commit> HEAD` (shipped folders only).
2. Back up the folder to the scratchpad.
3. Apply only those changes. Run the same comment check and JSDoc strip on changed code. Diff each file against the folder's copy: only the new work may differ.
4. Copy new and changed files, and delete files that were removed in dev. Leave `package.json`, the lockfile and `.gitignore` alone unless dependencies changed.
5. Verify as in step 8 above.

### "Is it ready to send?" checklist

- [ ] Every dev commit since the export is in the folder.
- [ ] The client repo has no new commits since the last merge.
- [ ] A clean install and build succeeds; built HTML is identical to dev.
- [ ] No dev files, `node_modules/`, `dist/` or `.DS_Store`.
- [ ] Grep for name and AI references is clean.

---

## 10. Skills and tools

Nothing in this workflow depends on a custom skill. It runs on the files above. Built-in tools used along the way:

| Tool | Used for |
|---|---|
| `docx` / `xlsx` skills | Reading client Word docs and credit sheets (source text, titles, captions). |
| `run` skill / Playwright | Starting the site and taking screenshots to confirm visual changes. |
| `code-review` skill | A review pass before a big handover. |
| `fewer-permission-prompts` skill | Building the `.claude/settings.local.json` allowlist. |
| Scratchpad directory | Every temporary clone, test build and backup. Nothing temporary goes in the repo or the handover folders. |

**Recommended upgrade for the new project:** turn procedures A and B into project skills, so they run identically every time:

```
<repo>/.claude/skills/export-handover/SKILL.md
<repo>/.claude/skills/client-sync/SKILL.md
```

Each `SKILL.md` gets frontmatter (`name`, `description` with the trigger phrases) and the numbered steps from sections 8 and 9. Keep the memory files for the history (folder names, last merged commit). The skills hold the steps.

---

## 11. Setting up a new project: checklist

1. Create the folder layout from section 2. Gitignore raw client assets from day one.
2. Copy section 3 into `~/.claude/CLAUDE.md` if it isn't there already.
3. Create `<repo>/CLAUDE.md` from the template below.
4. In the first sessions, ask Claude to create the memories in section 5: verbatim text, comment hygiene, corrections log, client repo, export recipe. Adapt names and paths.
5. Add the content validator, typedefs and `check` script (section 6) before content arrives.
6. Put dev scripts where a client merge can't remove them.
7. Pre-approve safe commands in `.claude/settings.local.json`.
8. Optional: create the two skills from section 10.
9. First handover: run procedure B mode 1 and record the folder name in the export memory.

### Starter project `CLAUDE.md`

```markdown
# Project notes (dev only — do not include in the client handover)

## Stack and commands
- Build: `npm run build`. Dev: `npm run dev` (watch + live reload). Full check: `npm run check`.
- Gotchas: …

## Content rules
- Source of truth: `NEW-ASSETS /<doc>`. Text is reproduced verbatim; title order follows the docs.

## Design tokens (final, approved)
- Backgrounds: … Accent: … Type scale: …

## <Feature>
### Status (YYYY-MM-DD)
### Files
### Adding another one
### Final, approved values
### What the user rejected (don't repeat)
### Open questions / offered, not done

## Client merges
- YYYY-MM-DD: their commit <hash> — what it added.
```
