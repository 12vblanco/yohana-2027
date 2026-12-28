// Adds local image files to the media pipeline (for content added after the Wix migration).
// Generates responsive WebP in public/media/ and registers each file in src/content/media.json.
// Usage: node scripts/add-image.mjs <file...>
// Prints the media key to use in site.json (e.g. "local/batanes-install-01.jpg").
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, extname } from 'node:path';
import sharp from 'sharp';

const ROOT = new URL('../', import.meta.url).pathname;
const MEDIA = `${ROOT}public/media/`;
const MANIFEST = `${ROOT}src/content/media.json`;
const WIDTHS = [640, 1280, 1920];
const MAX_BYTES = 400 * 1024; // budget per generated file

const files = process.argv.slice(2);
if (!files.length) {
  console.error('Usage: node scripts/add-image.mjs <file...>');
  process.exit(1);
}

const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'));
for (const file of files) {
  if (!existsSync(file)) {
    console.error(`missing: ${file}`);
    continue;
  }
  const slug = basename(file, extname(file)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const key = `local/${slug}${extname(file).toLowerCase()}`;
  const id = `local-${slug}`;
  const meta = await sharp(file).rotate().metadata();
  const width = meta.autoOrient?.width ?? meta.width;
  const height = meta.autoOrient?.height ?? meta.height;
  const widths = [...new Set(WIDTHS.filter((w) => w < width).concat(Math.min(width, 2400)))].sort((a, b) => a - b);
  for (const w of widths) {
    const out = `${MEDIA}${id}-${w}.webp`;
    const info = await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
    if (info.size > MAX_BYTES) console.warn(`  over budget: ${out} (${Math.round(info.size / 1024)} KB)`);
  }
  const blur = await sharp(file).rotate().resize(16).webp({ quality: 40 }).toBuffer();
  manifest[key] = { id, width, height, widths, placeholder: `data:image/webp;base64,${blur.toString('base64')}` };
  console.log(`${key}  (${width}x${height}, widths ${widths.join('/')})`);
}
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
