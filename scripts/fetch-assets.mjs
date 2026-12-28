// Downloads every Wix media file referenced by src/content/site.json (+ decorative assets),
// converts images to responsive WebP in public/media/, writes src/content/media.json,
// and fetches background videos + the CV PDF.
// Originals are cached in scripts/out/originals/ (gitignored). Safe to re-run.
// Usage: node scripts/fetch-assets.mjs
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const ROOT = new URL('../', import.meta.url).pathname;
const CACHE = `${ROOT}scripts/out/originals/`;
const MEDIA = `${ROOT}public/media/`;
const VIDEO = `${ROOT}public/media/video/`;
const DOCS = `${ROOT}public/docs/`;
for (const d of [CACHE, MEDIA, VIDEO, DOCS]) mkdirSync(d, { recursive: true });

const WIDTHS = [640, 1280, 1920];

// Decorative images used by CSS/components but not listed in site.json content.
const EXTRA = [
  'ff0023_1e33b6f274384605b2db485e4272f08e~mv2.png', // ribbon pattern (about/exhibition bg)
  'ff0023_e09b107bff704d70b42e38f03543e744~mv2.jpg', // purple media-production bg
  'ff0023_2db829a905ef4490b62f98bf8c2f3b78~mv2.png', // "yf" signature logo
  'ff0023_94c9676bafe44dc686f5b4de3c235385~mv2.png', // envelope icon
];
const VIDEOS = [
  'ff0023_90944107d27a406b95d1bbcca78a2863',
  'ff0023_14c4574d337346c0bb26889fee3778f7',
  'ff0023_c5a524d5a3864355ada90b9368555c15',
];
const CV_URL = 'https://947aad1f-ae00-4793-a28b-a88c6714de6c.filesusr.com/ugd/ff0023_e6bfd2700ca4445c90676054f27cdaa2.pdf';

async function download(url, dest) {
  if (existsSync(dest)) return;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
}

const site = readFileSync(`${ROOT}src/content/site.json`, 'utf8');
const uris = [...new Set([...site.matchAll(/ff0023_[a-f0-9]{32}~mv2\.(?:jpe?g|png|gif|webp)/g)].map((m) => m[0]).concat(EXTRA))];

const manifest = {};
let i = 0;
for (const uri of uris) {
  const id = uri.match(/ff0023_([a-f0-9]{32})/)[1];
  const orig = `${CACHE}${uri}`;
  try {
    await download(`https://static.wixstatic.com/media/${uri}`, orig);
  } catch (e) {
    // Broken on Wix too (403). Left out of the manifest; components skip unknown images.
    console.warn(`\nSKIP ${uri}: ${e.message.split(' ')[0]}`);
    continue;
  }
  const meta = await sharp(orig).metadata();
  const widths = WIDTHS.filter((w) => w < meta.width).concat(Math.min(meta.width, 2400));
  for (const w of [...new Set(widths)]) {
    const out = `${MEDIA}${id}-${w}.webp`;
    if (!existsSync(out)) await sharp(orig).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
  }
  const blur = await sharp(orig).resize(16).webp({ quality: 40 }).toBuffer();
  manifest[uri] = {
    id,
    width: meta.width,
    height: meta.height,
    widths: [...new Set(widths)].sort((a, b) => a - b),
    placeholder: `data:image/webp;base64,${blur.toString('base64')}`,
  };
  process.stdout.write(`\rimages ${++i}/${uris.length}`);
}
writeFileSync(`${ROOT}src/content/media.json`, JSON.stringify(manifest, null, 2) + '\n');
console.log();

// Background videos: 720p source, re-encoded muted + web-optimised; poster frame from Wix.
for (const v of VIDEOS) {
  const src = `${CACHE}${v}.mp4`;
  await download(`https://video.wixstatic.com/video/${v}/720p/mp4/file.mp4`, src);
  const out = `${VIDEO}${v}.mp4`;
  if (!existsSync(out)) {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', src, '-an', '-vf', 'scale=-2:540', '-c:v', 'libx264', '-crf', '30', '-preset', 'slow', '-movflags', '+faststart', '-pix_fmt', 'yuv420p', out]);
  }
  const poster = `${CACHE}${v}-poster.jpg`;
  await download(`https://static.wixstatic.com/media/${v}f000.jpg`, poster);
  const posterOut = `${VIDEO}${v}-poster.webp`;
  if (!existsSync(posterOut)) await sharp(poster).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 70 }).toFile(posterOut);
  console.log('video', v);
}

// Derived: ribbon pattern with its flat grey background keyed out to transparency,
// so the ribbons can sit on the navy page background.
{
  const out = `${ROOT}public/brand/ribbons-alpha.webp`;
  if (!existsSync(out)) {
    const { data, info } = await sharp(`${CACHE}${EXTRA[0]}`).resize({ width: 1440 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const rgba = Buffer.alloc(info.width * info.height * 4);
    for (let p = 0, q = 0; p < data.length; p += 3, q += 4) {
      const [r, g, b] = [data[p], data[p + 1], data[p + 2]];
      const dist = Math.max(Math.abs(r - 225), Math.abs(g - 225), Math.abs(b - 225));
      rgba[q] = r;
      rgba[q + 1] = g;
      rgba[q + 2] = b;
      rgba[q + 3] = Math.min(255, dist * 3);
    }
    await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).webp({ quality: 80, alphaQuality: 80 }).toFile(out);
  }
}

await download(CV_URL, `${DOCS}yohana-frias-cv.pdf`);
console.log('cv done');
