// Build-time content check (runs before `vite build`):
// every media reference in site.json resolves in media.json, every generated file exists,
// YouTube ids look valid, and links are absolute / mailto / local files that exist.
import { existsSync, readFileSync } from 'node:fs';

const ROOT = new URL('../', import.meta.url).pathname;
// Optional argument: path to an alternative site.json (used by scripts/test-content.mjs).
const site = JSON.parse(readFileSync(process.argv[2] ?? `${ROOT}src/content/site.json`, 'utf8'));
const media = JSON.parse(readFileSync(`${ROOT}src/content/media.json`, 'utf8'));

// Broken on Wix itself (HTTP 403); components skip them. Remove once Yohana re-supplies the files.
const KNOWN_MISSING = new Set([
  'ff0023_7e7502cbf2a24ea7bca761e93c6cb46b~mv2.jpeg',
  'ff0023_0de8b3c12adf442b9d96316c53c7b206~mv2.jpeg',
]);

const errors = [];
const walk = (node, path) => {
  if (Array.isArray(node)) return node.forEach((n, i) => walk(n, `${path}[${i}]`));
  if (node && typeof node === 'object') return Object.entries(node).forEach(([k, v]) => walk(v, `${path}.${k}`));
  if (typeof node !== 'string') return;
  const isMedia = /^(ff0023_[a-f0-9]{32}~mv2\.\w+|local\/.+\.\w+)$/.test(node);
  if (isMedia && !media[node] && !KNOWN_MISSING.has(node)) errors.push(`${path}: media "${node}" not in media.json (run assets:fetch or add-image)`);
  if (/\.(href|instagram)$/.test(path) && node && !/^(https?:|mailto:|\/)/.test(node)) errors.push(`${path}: link "${node}" is not absolute`);
  if (/\.href$/.test(path) && node.startsWith('/') && !existsSync(`${ROOT}public${node}`)) errors.push(`${path}: file public${node} missing`);
  if (/\.youtubeId$/.test(path) && !/^[\w-]{11}$/.test(node)) errors.push(`${path}: bad YouTube id "${node}"`);
};
walk(site, 'site');

for (const [key, m] of Object.entries(media)) {
  for (const w of m.widths) {
    if (!existsSync(`${ROOT}public/media/${m.id}-${w}.webp`)) errors.push(`media.json ${key}: missing public/media/${m.id}-${w}.webp`);
  }
}
for (const v of [site.hero.video, site.exhibitionDesign.video, site.mediaProduction.video]) {
  for (const f of [`${v}.mp4`, `${v}-poster.webp`]) if (!existsSync(`${ROOT}public/media/video/${f}`)) errors.push(`missing public/media/video/${f}`);
}

if (errors.length) {
  console.error(`Content validation failed:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log('content OK');
