#!/usr/bin/env node
// Proves the audit guard catches rule breaks: builds a bad page and expects specific failures.
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const dir = mkdtempSync(join(tmpdir(), 'audit-'));
writeFileSync(join(dir, 'sitemap.xml'), '<urlset><url><loc>https://x.test/bad</loc></url></urlset>');
writeFileSync(join(dir, 'genius-wave-coupon.html'), '<html lang="en"><head><title>x</title></head><body><main><h1>a</h1></main></body></html>');
writeFileSync(join(dir, 'research.html'), `<!doctype html><html lang="en"><head><title>Research</title>
<meta name="description" content="A research-mode review with one drawback and no sources at all.">
<link rel="canonical" href="https://x.test/research"><meta name="robots" content="noindex"></head>
<body><main><h1>Research</h1>
<article data-kind="review" data-status="published" data-method="research" data-tested-days="0" data-evidence="0">
<ul class="cons"><li>One</li></ul></article>
</main></body></html>`);
writeFileSync(join(dir, 'bad.html'), `<!doctype html><html lang="en"><head><title>Bad</title>
<meta name="description" content="A deliberately bad page used to prove that the audit guard fails it.">
<link rel="canonical" href="https://x.test/bad.html">
<script type="application/ld+json">{"aggregateRating":{"ratingValue":5}}</script></head>
<body><main><h1>Bad</h1><h1>Two</h1>
<a href="https://hop.clickbank.net/?affiliate=shoaib642&vendor=x">buy</a>
<p>Created by a NASA scientist. Only 3 left!</p><img src="a.png">
<article data-kind="review" data-status="published" data-tested-days="0" data-evidence="0"></article>
</main></body></html>`);

const r = spawnSync('node', [fileURLToPath(new URL('./audit.mjs', import.meta.url))], { env: { ...process.env, AUDIT_DIST: dir + '/' }, encoding: 'utf8' });
const out = r.stdout + r.stderr;
const expect = [
  'doorway pattern', 'exactly one <h1>', 'img without alt', 'not built by <AffiliateLink>', 'rel="sponsored noopener"',
  'target="_blank"', 'without tid', 'no FTC disclosure', 'banned claim', 'rating schema', 'test days', 'proof images', 'Quick verdict',
  'at least 1 source', 'canonical ends in .html',
];
const missing = expect.filter((e) => !out.includes(e));
if (r.status !== 1 || missing.length) {
  console.log(out);
  console.log(`Self-test FAILED. Exit ${r.status}. Not caught: ${missing.join('; ')}`);
  process.exit(1);
}
// Conversion guard: a published money page and info page that break traffic/conversion/speed rules
const cdir = mkdtempSync(join(tmpdir(), 'conv-'));
const filler = '<p>' + 'word '.repeat(400) + '</p>';
writeFileSync(join(cdir, 'bad-review.html'), `<!doctype html><html lang="en"><head><title>Something else</title>
<meta name="description" content="Too short."></head><body><main><div class="page-head"><h1>Other</h1></div>
<article data-kind="review" data-status="published" data-method="research">${filler}
<img src="/x.png"><a href="https://hop.clickbank.net/?affiliate=shoaib642&vendor=x&tid=final" data-aff="x" data-placement="final">buy</a></article>
</main></body></html>`);
writeFileSync(join(cdir, 'bad-guide.html'), `<!doctype html><html lang="en"><head><title>Guide</title>
<meta name="description" content="Short."></head><body><main><h1>Guide</h1>
<article data-kind="pillar" data-status="published" data-keyword="guide" data-intent="info"><p>No links here.</p></article>
</main></body></html>`);
const cr = spawnSync('node', [fileURLToPath(new URL('./conversion-audit.mjs', import.meta.url))], { env: { ...process.env, AUDIT_DIST: cdir + '/' }, encoding: 'utf8' });
const cout = cr.stdout + cr.stderr;
const cexpect = [
  'no keyword', 'meta description 120-160', '3+ internal links', 'not an orphan', 'FAQ with 3+', 'CTA above the fold',
  'verdict box with CTA', '2-4 CTAs per product', 'mobile sticky CTA', 'width and height', 'lazy-load',
  'links to at least 1 review', 'email opt-in', 'under 80',
];
const cmissing = cexpect.filter((e) => !cout.includes(e));
if (cr.status !== 1 || cmissing.length) {
  console.log(cout);
  console.log(`Conversion self-test FAILED. Exit ${cr.status}. Not caught: ${cmissing.join('; ')}`);
  process.exit(1);
}
console.log(`Audit self-test passed: ${expect.length} rule breaks caught; conversion self-test: ${cexpect.length} caught.`);
