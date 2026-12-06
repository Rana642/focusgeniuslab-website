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
  Every review needs first-hand proof: our own screenshots/notes.
- Never invent testimonials, authors, credentials, ratings or "studies".
  Do not copy hype claims from vendor sales pages.
- FTC disclosure near the top of every page with affiliate links.
- Every affiliate link: `target="_blank" rel="sponsored noopener"` and a
  placement id (ClickBank `tid=`, Digistore24 campaign key).
- ClickBank link format:
  `https://hop.clickbank.net/?affiliate=shoaib642&vendor=VENDOR&pid=vsl&tid=PLACEMENT`
- Digistore24: always use the promolink copied from the dashboard
  (Marketplace > Copy promo link). Genius Wave:
  `https://ingeniuswave.com/DSvsl/#aff=shoaib642`. Generic format is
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

## Deploy
Upload changed files to Hostinger `public_html`. Do not upload `docs/`,
`*.md` or `.git` (the `.htaccess` also blocks them in case they are uploaded).
