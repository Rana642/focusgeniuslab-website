# New Focus Genius Lab site (Astro on Cloudflare Workers)

Plan, research and checklist: [../docs/new-site/PLAN.md](../docs/new-site/PLAN.md).
Design system: [DESIGN.md](DESIGN.md). Working rules: [../CLAUDE.md](../CLAUDE.md).

## Commands (Node 22.12+)
| Command | What it does |
|---|---|
| `npm run dev` | Local site with drafts visible (http://localhost:4321) |
| `npm run check:preview` | Build with drafts + audit (what CI runs on every PR) |
| `npm run check` | Production build + audit. Must pass before launch/deploy |
| `npm run deploy` | `check` then `wrangler deploy` (only after owner approves Cloudflare setup) |

## Where things live
- `src/data/products.ts`: every product and affiliate link (only place for links).
- `src/data/authors.ts`: real author (placeholder blocks publishing).
- `src/content/posts/*.md`: guides, product overviews (`method: research`), comparison. `status: draft` until the checklist passes.
- `src/components/`: AffiliateLink, Disclosure, VerdictBox, ProsCons, CompareTable, AuthorBox, Faq, OptIn, StickyCta.
- `public/_redirects`: 301s from old site URLs.

## Audit guards
1. `scripts/audit.mjs` checks the built HTML: affiliate link rules (rel, target, ID, tid,
   built from products.ts), FTC disclosure before the first link, banned hype claims, no
   rating schema, no discount/coupon doorway pages, SEO basics, JS budget, drafts noindex,
   sitemap. Research-mode pages (`method: research`), when published, need a verdict box,
   2+ drawbacks and a source.
   Tested-mode reviews need 14+ test days and 2+ proof images. Every published post needs a real
   author. Money pages max 40% of published posts.
2. `scripts/conversion-audit.mjs` scores each post 0-100 on traffic, conversion and speed
   (PLAN.md section 6). Published under 80 = fail, draft under 80 = warning.
3. `scripts/audit-selftest.mjs` proves the audit catches 14 kinds of rule breaks and the
   conversion audit 14 more.
4. `scripts/plan-guard.mjs` (CI, every PR): PR names a PLAN.md item, MEMORY.md is updated,
   no affiliate URLs outside products.ts, publishing needs "Owner approved publish: yes".
5. `.github/workflows/new-site-guards.yml` runs all of the above.
