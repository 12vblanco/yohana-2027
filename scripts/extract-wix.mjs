// Renders the Wix site headless and dumps structure, text, assets, styles and reference screenshots.
// Usage: node scripts/extract-wix.mjs
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'node:fs';

const SITE = 'https://yohanarosalesfrias.wixsite.com/yohanafrias';
const OUT = new URL('./out/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

async function autoScroll(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 150));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1500);
}

const browser = await chromium.launch();
const media = new Set();

for (const [name, width] of [['desktop', 1440], ['mobile', 390]]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.on('response', (res) => {
    const u = res.url();
    if (/video\.wixstatic\.com|\.mp4|\.pdf|filesusr\.com/.test(u)) media.add(u);
  });
  await page.goto(SITE, { waitUntil: 'load', timeout: 90000 });
  await page.waitForTimeout(4000);
  await autoScroll(page);
  // hide the Wix ad banner for reference shots
  await page.addStyleTag({ content: '#WIX_ADS{display:none!important}' });
  await page.screenshot({ path: `${OUT}ref-${name}.png`, fullPage: true });

  if (name === 'desktop') {
    const data = await page.evaluate(() => {
      const cs = (el) => {
        const s = getComputedStyle(el);
        return { font: s.fontFamily, size: s.fontSize, weight: s.fontWeight, lh: s.lineHeight, ls: s.letterSpacing, color: s.color, align: s.textAlign, transform: s.textTransform };
      };
      const sections = [...document.querySelectorAll('#PAGES_CONTAINER section, main section')].filter((s) => !s.parentElement.closest('section'));
      return sections.map((sec, i) => {
        const r = sec.getBoundingClientRect();
        const bg = getComputedStyle(sec).backgroundColor;
        const bgInner = [...sec.querySelectorAll('[data-testid="colorUnderlay"], [data-testid="bgLayers"] *')].map((e) => getComputedStyle(e).backgroundColor).filter((c) => c !== 'rgba(0, 0, 0, 0)');
        const texts = [...sec.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li')].filter((e) => e.innerText.trim() && !e.querySelector('p,li,h1,h2,h3,h4,h5,h6')).map((e) => {
          const b = e.getBoundingClientRect();
          return { tag: e.tagName.toLowerCase(), text: e.innerText.trim(), x: Math.round(b.x), y: Math.round(b.y + scrollY), w: Math.round(b.width), style: cs(e) };
        });
        const imgs = [...sec.querySelectorAll('img')].map((im) => {
          const b = im.getBoundingClientRect();
          return { src: im.currentSrc || im.src, alt: im.alt, x: Math.round(b.x), y: Math.round(b.y + scrollY), w: Math.round(b.width), h: Math.round(b.height) };
        });
        const links = [...sec.querySelectorAll('a[href]')].map((a) => ({ href: a.href, text: a.innerText.trim() || a.getAttribute('aria-label') || '' }));
        const iframes = [...sec.querySelectorAll('iframe')].map((f) => f.src || f.dataset.src || '');
        const buttons = [...sec.querySelectorAll('a[data-testid="linkElement"], button, [data-testid="buttonElement"]')].map((b) => ({ text: b.innerText.trim(), style: cs(b), bg: getComputedStyle(b).backgroundColor, border: getComputedStyle(b).border, radius: getComputedStyle(b).borderRadius }));
        return { index: i, id: sec.id, top: Math.round(r.top + scrollY), height: Math.round(r.height), bg, bgInner, texts, imgs, links, iframes, buttons };
      });
    });
    const header = await page.evaluate(() => {
      const h = document.querySelector('header, #SITE_HEADER');
      const f = document.querySelector('footer, #SITE_FOOTER');
      const pick = (el) => el && { html: el.innerText, links: [...el.querySelectorAll('a[href]')].map((a) => ({ href: a.href, text: a.innerText.trim() || a.getAttribute('aria-label') })), imgs: [...el.querySelectorAll('img')].map((i) => i.currentSrc), bg: getComputedStyle(el).backgroundColor };
      return { header: pick(h), footer: pick(f), body: getComputedStyle(document.body).backgroundColor, docHeight: document.body.scrollHeight };
    });
    writeFileSync(`${OUT}structure.json`, JSON.stringify({ header, sections: data }, null, 2));
    writeFileSync(`${OUT}page.html`, await page.content());
  }
  await page.close();
}
writeFileSync(`${OUT}media.json`, JSON.stringify([...media], null, 2));
await browser.close();

// Wix page definition (all components, texts, gallery titles/descriptions) -> wix-page.json
const html = (await import('node:fs')).readFileSync(`${OUT}page.html`, 'utf8');
const mainId = html.match(/"mainPageId":"([^"]+)"/)?.[1];
const jsonName = mainId && html.match(new RegExp(`"${mainId}":"(ff0023_[a-f0-9]+_\\d+\\.json)"`))?.[1];
if (jsonName) {
  const res = await fetch(`https://static.wixstatic.com/sites/${jsonName}.z?v=3`);
  writeFileSync(`${OUT}wix-page.json`, await res.text());
  console.log('page json', jsonName);
} else {
  console.warn('page json not found in page.html');
}
console.log('done');
