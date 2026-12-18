# CLAUDE.md: working rules for this repo

## What this is
Focus Genius Lab (focusgeniuslab.com): a static HTML affiliate site about
brain/focus audio. Earns through ClickBank and Digistore24 (affiliate ID
`shoaib642`). No build step. Files are uploaded by hand to Hostinger
(Apache, `.htaccess` gives clean URLs).

## Read first
1. [MEMORY.md](MEMORY.md): current state, decisions, activity log.
2. [docs/CHECKLIST.md](docs/CHECKLIST.md): what to do next, in order.
3. [docs/RESEARCH.md](docs/RESEARCH.md): why (Google, FTC, network docs).
4. [DESIGN.md](DESIGN.md): look, page structure, components.

## Rules
- **Log every activity** in MEMORY.md (date, what, why, result) in the same
  commit as the change.
- People-first content only (Google helpful content + review guidelines).
  New site: product pages are research-based overviews (owner decision
  2026-12-13, docs/new-site/PLAN.md section 5). Never claim we used or
  tested a product unless we really did and have the proof.
- Never invent testimonials, authors, credentials, ratings or "studies".
  Do not copy hype claims from vendor sales pages.
- FTC disclosure near the top of every page with affiliate links.
- Every affiliate link: `target="_blank" rel="sponsored noopener"` and a
  placement id (ClickBank `tid=`, Digistore24 campaign key).
- ClickBank link format:
  `https://hop.clickbank.net/?affiliate=shoaib642&vendor=VENDOR&pid=vsl&tid=PLACEMENT`
- Digistore24: always use the promolink copied from the dashboard
  (Marketplace > Copy promo link) or the vendor's own affiliate link tool. Genius Wave
  (new site, from realgeniuswave.com/DSAffiliates, 2026-12-19):
  `https://realgeniuswave.com/DSvsl/?aff=shoaib642&cam=PLACEMENT&pid=vsl`.
  Old site: `https://ingeniuswave.com/DSvsl/#aff=shoaib642`. Generic format is
  `https://www.checkout-ds24.com/redir/PRODUCT_ID/shoaib642/CAMPAIGNKEY`.
- No near-duplicate pages for the same query (no separate "discount" +
  "review" + "coupon" pages per product).
- Keep about 60%+ informational pages vs money pages.
- New page = add to `sitemap.xml` (real `lastmod`), link it from its hub
  page, add GTM snippet (GTM-NDV8LHWX) and `assets/tracking.js`.
- Do not change `lastmod` or dates without a real content change.

## Tracking
- GTM `GTM-NDV8LHWX`, GA4 property 545689724 (`G-MJJGV2NZ46`).
- `assets/tracking.js` pushes `outbound_click`, `form_submit`, `scroll_75`.
- Search Console: `sc-domain:focusgeniuslab.com`.
- New site (new-site/): no GTM (owner 2026-12-19). GA4 is loaded directly with gtag.js in
  `Base.astro` (`site.ga4Id`). Events: `outbound_click` (affiliate_product, placement,
  outbound_url, link_text), `form_submit` (only on MailerLite success), `scroll_75`.
  GA4 custom dimension `placement` exists; key events are purchase, outbound_click,
  scroll_75, form_submit.

## Deploy
New site is live on focusgeniuslab.com since 2026-12-19 (Cloudflare Workers, `cd new-site && npm run deploy`).
Old HTML site (Hostinger): upload changed files to `public_html`. Do not upload `docs/`,
`*.md` or `.git` (the `.htaccess` also blocks them in case they are uploaded).

## New site (new-site/, Astro on Cloudflare Workers)
The owner decided to rebuild the site (2026-12-06). New work happens in
`new-site/`, following [docs/new-site/PLAN.md](docs/new-site/PLAN.md).
The old HTML files stay until the new site is live and redirects work.

Audit guards (must pass, never weaken them to get green):
- Every PR: description has `Plan item: <A-E> ...` from PLAN.md, and
  MEMORY.md activity log is updated (`new-site/scripts/plan-guard.mjs`).
- `cd new-site && npm run check:preview` before every commit/PR (CI runs it).
- `npm run check` (production rules) must pass before launch or any deploy.
- Affiliate links only in `new-site/src/data/products.ts`, rendered by
  `<AffiliateLink>`.
- A post goes `status: published` only with a real author and the owner's
  OK (`Owner approved publish: yes` in the PR). `method: research` pages
  (the default for product pages now) need sources, a verdict box, 2+
  drawbacks. Do not write first-hand claims on them ("we tested", "after
  using"); the audit no longer checks this (owner 2026-12-13), so it is on
  the writer. `method: tested` pages need first-hand proof (14+ days, 2+ own
  images, real drawbacks).
- Every post needs `keyword` + `intent` and a conversion score of 80+
  (`npm run audit:conversion`, rules in PLAN.md section 6).
- To change a rule in the audit, update PLAN.md/RESEARCH.md with the reason
  first, in the same PR, and say so in the PR description.
- Ask the owner before creating a repo, a Cloudflare project, DNS changes or deploying.
