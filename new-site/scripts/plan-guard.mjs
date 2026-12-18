#!/usr/bin/env node
// Plan guard: makes sure every pull request follows docs/new-site/PLAN.md and the logging rule.
// Used by .github/workflows/new-site-guards.yml. Locally: BASE=origin/main node new-site/scripts/plan-guard.mjs
import { execSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';

const repo = execSync('git rev-parse --show-toplevel').toString().trim();
const base = process.env.BASE ?? 'origin/main';
const errors = [];

const changed = execSync(`git diff --name-only ${base}...HEAD`, { cwd: repo }).toString().split('\n').filter(Boolean);
console.log(`Changed files vs ${base}: ${changed.length}`);

// 1. Every PR logs its activity in MEMORY.md (owner's standing rule)
if (changed.length && !changed.includes('MEMORY.md')) errors.push('MEMORY.md activity log was not updated in this PR');

// 2. PR description names the plan item it works on
const plan = readFileSync(`${repo}/docs/new-site/PLAN.md`, 'utf8');
const sections = [...plan.matchAll(/^### ([A-Z])\. (.+)$/gm)].map((m) => m[1]);
let body = process.env.PR_BODY ?? '';
if (!body && process.env.GITHUB_EVENT_PATH && existsSync(process.env.GITHUB_EVENT_PATH)) {
  body = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')).pull_request?.body ?? '';
}
const item = body.match(/^Plan item:\s*([A-Z])\b/im);
if (!item) errors.push('PR description needs a line "Plan item: <letter> ..." pointing to a section in docs/new-site/PLAN.md');
else if (!sections.includes(item[1].toUpperCase())) errors.push(`Plan item ${item[1]} does not exist in PLAN.md (sections: ${sections.join(', ')})`);

// 3. Affiliate links only live in src/data/products.ts
const AFF = /(hop\.clickbank\.net|ingeniuswave\.com|realgeniuswave\.com|checkout-ds24\.com)/;
for (const f of changed.filter((f) => f.startsWith('new-site/src/') && f !== 'new-site/src/data/products.ts')) {
  if (existsSync(`${repo}/${f}`) && AFF.test(readFileSync(`${repo}/${f}`, 'utf8'))) errors.push(`${f}: affiliate URL outside src/data/products.ts`);
}

// 4. Publishing a post needs the owner's sign-off line in the PR body
const publishes = changed.filter((f) => f.startsWith('new-site/src/content/posts/') && existsSync(`${repo}/${f}`) && /^status:\s*published/m.test(readFileSync(`${repo}/${f}`, 'utf8')));
if (publishes.length && !/^Owner approved publish:\s*yes/im.test(body)) errors.push(`publishes ${publishes.join(', ')} but PR body lacks "Owner approved publish: yes"`);

for (const e of errors) console.log(`FAIL  ${e}`);
if (errors.length) process.exit(1);
console.log('Plan guard passed.');
