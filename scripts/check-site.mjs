// Smoke test for a built/deployed site: broken images, console errors, links, key interactions.
// Usage: node scripts/check-site.mjs [url]   (default http://localhost:4173)
import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://localhost:4173';
const problems = [];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`));
page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
page.on('response', (r) => {
  if (r.status() >= 400 && new URL(r.url()).origin === new URL(url).origin) problems.push(`HTTP ${r.status()} ${r.url()}`);
});

await page.goto(url, { waitUntil: 'load' });
// scroll through so lazy images load
const h = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < h; y += 500) {
  await page.evaluate((y) => scrollTo(0, y), y);
  await page.waitForTimeout(120);
}
await page.waitForTimeout(1500);

const broken = await page.evaluate(() =>
  [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && !i.closest('[aria-hidden="true"]')).map((i) => i.currentSrc || i.src),
);
broken.forEach((b) => problems.push(`broken image: ${b}`));

// required anchors for the dot nav
for (const id of ['introduction', 'exhibition-design', 'media-production', 'talks-workshops', 'blogs-articles', 'case-study', 'contact']) {
  if (!(await page.$(`#${id}`))) problems.push(`missing anchor #${id}`);
}

// carousel: clicking the centre slide opens the lightbox
await page.evaluate(() => scrollTo(0, 0));
// hovering pauses the autoplay; then click whichever slide is in the centre (only it has an "Open …" label)
const carousel = page.locator('[aria-roledescription="carousel"]').first();
await carousel.scrollIntoViewIfNeeded();
await carousel.hover();
await page.waitForTimeout(800);
await carousel.locator('button[aria-label^="Open"]').first().click();
if (!(await page.locator('dialog[open]').count())) problems.push('carousel lightbox did not open');
await page.keyboard.press('Escape');

// video: pressing play swaps in the YouTube iframe
const play = page.locator('button[aria-label^="Play video"]').first();
await play.scrollIntoViewIfNeeded();
await play.click();
if (!(await page.locator('iframe[src*="youtube-nocookie.com/embed/"]').count())) problems.push('video iframe did not load');

// refresh: the scroll position is kept, and section links land on their section
const scrollY = () => page.evaluate(() => Math.round(window.scrollY));
const sectionTop = () => page.evaluate(() => document.getElementById('talks-workshops').getBoundingClientRect().top);
const near = (a, b) => Math.abs(a - b) <= 50;
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => scrollTo({ top: 1500, behavior: 'instant' }));
await page.waitForTimeout(800);
await page.reload({ waitUntil: 'load' });
await page.waitForTimeout(1500);
if (!near(await scrollY(), 1500)) problems.push(`refresh lost the scroll position: 1500 -> ${await scrollY()}`);
await page.goto('about:blank');
await page.goto(new URL('/#talks-workshops', url).href, { waitUntil: 'load' });
for (const step of ['section link', 'refresh on a section link']) {
  await page.waitForTimeout(2500);
  const top = await sectionTop();
  if (top < -5 || top > 150) problems.push(`${step}: #talks-workshops is ${Math.round(top)}px from the top`);
  if (step === 'section link') await page.reload({ waitUntil: 'load' });
}

// external links: warnings only (some sites block bots or are slow)
const warnings = [];
const links = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href^="http"]')].map((a) => a.href))]);
const headers = { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36' };
for (const l of links) {
  try {
    const r = await fetch(l, { redirect: 'follow', headers, signal: AbortSignal.timeout(20000) });
    if (r.status >= 400) warnings.push(`link ${r.status}: ${l}`);
  } catch (e) {
    warnings.push(`link unreachable: ${l} (${e.cause?.code ?? e.name})`);
  }
}

await browser.close();
console.log(`checked ${links.length} external links`);
if (warnings.length) console.log(`WARN (check by hand):\n${warnings.join('\n')}`);
if (problems.length) {
  console.log(problems.join('\n'));
  process.exit(1);
}
console.log('OK: no problems found');
