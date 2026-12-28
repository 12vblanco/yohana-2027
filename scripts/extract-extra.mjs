// Second pass: carousel iframes, background images, section-level backgrounds, wow-image info.
import { chromium } from 'playwright';
import { writeFileSync } from 'node:fs';
const SITE = 'https://yohanarosalesfrias.wixsite.com/yohanafrias';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(SITE, { waitUntil: 'load', timeout: 90000 });
await page.waitForTimeout(3000);
for (let y = 0; y < 11200; y += 450) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(250); }
await page.waitForTimeout(2000);
const frames = [];
for (const f of page.frames()) {
  if (!/Carousel/.test(f.url())) continue;
  const items = await f.evaluate(() => {
    const out = [];
    document.querySelectorAll('img').forEach((i) => out.push({ src: i.currentSrc || i.src, alt: i.alt }));
    return { imgs: out, text: document.body.innerText.slice(0, 3000) };
  }).catch((e) => ({ err: String(e) }));
  frames.push({ url: f.url(), ...items });
}
const bgs = await page.evaluate(() => {
  const res = [];
  document.querySelectorAll('*').forEach((el) => {
    const s = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (s.backgroundImage && s.backgroundImage !== 'none') res.push({ id: el.id, cls: el.className?.toString?.().slice(0, 40), bg: s.backgroundImage.slice(0, 300), y: Math.round(r.top + scrollY), h: Math.round(r.height), w: Math.round(r.width), opacity: s.opacity, size: s.backgroundSize, repeat: s.backgroundRepeat });
  });
  const info = [...document.querySelectorAll('[data-image-info]')].map((e) => { const r = e.getBoundingClientRect(); return { id: e.id, y: Math.round(r.top + scrollY), h: Math.round(r.height), w: Math.round(r.width), info: e.getAttribute('data-image-info').slice(0, 400) }; });
  const videos = [...document.querySelectorAll('video')].map((v) => { const r = v.getBoundingClientRect(); return { src: v.currentSrc || v.src, poster: v.poster, y: Math.round(r.top + scrollY), h: Math.round(r.height), opacity: getComputedStyle(v).opacity, parentId: v.closest('[id^=comp]')?.id }; });
  const overlays = [...document.querySelectorAll('[data-testid="colorUnderlay"],[data-testid="bgOverlay"]')].map((e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return { y: Math.round(r.top + scrollY), h: Math.round(r.height), bg: s.backgroundColor, img: s.backgroundImage.slice(0, 200), opacity: s.opacity, parent: e.closest('[id^=comp]')?.id }; });
  const anchors = [...document.querySelectorAll('[data-anchor], a[href*="#"]')].map((a) => a.outerHTML.slice(0, 200));
  return { res, info, videos, overlays, anchors };
});
writeFileSync(new globalThis.URL('./out/extra.json', import.meta.url).pathname, JSON.stringify({ frames, ...bgs }, null, 2));
await browser.close();
console.log('frames', frames.length, 'bgs', bgs.res.length, 'info', bgs.info.length, 'videos', bgs.videos.length);
