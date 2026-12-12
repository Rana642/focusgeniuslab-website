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
<meta name="description" content="A research-mode review that wrongly claims the writers used the product.">
<link rel="canonical" href="https://x.test/research"><meta name="robots" content="noindex"></head>
<body><main><h1>Research</h1>
<article data-kind="review" data-status="published" data-method="research" data-tested-days="0" data-evidence="0">
<p>We tested it for two weeks.</p><ul class="cons"><li>One</li></ul></article>
</main></body></html>`);
writeFileSync(join(dir, 'bad.html'), `<!doctype html><html lang="en"><head><title>Bad</title>
<meta name="description" content="A deliberately bad page used to prove that the audit guard fails it.">
<link rel="canonical" href="https://x.test/bad">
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
  'claims first-hand use', 'at least 1 source',
];
const missing = expect.filter((e) => !out.includes(e));
if (r.status !== 1 || missing.length) {
  console.log(out);
  console.log(`Self-test FAILED. Exit ${r.status}. Not caught: ${missing.join('; ')}`);
  process.exit(1);
}
console.log(`Audit self-test passed: ${expect.length} rule breaks caught.`);
