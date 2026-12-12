#!/usr/bin/env node
// Conversion guard: scores every post page (0-100) on traffic (SEO), conversion and speed rules.
// Rules and sources: docs/new-site/PLAN.md section 6. Runs in `npm run check` and `check:preview`.
// Published post under MIN_SCORE = FAIL (exit 1). Draft under MIN_SCORE = WARN.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';

const DIST = process.env.AUDIT_DIST ?? fileURLToPath(new URL('../dist/', import.meta.url));
const MIN_SCORE = 80;
const MAX_PAGE_BYTES = 300 * 1024; // HTML + local CSS/JS/images
const MAX_JS_BYTES = 30 * 1024;
const FOLD = 0.25; // "above the fold" = first 25% of the <main> HTML ...
const FOLD_WORDS = 150; // ... or at most 150 visible words before it (short pages)

if (!existsSync(DIST)) { console.error('dist/ missing: run `npm run build` first'); process.exit(1); }
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const htmlFiles = walk(DIST).filter((f) => f.endsWith('.html'));
const pathOf = (f) => '/' + relative(DIST, f).replace(/\\/g, '/').replace(/\.html$/, '').replace(/(^|\/)index$/, '');
const norm = (s) => (s ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const slugify = (s) => norm(s).replace(/ /g, '-');
const cleanHref = (h) => (h ?? '').split('#')[0].split('?')[0].replace(/\.html$/, '').replace(/\/$/, '');
const localSize = (src) => {
  if (!src || !src.startsWith('/') || src.startsWith('//')) return 0;
  const p = join(DIST, cleanHref(src) === '' ? 'index.html' : src.split('?')[0]);
  return existsSync(p) && statSync(p).isFile() ? statSync(p).size : 0;
};

// Pass 1: every page's internal links, and which pages are posts (and of what kind)
const pages = htmlFiles.map((file) => {
  const raw = readFileSync(file, 'utf8');
  const root = parse(raw);
  const art = root.querySelector('article[data-kind]');
  return { file, path: pathOf(file), raw, root, art, kind: art?.getAttribute('data-kind'),
    links: root.querySelectorAll('a[href^="/"]').map((a) => cleanHref(a.getAttribute('href'))) };
});
const posts = pages.filter((p) => p.art);
const kindOf = Object.fromEntries(posts.map((p) => [p.path, p.kind]));
const isMoneyKind = (k) => k === 'review' || k === 'comparison';
const pillars = posts.filter((p) => p.kind === 'pillar').map((p) => p.path);

let failed = 0;
const lines = [];
for (const p of posts) {
  const { root, art, raw, path } = p;
  const money = isMoneyKind(p.kind);
  const status = art.getAttribute('data-status');
  const keyword = art.getAttribute('data-keyword') ?? '';
  const intent = art.getAttribute('data-intent') ?? '';
  const nk = norm(keyword);
  const checks = []; // [name, pass]
  const c = (name, pass) => checks.push([name, !!pass]);

  // --- Traffic / SEO
  const title = root.querySelector('title')?.text ?? '';
  const h1 = root.querySelector('h1')?.text ?? '';
  const desc = root.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  const lede = root.querySelector('.page-head .lede')?.text ?? '';
  const first100 = norm(`${lede} ${art.text}`).split(' ').slice(0, 100).join(' ');
  c('keyword set in frontmatter (no keyword)', nk);
  c('intent set in frontmatter (info/commercial/transactional)', ['info', 'commercial', 'transactional'].includes(intent));
  c('keyword in <title>', nk && norm(title).includes(nk));
  c('keyword in H1', nk && norm(h1).includes(nk));
  c('keyword in meta description', nk && norm(desc).includes(nk));
  c('keyword in first 100 words', nk && first100.includes(nk));
  c('slug matches keyword', nk && path.slice(1) === slugify(keyword));
  c('meta description 120-160 chars', desc.length >= 120 && desc.length <= 160);
  const artLinks = art.querySelectorAll('a[href^="/"]').map((a) => cleanHref(a.getAttribute('href'))).filter((h) => h && h !== path);
  c('3+ internal links in the article', artLinks.length >= 3);
  if (money) c('links back to the pillar guide', pillars.length === 0 || artLinks.some((h) => pillars.includes(h)));
  else c('links to at least 1 review/comparison', artLinks.some((h) => isMoneyKind(kindOf[h])));
  c('not an orphan (another page links here)', pages.some((o) => o.path !== path && o.links.includes(path)));
  if (money) c('FAQ with 3+ questions', root.querySelectorAll('.faq details').length >= 3);

  // --- Conversion
  const mainHtml = root.querySelector('main')?.innerHTML ?? raw;
  const affs = root.querySelectorAll('main a[data-aff]');
  if (money) {
    const firstAff = mainHtml.indexOf('data-aff=');
    // Above the fold: first CTA in the first 25% of <main>, or at most FOLD_WORDS visible words before it
    const wordsBefore = firstAff < 0 ? Infinity : mainHtml.slice(0, firstAff).replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length;
    c('CTA above the fold', firstAff >= 0 && (firstAff / mainHtml.length <= FOLD || wordsBefore <= FOLD_WORDS));
    if (p.kind === 'review') c('verdict box with CTA', root.querySelector('[data-verdict] a[data-aff]'));
    const byProduct = {};
    for (const a of affs) (byProduct[a.getAttribute('data-aff')] ??= []).push(a.getAttribute('data-placement'));
    const counts = Object.values(byProduct);
    c('2-4 CTAs per product with distinct placements', counts.length > 0 && counts.every((pl) => pl.length >= 2 && pl.length <= 4 && new Set(pl).size === pl.length));
    const text = norm(art.text);
    c('comparison or alternatives section', p.kind === 'comparison' || /alternativ|compar| vs /.test(text) || artLinks.some((h) => kindOf[h] === 'comparison'));
    c('price and refund info', /price/.test(text) && /refund/.test(text));
    if (p.kind === 'review') {
      c('pros and cons', root.querySelector('[data-proscons] .pros li') && root.querySelector('[data-proscons] .cons li'));
      c('mobile sticky CTA', root.querySelector('.sticky-cta a[data-aff]'));
    } else c('comparison table', root.querySelector('.compare-table'));
  } else {
    c('email opt-in on the page', root.querySelector('.optin'));
  }

  // --- Speed
  const ownJs = root.querySelectorAll('script').filter((s) => s.getAttribute('type') !== 'application/ld+json')
    .reduce((n, s) => n + (s.getAttribute('src') ? localSize(s.getAttribute('src')) : s.text.length), 0);
  const assets = [
    ...root.querySelectorAll('link[rel="stylesheet"]').map((l) => l.getAttribute('href')),
    ...root.querySelectorAll('script[src]').map((s) => s.getAttribute('src')),
    ...root.querySelectorAll('img').map((i) => i.getAttribute('src')),
  ];
  const weight = Buffer.byteLength(raw) + assets.reduce((n, a) => n + localSize(a), 0);
  c(`page weight under ${MAX_PAGE_BYTES / 1024} KB`, weight <= MAX_PAGE_BYTES);
  c(`JS under ${MAX_JS_BYTES / 1024} KB`, ownJs <= MAX_JS_BYTES);
  const imgs = root.querySelectorAll('main img');
  c('images have width and height', imgs.every((i) => i.hasAttribute('width') && i.hasAttribute('height')));
  c('images below the fold lazy-load', imgs.every((i) => mainHtml.indexOf(i.outerHTML) / mainHtml.length <= FOLD || i.getAttribute('loading') === 'lazy'));

  const passed = checks.filter(([, ok]) => ok).length;
  const score = Math.round((passed / checks.length) * 100);
  const bad = checks.filter(([, ok]) => !ok).map(([n]) => n);
  const low = score < MIN_SCORE;
  const tag = low ? (status === 'published' ? 'FAIL' : 'WARN') : 'ok  ';
  if (low && status === 'published') failed++;
  lines.push(`${tag}  ${path}  conversion score ${score}/100 (${passed}/${checks.length}, ${status})${bad.length ? `\n        missing: ${bad.join('; ')}` : ''}`);
}

console.log(`Conversion audit: ${posts.length} post pages (min score ${MIN_SCORE}).`);
for (const l of lines) console.log(l);
if (failed) { console.log(`\n${failed} published page(s) under ${MIN_SCORE}. Rules: docs/new-site/PLAN.md section 6`); process.exit(1); }
console.log('Conversion audit passed.');
