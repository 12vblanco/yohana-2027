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
2. Preview: commit on a feature branch (never directly on `main`) and `git push -u origin <branch>`.
   Open a PR with `gh pr create` if available. Netlify posts the preview URL on the PR
   (pattern `https://deploy-preview-<n>--<site>.netlify.app`).
3. Run `npm run check -- <preview-url>` against the preview.
4. Production: only when the user explicitly says so. Merge the PR into `main`, then run `npm run check -- <production-url>`.

## Rules
- Ask before pushing, merging, or anything that changes the live site.
- Never commit `scripts/out/`, `.env*`, or `.netlify/`.
- Netlify CLI alternative (no GitHub): `npx netlify-cli deploy --build` (draft) / `--prod`. It needs `netlify login` by the user.
