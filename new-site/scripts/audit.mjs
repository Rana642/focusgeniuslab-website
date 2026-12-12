#!/usr/bin/env node
// Audit guard: checks the built site (dist/) against docs/new-site/PLAN.md and CLAUDE.md rules.
// Runs in CI on every PR and before every deploy (`npm run check`). Exit code 1 = do not merge/deploy.
// Production mode is the default; PREVIEW=1 allows draft pages (they must be noindex).
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'node-html-parser';

const DIST = process.env.AUDIT_DIST ?? fileURLToPath(new URL('../dist/', import.meta.url));
const PREVIEW = process.env.PREVIEW === '1';
const AFF_ID = 'shoaib642';
const AFF_HOST = /(hop\.clickbank\.net|\.hop\.clickbank\.net|ingeniuswave\.com|checkout-ds24\.com|digistore24\.com\/redir)/i;
// Hype or unverifiable claims copied from sales pages (RESEARCH.md P1, FTC, Google spam policy)
const BANNED = [
  /\bnasa\b/i, /genius[- ]iq/i, /100% of your brain/i, /guaranteed results/i, /\bcures?\b/i,
  /clinically proven/i, /doctor[- ]recommended/i, /verified review/i, /only \d+ (left|spots)/i,
  /\bhurry\b/i, /[★⭐]/, /secret (coupon|discount)/i,
];
// Research-mode pages must not claim first-hand use (owner decision 2026-12-13, PLAN.md section 5).
const FIRST_HAND = [
  /\bwe (have |'ve )?(tested|used|tried|bought)\b/i, /\bwe('re| are) (testing|using|trying)\b/i,
  /\bour (own )?(test|tests|testing|trial)\b/i, /\bafter using\b/i, /\bin our experience\b/i,
  /\btested (it )?for \d+ days\b/i, /\bbought it\b/i, /\bhands[- ]on\b/i,
];
const MIN_TEST_DAYS = 14;
const MIN_EVIDENCE = 2;
const MAX_MONEY_SHARE = 0.4; // Diggity study: survivors ~2/3 informational (RESEARCH.md section 6)
const MAX_OWN_JS = 15 * 1024;

const errors = [];
const warnings = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
const warn = (page, msg) => warnings.push(`${page}: ${msg}`);

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

if (!existsSync(DIST)) { console.error('dist/ missing: run `npm run build` first'); process.exit(1); }
const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const published = [];
const sitemapFile = join(DIST, 'sitemap.xml');
if (!existsSync(sitemapFile)) errors.push('site: sitemap.xml missing');
const sitemapLocs = existsSync(sitemapFile) ? [...readFileSync(sitemapFile, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/\/$/, '') || '/') : [];

for (const f of files) {
  const rel = '/' + relative(DIST, f);
  if (/(discount|coupon)/i.test(rel)) err(rel, 'doorway pattern: no separate discount/coupon pages (merge into the review)');
}

for (const file of htmlFiles) {
  const page = '/' + relative(DIST, file).replace(/\.html$/, '').replace(/index$/, '');
  const raw = readFileSync(file, 'utf8');
  const root = parse(raw);
  const robots = root.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
  const noindex = /noindex/i.test(robots);
  const isDraft = !!root.querySelector('[data-draft-banner]');
  const is404 = page === '/404';

  // --- Basic SEO / a11y (Front-End Checklist, Google basics)
  if (root.querySelector('html')?.getAttribute('lang') !== 'en') err(page, 'missing <html lang="en">');
  const title = root.querySelector('title')?.text.trim() ?? '';
  if (!title || title.length > 70) err(page, `title missing or longer than 70 chars (${title.length})`);
  const desc = root.querySelector('meta[name="description"]')?.getAttribute('content') ?? '';
  if (desc.length < 50 || desc.length > 160) err(page, `meta description should be 50-160 chars (${desc.length})`);
  if (!root.querySelector('link[rel="canonical"]')) err(page, 'missing canonical');
  const h1s = root.querySelectorAll('h1').length;
  if (h1s !== 1) err(page, `needs exactly one <h1> (found ${h1s})`);
  for (const img of root.querySelectorAll('img')) if (!img.hasAttribute('alt')) err(page, `img without alt: ${img.getAttribute('src')}`);

  // --- Drafts
  if (isDraft && !noindex) err(page, 'draft page must be noindex');
  if (isDraft && !PREVIEW) err(page, 'draft page in a production build (set status: published only after the checklist passes)');
  const pagePath = page.replace(/\/$/, '') || '/';
  if (noindex && sitemapLocs.includes(pagePath)) err(page, 'noindex page is listed in the sitemap');
  if (!noindex && !is404 && !sitemapLocs.includes(pagePath)) warn(page, 'indexable page missing from sitemap');

  // --- Affiliate links (CLAUDE.md, Google link spam policy, FTC)
  const links = root.querySelectorAll('a[href]');
  const disclosure = root.querySelector('[data-disclosure]');
  let firstAffIndex = -1;
  links.forEach((a, i) => {
    const href = a.getAttribute('href');
    if (!AFF_HOST.test(href)) return;
    if (firstAffIndex < 0) firstAffIndex = i;
    if (!a.hasAttribute('data-aff')) err(page, `affiliate link not built by <AffiliateLink> / products.ts: ${href}`);
    const rel = (a.getAttribute('rel') ?? '').split(/\s+/);
    if (!rel.includes('sponsored') || !rel.includes('noopener')) err(page, `affiliate link needs rel="sponsored noopener": ${href}`);
    if (a.getAttribute('target') !== '_blank') err(page, `affiliate link needs target="_blank": ${href}`);
    if (!href.includes(AFF_ID)) err(page, `affiliate link without our ID ${AFF_ID}: ${href}`);
    if (/clickbank/i.test(href) && !/[?&]tid=[\w-]+/.test(href)) err(page, `ClickBank link without tid placement: ${href}`);
  });
  if (firstAffIndex >= 0) {
    if (!disclosure) err(page, 'has affiliate links but no FTC disclosure');
    else if (raw.indexOf('data-disclosure') > raw.indexOf('data-aff=')) err(page, 'disclosure must appear before the first affiliate link');
  }

  // --- Claims and fake trust signals (FTC reviews rule 2024, Google spam policy)
  const text = root.querySelector('main')?.text ?? '';
  for (const re of BANNED) if (re.test(text)) err(page, `banned claim/hype phrase matched ${re}`);
  const ld = root.querySelectorAll('script[type="application/ld+json"]').map((s) => s.text).join('\n');
  if (/aggregateRating|ratingValue/i.test(ld)) err(page, 'rating schema is not allowed (no self-made star ratings)');

  // --- Performance budget: our own JS
  const ownJs = root.querySelectorAll('script:not([type="application/ld+json"])').reduce((n, s) => n + s.text.length, 0);
  if (ownJs > MAX_OWN_JS) err(page, `own JS ${ownJs} bytes > budget ${MAX_OWN_JS}`);

  // --- Reviews need first-hand proof before publishing (Google review guidance)
  const art = root.querySelector('article[data-kind]');
  if (art) {
    const kind = art.getAttribute('data-kind');
    const status = art.getAttribute('data-status');
    const method = art.getAttribute('data-method') ?? 'tested';
    if (method === 'research') {
      for (const re of FIRST_HAND) if (re.test(text)) err(page, `research page claims first-hand use, matched ${re}`);
    }
    if (status === 'published') {
      published.push({ page, kind });
      if (root.querySelector('[data-author-placeholder]')) err(page, 'published with a placeholder author (fill src/data/authors.ts with a real author)');
      if (kind === 'review' && method === 'research') {
        if (!root.querySelector('[data-verdict]')) err(page, 'review without Quick verdict box');
        if (root.querySelectorAll('.cons li').length < 2) err(page, 'review needs at least 2 real drawbacks');
        if (!root.querySelectorAll('[data-sources] a').length) err(page, 'research review needs at least 1 source');
        if (/to be (filled|written)/i.test(text)) err(page, 'review still contains "to be filled/written" text');
      }
      if (kind === 'review' && method !== 'research') {
        const days = Number(art.getAttribute('data-tested-days'));
        const ev = Number(art.getAttribute('data-evidence'));
        if (days < MIN_TEST_DAYS) err(page, `review published after ${days} test days (min ${MIN_TEST_DAYS})`);
        if (ev < MIN_EVIDENCE) err(page, `review has ${ev} proof images (min ${MIN_EVIDENCE} own screenshots/photos)`);
        if (!root.querySelector('[data-verdict]')) err(page, 'review without Quick verdict box');
        const cons = root.querySelectorAll('.cons li');
        if (cons.length < 2) err(page, 'review needs at least 2 real drawbacks');
        if (/to be (filled|written)/i.test(text)) err(page, 'review still contains "to be filled/written" text');
      }
      if (kind === 'comparison' && /not done yet|to be written/i.test(text)) err(page, 'comparison still says tests are not done');
    }
  }
  if (!is404 && !noindex && root.querySelector('[data-owner-todo]')) {
    (PREVIEW ? warn : err)(page, 'owner TODO text still on an indexable page (about/contact)');
  }
}

// --- Site-level: info vs money ratio (RESEARCH.md section 6)
const money = published.filter((p) => p.kind === 'review' || p.kind === 'comparison').length;
if (published.length > 0) {
  const share = money / published.length;
  const msg = `money pages ${money}/${published.length} = ${(share * 100).toFixed(0)}% (max ${MAX_MONEY_SHARE * 100}%)`;
  if (share > MAX_MONEY_SHARE) (published.length >= 5 ? err : warn)('site', msg);
  else console.log(`ok  ${msg}`);
}

console.log(`Audited ${htmlFiles.length} pages (${PREVIEW ? 'preview' : 'production'} mode), ${published.length} published posts.`);
for (const w of warnings) console.log(`WARN  ${w}`);
for (const e of errors) console.log(`FAIL  ${e}`);
if (errors.length) { console.log(`\n${errors.length} problem(s). Fix them before merge/deploy. Rules: CLAUDE.md, docs/new-site/PLAN.md`); process.exit(1); }
console.log('Audit passed.');
