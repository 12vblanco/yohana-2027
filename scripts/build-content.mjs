// Builds src/content/site.json from the Wix page JSON (scripts/out/wix-page.json)
// and the rendered page (scripts/out/page.html, for pro-gallery items).
// One-off migration tool: after the clone ships, edit site.json directly.
// Usage: node scripts/build-content.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const OUT = new URL('./out/', import.meta.url).pathname;
const ROOT = new URL('../', import.meta.url).pathname;
const wix = JSON.parse(readFileSync(`${OUT}wix-page.json`, 'utf8'));
const html = readFileSync(`${OUT}page.html`, 'utf8');
const dd = wix.data.document_data;
const get = (q) => q && dd[q.replace(/^#/, '')];
const find = (c, id) => (c.id === id ? c : (c.components || []).map((k) => find(k, id)).find(Boolean));
const comp = (id) => find(wix.structure, id);

const decode = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&#39;|&rsquo;|&lsquo;/g, '’')
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/&hellip;/g, '…')
    .replace(/&ndash;/g, '–')
    .replace(/&ntilde;/g, 'ñ')
    .replace(/&amp;/g, '&')
    .replace(/\u200b/g, '');

const paragraphs = (dataId) =>
  decode(dd[dataId].text)
    .split(/<\/(?:p|h\d)>/)
    .map((p) => p.replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').trim())
    .filter(Boolean);
const text = (dataId) => paragraphs(dataId).join('\n');

/** Parse nested <ul><li> HTML into [{ text, children }]. */
function outline(htmlStr) {
  const root = { children: [] };
  const stack = [root];
  let current = null;
  for (const tok of decode(htmlStr).split(/(<\/?(?:ul|ol|li)[^>]*>)/)) {
    if (/^<(ul|ol)/.test(tok)) { if (current) stack.push(current); }
    else if (/^<\/(ul|ol)/.test(tok)) { current = stack.length > 1 ? stack.pop() : null; }
    else if (/^<li/.test(tok)) { current = { text: '', children: [] }; stack.at(-1).children.push(current); }
    else if (/^<\/li/.test(tok)) { /* noop */ }
    else if (current) { current.text += tok.replace(/<[^>]+>/g, '').trim(); }
  }
  const clean = (n) => ({ text: n.text, ...(n.children.length ? { children: n.children.map(clean) } : {}) });
  return root.children.map(clean);
}

const imageList = (compId) =>
  get(comp(compId).dataQuery).items.map((ref) => {
    const im = get(ref);
    return { src: im.uri, w: im.width, h: im.height, title: decode(im.title || ''), description: decode(im.description || '').trim() };
  });

const linkOf = (btnCompId) => {
  const d = get(comp(btnCompId).dataQuery);
  const l = get(d.link);
  if (!l) return null;
  if (l.type === 'EmailLink') return `mailto:${l.recipient}${l.subject ? `?subject=${l.subject}` : ''}`;
  if (l.type === 'DocumentLink') return `https://static.wixstatic.com/ugd/${l.docId}`;
  return l.url;
};

// Pro-gallery items (photography, blogs) are not in the page JSON: read them from rendered HTML.
function proGalleryItems() {
  const items = [];
  const seen = new Set();
  const re = /"itemId":"([^"]+)"/g;
  let m;
  while ((m = re.exec(html))) {
    if (seen.has(m[1])) continue;
    seen.add(m[1]);
    const chunk = html.slice(m.index, m.index + 1500).split('"itemId"')[1] ?? '';
    const pick = (k) => (chunk.match(new RegExp(`"${k}":"((?:[^"\\\\]|\\\\.)*)"`)) || [])[1];
    const unesc = (s) => (s ? JSON.parse(`"${s}"`) : '');
    items.push({
      src: pick('mediaUrl'),
      w: +(chunk.match(/"width":(\d+)/) || [])[1],
      h: +(chunk.match(/"height":(\d+)/) || [])[1],
      title: unesc(pick('title')).trim(),
      description: unesc(pick('description')).trim(),
      href: unesc(chunk.match(/"link":\{[^}]*"url":"([^"]+)"/)?.[1] ?? ''),
    });
  }
  return items;
}
const pro = proGalleryItems();
const blogs = pro.filter((i) => i.title);
const photos = pro.filter((i) => !i.title).map(({ src, w, h, description }) => ({ src, w, h, alt: description }));

// Talks repeater: item order from repeater data, slide image + hover text per item.
const TALK_TITLES = {
  item1: 'Museum Interpretation: Technological and Practical Approaches',
  'item-74ea7e98-129d-4067-9f04-3bc63a5134ca': 'Museum Interpretation through Exhibition Media',
  'item-c4bf21d0-a09d-4587-bef9-0ac5050e6dce': 'Exhibition Design: Experiences in the UK through grants from The British Museum and Museum Foundation',
  'item-8f74f8fa-afb2-4f95-9e60-280cd1cefabb': 'Developing a Visual Style for Exhibitions',
  'item-f7ff63f1-79a4-46ac-90a1-49dc6b69ae6e': 'How to Make Effective Exhibition Text Layouts',
  'item-j9ples3e': 'Conceptualization of Photography Exhibitions under the Visual Anthropology Program',
  'item-j9plerjk': 'Exhibition Design 01',
  'item-j9pleqw5': 'Museum Interpretation & Audience Engagement',
  'item-lyfsvahw': 'Photography of the National Ethnographic Collection',
  'item-lyfsvbk3': 'Poster Layout for Beginners',
};
const talkImages = {};
for (const m of html.matchAll(/id="img_comp-lyfskgwr__(item[^"]*)"[\s\S]{0,4000}?static\.wixstatic\.com\/media\/(ff0023_[a-f0-9]{32}~mv2\.\w+)/g)) talkImages[m[1]] ??= m[2];
const talks = get(comp('comp-lyfskgv8').dataQuery).items.map((item) => {
  const raw = decode(dd[`dataItem-lyfu6vr8__${item}`].text);
  const hostLine = raw.replace(/<[^>]+>/g, '\n').split('\n').map((s) => s.trim()).find((s) => /^Hosts?:/.test(s)) ?? '';
  return { title: TALK_TITLES[item], image: talkImages[item], host: hostLine.replace(/^Hosts?:\s*/, ''), hostLabel: hostLine.split(':')[0], outline: outline(raw) };
});

const callout = (titleId, bodyId) => ({ title: text(titleId), body: text(bodyId) });

const site = {
  meta: {
    title: 'Yohana Frias | Exhibition Designer',
    description: 'Yohana Frias is a collaborative exhibition designer passionate about arts, culture, and museums. MA Heritage and Exhibition Design (Edinburgh Napier), British Museum ITP fellow.',
    name: 'Yohana Frias',
    emailObfuscated: 'bW9jLmxpYW1nQHNhaXJmc2VsYXNvcmFuYWhveQ==', // reversed + base64, see src/lib/email.ts
    instagram: 'http://instagram.com/yohanafrias23',
  },
  nav: [
    { id: 'introduction', label: 'Introduction' },
    { id: 'exhibition-design', label: 'Exhibition Design' },
    { id: 'media-production', label: 'Media Production' },
    { id: 'talks-workshops', label: 'Talks & Workshops' },
    { id: 'blogs-articles', label: 'Blogs & Articles' },
    { id: 'case-study', label: 'Case Study' },
    { id: 'contact', label: 'Contact Me' },
  ],
  hero: {
    intro: paragraphs('dataItem-j319atht').join(' ').replace(/\s+/g, ' '),
    headline: text('dataItem-j3196ght1'),
    video: 'ff0023_90944107d27a406b95d1bbcca78a2863',
  },
  about: {
    heading: text('dataItem-j3196gh71'),
    callout: callout('dataItem-lz8cpvks1', 'dataItem-lz8cq7w0'),
    photo: { src: 'ff0023_ab51bccaf89541c4bf34864a86906a2b~mv2.jpg', alt: 'Portrait of Yohana Frias' },
    paragraphs: paragraphs('dataItem-lz8b6dk5'),
    links: {
      itp: { label: 'British Museum ITP Bio', href: linkOf('comp-lxg70yyc') },
      napier: { label: 'Edinburgh Napier University Profile', href: linkOf('comp-mxy1g8lb') },
      portfolio: { label: 'Design Development Portfolio', href: linkOf('comp-mxyep6ou') },
    },
  },
  exhibitionDesign: {
    heading: text('dataItem-lxka7utp'),
    video: 'ff0023_14c4574d337346c0bb26889fee3778f7',
    floorPlans: { heading: text('dataItem-lxke1yuf'), items: imageList('comp-lxke19rk') },
    callout: callout('dataItem-lzmisl6r1', 'dataItem-lzmisl6y1'),
    concepts: { heading: text('dataItem-lxkehhlz'), items: imageList('comp-lxkdpd4i') },
    recent: { heading: text('dataItem-lxkatx0g'), items: imageList('comp-lxj9t3ad') },
    portfolio: { label: 'Design Development Portfolio', href: linkOf('comp-mxyeo6h0') },
  },
  mediaProduction: {
    heading: text('dataItem-lxrc0xpi1'),
    video: 'ff0023_c5a524d5a3864355ada90b9368555c15',
    callout: callout('dataItem-lzml7dyi1', 'dataItem-lzml7dyr'),
    designLayout: { heading: text('dataItem-lxkdxzmi1'), galleries: [imageList('comp-lxj5bc5x'), imageList('comp-lxj9txpv')] },
    videos: {
      heading: text('dataItem-lxkcf7w6'),
      items: [
        { youtubeId: 'SI-1fsmZJA4', title: 'Exhibition Teaser - Batanes Regional Museum' },
        { youtubeId: 'RbzqV5EzbbM', title: 'Mother Tongue Exhibition at Edinburgh Napier University' },
        { youtubeId: '5-0282lbeR8', title: 'Design Fiction - RETROSPECS' },
        { youtubeId: 'QLetJd1OQeY', title: 'Exhibition Teaser - Bugasong to Barcelona | Iloilo Regional Museum' },
        { youtubeId: '0p4zCVqL2iI', title: 'Cinematography Practice - Quezon Province' },
        { youtubeId: '4ZrEw_N1H4k', title: 'Virtual Tour of the "Binodbodan and Pinilian: Shared Textile Traditions among the Cordillera People"' },
      ],
    },
    photography: { heading: text('dataItem-lxka7vu81'), items: photos },
  },
  talks: {
    heading: text('dataItem-lxrcj10g'),
    callout: callout('dataItem-lzmjz5bk1', 'dataItem-lzmjz5bp'),
    items: talks,
  },
  blogs: { heading: text('dataItem-lxrcj7lo1'), items: blogs },
  caseStudy: {
    heading: text('dataItem-lzpwxsmn1'),
    subtitle: paragraphs('dataItem-lzpwxslz1')[0],
    abstract: paragraphs('dataItem-lzpwxslz1').slice(1).join('\n'),
    image: { src: 'ff0023_3faaf717a705411c9001b9e7bc646f80~mv2.jpg', alt: 'Cover of the dissertation "Museum Thresholds: Comparison of the two lobbies of the National Museum of Scotland"' },
    button: { label: 'Request a Copy', subject: decodeURIComponent(linkOf('comp-lzpwxsjp').split('subject=')[1] ?? '') },
  },
  contact: {
    heading: 'Planning an exhibition? Get in touch!',
    background: 'ff0023_ccf3951d5ea940238b0cbffa9b7c16d5~mv2.jpg',
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} Yohana Frias. All rights reserved.`,
    notice: 'Unauthorised use or reproduction of materials on this site is prohibited without express written permission.',
  },
};

writeFileSync(`${ROOT}src/content/site.json`, JSON.stringify(site, null, 2) + '\n');
console.log('talks', talks.length, 'blogs', blogs.length, 'photos', photos.length, 'recent', site.exhibitionDesign.recent.items.length);
