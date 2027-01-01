// Accessibility audit (axe-core, WCAG 2.2 AA + best practices) at desktop and phone widths.
// Usage: node scripts/a11y.mjs [url]   (default http://localhost:4173). Exits 1 on any violation.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://localhost:4173';
const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const browser = await chromium.launch();
let failed = false;

for (const [name, viewport] of [
  ['desktop', { width: 1440, height: 900 }],
  ['phone', { width: 390, height: 844 }],
]) {
  // bypassCSP: axe is injected as an inline script, which the site's own policy blocks
  const page = await browser.newPage({ viewport, reducedMotion: 'reduce', bypassCSP: true });
  await page.goto(url, { waitUntil: 'load' });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 600) {
    await page.evaluate((y) => scrollTo(0, y), y);
    await page.waitForTimeout(100);
  }
  await page.waitForTimeout(800);
  await page.addScriptTag({ content: axeSource });
  const results = await page.evaluate(() =>
    // @ts-ignore axe is injected above
    window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }),
  );
  for (const v of results.violations) {
    failed = true;
    console.log(`\n[${name}] ${v.impact} ${v.id}: ${v.help}`);
    for (const n of v.nodes.slice(0, 6)) console.log(`   ${n.target.join(' ')}\n     ${n.failureSummary?.split('\n').slice(1, 3).join(' | ')}`);
    if (v.nodes.length > 6) console.log(`   … ${v.nodes.length - 6} more`);
  }
  console.log(`\n[${name}] ${results.violations.length} violation types, ${results.incomplete.length} need review, ${results.passes.length} passed`);
  await page.close();
}

await browser.close();
process.exit(failed ? 1 : 0);
