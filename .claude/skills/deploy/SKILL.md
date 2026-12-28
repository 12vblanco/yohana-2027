---
name: deploy
description: Ship a change of the Yohana Frias site to Netlify. Runs checks, then pushes a branch for a deploy preview, or merges to main for production. Use when asked to deploy, publish, ship, or get a preview link.
---

# Deploy

Netlify builds from GitHub using `netlify.toml` (`npm run build` → `dist/`). Every pushed branch and PR gets a deploy
preview, and `main` is production.

## Steps
1. Pre-flight (stop on failure and report):
   ```
   npm run lint && npm run build
   npm run preview &   # port 4173
   npm run check
   ```
2. Preview: commit on a feature branch (never directly on `main`), when asked. **Victor pushes**: give him the
   exact command (`git push -u origin <branch>`) instead of running it. Netlify posts the preview URL on the PR /
   branch deploy (pattern `https://deploy-preview-<n>--<site>.netlify.app`).
3. Run `npm run check -- <preview-url>` against the preview.
4. Production: Victor merges into `main`. Afterwards run `npm run check -- <production-url>` and note the date and commit
   in `context/current-feature.md`.

## Rules
- Never push or merge. Victor does both. Commit only when asked.
- Commit messages: short and plain, no `Co-Authored-By` or "Generated with Claude" lines.
- Never commit `scripts/out/`, `.env*`, or `.netlify/`.
- Netlify CLI alternative (no GitHub): `npx netlify-cli deploy --build` (draft) / `--prod`. It needs `netlify login` by the user.
