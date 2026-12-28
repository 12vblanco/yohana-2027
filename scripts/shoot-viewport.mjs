// Viewport screenshots while scrolling (captures parallax/fixed layers as users see them).
// Usage: node scripts/shoot-viewport.mjs <url> <outDir> [width] [height]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
const [url, out, w = '1440', h = '900'] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
await page.goto(url, { waitUntil: 'load', timeout: 90000 });
await page.waitForTimeout(3000);
await page.addStyleTag({ content: '#WIX_ADS{display:none!important}' });
const total = await page.evaluate(() => document.documentElement.scrollHeight);
let i = 0;
for (let y = 0; y < total; y += +h - 100) {
  await page.evaluate((y) => window.scrollTo(0, y), y);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `${out}/v${String(i++).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 60 });
}
console.log(total, i);
await browser.close();
