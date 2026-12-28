// Downloads YouTube poster frames for every video in site.json so no image is loaded from YouTube.
// Usage: node scripts/fetch-youtube-thumbs.mjs   -> public/media/youtube/<id>-1280.webp + <id>-320.webp
import { mkdir, readFile } from 'node:fs/promises';
import sharp from 'sharp';

const site = JSON.parse(await readFile(new URL('../src/content/site.json', import.meta.url), 'utf8'));
const ids = new Set();
(function walk(n) {
  if (Array.isArray(n)) n.forEach(walk);
  else if (n && typeof n === 'object')
    for (const [k, v] of Object.entries(n)) {
      if (k === 'youtubeId') ids.add(v);
      else walk(v);
    }
})(site);

const outDir = new URL('../public/media/youtube/', import.meta.url);
await mkdir(outDir, { recursive: true });

for (const id of ids) {
  let buf;
  let res = await fetch(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);
  if (res.ok) buf = Buffer.from(await res.arrayBuffer());
  else {
    // hqdefault is 4:3 with letterbox bars: crop the 16:9 frame out of the middle
    res = await fetch(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
    if (!res.ok) throw new Error(`${id}: ${res.status}`);
    buf = await sharp(Buffer.from(await res.arrayBuffer())).extract({ left: 0, top: 45, width: 480, height: 270 }).toBuffer();
  }
  for (const w of [1280, 320]) {
    await sharp(buf).resize({ width: w, height: Math.round((w * 9) / 16), fit: 'cover', withoutEnlargement: false }).webp({ quality: 78 }).toFile(new URL(`${id}-${w}.webp`, outDir).pathname);
  }
  console.log(`${id}: ${res.url.includes('maxres') ? 'maxres' : 'hq (cropped)'}`);
}
