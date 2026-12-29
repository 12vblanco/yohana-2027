// Breaks a temporary copy of site.json one rule at a time and checks the validator catches each break.
// Usage: node scripts/test-content.mjs
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ROOT = new URL('../', import.meta.url).pathname;
const VALIDATOR = `${ROOT}scripts/validate-content.mjs`;
const original = JSON.parse(readFileSync(`${ROOT}src/content/site.json`, 'utf8'));
const dir = mkdtempSync(join(tmpdir(), 'yohana-content-'));

const cases = {
  'unknown media URI': (s) => (s.about.photo.src = 'ff0023_00000000000000000000000000000000~mv2.jpg'),
  'unknown local image': (s) => (s.caseStudy.image.src = 'local/missing.jpg'),
  'bad YouTube id': (s) => (s.mediaProduction.videos.items[0].youtubeId = 'nope'),
  'relative link': (s) => (s.about.links.itp.href = 'www.example.com'),
  'missing local file': (s) => (s.about.links.itp.href = '/docs/missing.pdf'),
  'missing background video': (s) => (s.hero.video = 'ff0023_missing'),
};

const run = (file) => {
  try {
    execFileSync('node', [VALIDATOR, file], { stdio: 'pipe' });
    return true;
  } catch {
    return false;
  }
};

let failed = 0;
const base = join(dir, 'site.json');
writeFileSync(base, JSON.stringify(original));
if (!run(base)) {
  console.error('FAIL: unmodified content does not validate');
  failed++;
}
for (const [name, breakIt] of Object.entries(cases)) {
  const copy = structuredClone(original);
  breakIt(copy);
  const file = join(dir, `${name.replace(/\W+/g, '-')}.json`);
  writeFileSync(file, JSON.stringify(copy));
  const caught = !run(file);
  console.log(`${caught ? 'ok  ' : 'FAIL'} ${name}`);
  if (!caught) failed++;
}
rmSync(dir, { recursive: true, force: true });
process.exit(failed ? 1 : 0);
