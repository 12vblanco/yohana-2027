// Production build with prerendered HTML, for search engines, link previews and screen readers before JS runs.
// 1. client build -> dist/   2. server build of src/entry-server.tsx -> dist-ssr/ (deleted afterwards)
// 3. renders <App /> into dist/index.html and adds canonical URL, absolute share image, JSON-LD,
//    robots.txt and sitemap.xml. The site URL comes from SITE_URL, else Netlify's URL; without one the
//    absolute-URL tags and the sitemap are skipped (local builds).
import { createHash } from 'node:crypto';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

process.env.BUILD_TIME ??= String(Date.now());
const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssrOut = path.join(root, 'dist-ssr');

await build({ root, logLevel: 'warn' });
await build({ root, logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: ssrOut, emptyOutDir: true } });

const { render, site, resolveMedia } = await import(pathToFileURL(path.join(ssrOut, 'entry-server.js')).href);
const appHtml = render();
rmSync(ssrOut, { recursive: true, force: true });

const siteUrl = (process.env.SITE_URL || process.env.URL || '').replace(/\/$/, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const head = [];

if (siteUrl) {
  const shareAlt = `${site.meta.name}, exhibition designer`;
  head.push(
    `<link rel="canonical" href="${siteUrl}/" />`,
    `<meta property="og:url" content="${siteUrl}/" />`,
    `<meta property="og:image" content="${siteUrl}/og-image.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(shareAlt)}" />`,
    `<meta name="twitter:image" content="${siteUrl}/og-image.jpg" />`,
    `<meta name="twitter:image:alt" content="${esc(shareAlt)}" />`,
  );
}

// structured data: who the site is about (Google knowledge panel / rich results)
const photo = resolveMedia(site.about.photo.src);
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.meta.name,
  jobTitle: 'Exhibition Designer',
  description: site.meta.description,
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Edinburgh Napier University' },
  knowsAbout: ['Exhibition design', 'Museums', 'Heritage', 'Curation', 'Media production'],
  ...(siteUrl && { url: `${siteUrl}/` }),
  ...(siteUrl && photo && { image: `${siteUrl}${photo.url(640)}` }),
  ...(site.meta.instagram && { sameAs: [site.meta.instagram] }),
};
const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.meta.name,
  inLanguage: 'en-GB',
  ...(siteUrl && { url: `${siteUrl}/` }),
};
const jsonLd = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
head.push(jsonLd(person), jsonLd(website));

const indexPath = path.join(dist, 'index.html');
let html = readFileSync(indexPath, 'utf8');
const mount = '<div id="root" class="root"></div>';
if (!html.includes(mount)) throw new Error('prerender: #root mount point not found in dist/index.html');
html = html.replace(mount, `<div id="root" class="root">${appHtml}</div>`).replace('</head>', `    ${head.join('\n    ')}\n  </head>`);
writeFileSync(indexPath, html);

// the Content-Security-Policy only runs inline scripts whose hash it lists
const csp = readFileSync(path.join(root, 'netlify.toml'), 'utf8').match(/^\s*Content-Security-Policy = "(.*)"/m)?.[1] ?? '';
for (const [, attrs, code] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
  if (/\ssrc=|application\/ld\+json/.test(attrs)) continue;
  const hash = `'sha256-${createHash('sha256').update(code).digest('base64')}'`;
  if (!csp.includes(hash)) throw new Error(`prerender: inline script not allowed by the CSP. Update script-src in netlify.toml with ${hash}`);
}

writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`);
if (siteUrl) {
  const today = new Date(Number(process.env.BUILD_TIME)).toISOString().slice(0, 10);
  writeFileSync(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`,
  );
}

console.log(`prerendered dist/index.html (${(appHtml.length / 1024).toFixed(0)} KB of markup)${siteUrl ? ` for ${siteUrl}` : ', no site URL: canonical/og:url/sitemap skipped'}`);
