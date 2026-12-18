# New affiliate website: research, checklist, stack (Dec 2026)

Goal: replace focusgeniuslab.com with a completely new site on Cloudflare.
Niche stays brain/focus audio (The Genius Switch on ClickBank, The Genius
Wave on Digistore24, affiliate ID `shoaib642`). The old repo stays until the
owner confirms deletion. Earlier findings (Google, FTC, networks, our audit)
are in [../RESEARCH.md](../RESEARCH.md) and are not repeated here.

## 1. What successful affiliate sites have in common

From Google's own guidance (sources at the end) plus what top review sites
(Wirecutter-style) do:

1. **A real reason to trust the site.** Real author with a bio page, a
   "How we test" page, a clear "how we make money" note. (Google: Who / How
   / Why; FTC disclosure.)
2. **First-hand evidence on every review.** Own screenshots, member-area
   photos, listening log, measured results, honest drawbacks. Google's review
   guidance asks for exactly this; copy from sales pages is "thin affiliation".
3. **Help first, sell second.** Most pages answer questions (binaural beats,
   focus music, sleep, study). Money pages are fewer and link from them.
   Old audit: we were ~85% money pages; target 60-70% informational.
4. **One topic hub.** A pillar guide, supporting articles, one review per
   product, one comparison, all linked both ways.
5. **No doorway pages.** One review page per product (discount info is a
   section inside it, not a separate page).
6. **Fast and simple.** Pass Core Web Vitals: LCP <= 2.5 s, INP <= 200 ms,
   CLS <= 0.1 (web.dev). Old site: LCP 5.6 s on mobile.
7. **Own audience.** Email list and YouTube/Pinterest so we do not depend
   only on Google (Google's Aug 2026 changes took our impressions to ~0).

## 2. UI/UX patterns that convert on review sites

| Pattern | Why | Source / note |
|---|---|---|
| "Quick verdict" box at the top: who it is for, who should skip it, price, guarantee, one button | Most readers skim; give the answer first | Google review guidance: say who each option suits |
| Pros and cons list with our own drawbacks | Trust; required by Google review guidance | Google |
| Comparison table (2-3 products, key facts) on desktop; stacked cards on mobile | 67% of users used comparison features in testing; on mobile few did, so cards there | Baymard |
| Disclosure line right under the title | FTC: clear and close to the link | FTC Endorsement Guides |
| Author box + "last tested" date + "how we tested" link | E-E-A-T signals | Google helpful content |
| One clear CTA style, repeated 3 times max (verdict, after proof, end) | Less choice friction | common practice |
| Sticky mobile CTA bar on review pages only | Thumb reach on mobile | common practice, test it |
| Table of contents + short sections + FAQ in real user wording | Skimmable; matches People Also Ask / AI answers | Digistore24 SEO blog |
| Email opt-in with a real lead magnet (e.g. 7-day focus audio plan) | Builds own audience | ClickBank email guide |
| No fake urgency, fake countdowns, invented stars or testimonials | FTC reviews rule (2024) + Google spam policy | FTC / Google |

Look and feel: light, clean, cool white with one accent color; real photos
or screenshots instead of stock "brain" art; system or one variable font;
readable body text (18 px on mobile); high contrast.

## 3. Stack options on Cloudflare

| Option | Good | Bad | Fit |
|---|---|---|---|
| **Astro (static) on Cloudflare Workers + Static Assets** | Content-first, ships ~0 JS by default, Markdown/MDX content collections, built-in sitemap/RSS integrations, image optimisation. Cloudflare's current Astro guide deploys to Workers. Static asset requests on Workers are free. | Needs a build step (GitHub -> Cloudflare auto build solves it) | **Recommended** |
| Astro on Cloudflare Pages | Same as above, simple Git deploys | Cloudflare now points new framework guides to Workers; Workers has the broader feature set | OK, but Workers is the forward path |
| Next.js on Workers (OpenNext) | Big ecosystem | Heavy for a content site, more JS, more moving parts | No |
| Hugo / 11ty static | Very fast builds | Fewer ready components/islands, less typed content | Fine, but Astro is easier to grow |
| WordPress elsewhere + Cloudflare CDN | Familiar editor | Not on Cloudflare, plugins, security, slower | No |

**Recommended stack**
- Astro 6 (static output), TypeScript, content collections (Markdown/MDX)
  for articles and reviews; product data (links, price, vendor, tid) in one
  typed file so every affiliate link is built in one place.
- Styling: plain CSS with design tokens (or Tailwind if preferred). No UI
  framework needed; small interactive bits as Astro islands only if needed.
- Hosting: Cloudflare Workers with Static Assets, deployed from GitHub
  (Workers Builds) so every push to `main` goes live; preview URL per branch.
- Extras on Cloudflare: Web Analytics (free, cookie-less), redirects file
  for old URLs (301 from old focusgeniuslab.com paths), optional small
  Worker route `/go/<product>` for clean affiliate redirects + click logging
  (keep `rel="sponsored"`).
- Keep GTM/GA4 (GTM-NDV8LHWX, GA4 545689724) and MailerLite form, or move to
  lighter Cloudflare Web Analytics + GA4 only.
- Domain: move focusgeniuslab.com DNS to Cloudflare (keeps age and links)
  unless the owner wants a new brand name. Decide before launch.

## 4. Checklist for the new site

### A. Decisions (owner)
- [x] Keep domain focusgeniuslab.com (owner decided 2026-12-06).
- [x] Author: stable pen name "Daniel Hart" (owner asked for a non-Pakistani pen name, 2026-12-13); bio states only what the editor does.
- [x] Approve stack (Astro + Cloudflare Workers). Owner approved plan 2026-12-06.
- [ ] OK to create a new GitHub repo and a Cloudflare project.
- [ ] Old repo: delete only after the new site is live and redirects work.

### B. Design first (next step)
- [x] DESIGN.md for the new site: colors, type, spacing, components (new-site/DESIGN.md).
- [x] Built as real templates (preview build with drafts): home, review, comparison,
      guide, author, how-we-test. [ ] Owner approves the look.

### C. Build
- [x] Astro project, product data file, link component (tid / campaign key,
      `rel="sponsored noopener"`, `target="_blank"`).
      2026-12-19: Genius Wave link now comes from the vendor's own affiliate link
      tool (`realgeniuswave.com/DSvsl/?aff=ID&cam=KEY&pid=vsl`), so each button
      sends its placement as the Digistore24 campaign key. The audit's affiliate
      host list gains `realgeniuswave.com` so these links stay checked (no rule
      is loosened).
      2026-12-19 (launch SEO audit): canonicals were /page.html, which 307-redirects
      to /page, and Google ignores a canonical that redirects. Canonical and og:url now
      use the clean URL, and `audit.mjs` gains a rule: canonical must not end in .html
      (a stricter rule, nothing loosened).
- [x] Page templates: home, hub/pillar, article, review, comparison, author,
      how we test, disclosure, privacy, terms, contact, 404.
- [x] Components: quick verdict, pros/cons, comparison table + mobile cards,
      author box, FAQ (FAQPage schema only where it fits), TOC, opt-in, CTA.
- [ ] SEO: titles, meta, canonical, sitemap, robots, Open Graph, Review /
      Article / Person schema only with honest data.
- [ ] Performance: images AVIF/WebP with sizes, no layout shift, fonts
      preloaded; target Lighthouse 95+ mobile, LCP < 2.5 s.
- [ ] Accessibility: contrast, alt text, keyboard focus, headings order.
- [x] Tracking: outbound_click, form_submit, scroll depth (same GTM container).
- [x] Audit guards: audit.mjs + self-test + plan-guard + CI workflow (new-site/README.md).
- [x] MailerLite form (same form as old site) wired in OptIn, scripts lazy-loaded.

### D. Content (honest, first-hand)
- [x] ~~Buy and test both products~~ Owner decided 2026-12-13: research-based product pages instead (section 5).
- [x] 1 overview per product, 1 comparison, pillar "binaural beats for focus"
      + 8 supporting articles (2026-12-13, keywords from DataForSEO US volume:
      music for studying 27,100; pink noise vs white noise 4,400; white noise
      for studying 2,900; binaural beats for studying 1,000; binaural beats
      ADHD 1,000; do binaural beats work 880; brown noise for focus 590; are
      binaural beats safe 140). All published in the repo (owner OK); not deployed.
- [ ] Author page + How we research page + disclosure page.

### E. Launch
- [ ] Deploy preview, check all links with both networks' test tools.
- [ ] 301 redirects old URLs -> new URLs; discount pages -> review sections.
- [ ] Move DNS to Cloudflare, go live, submit sitemap in GSC, watch errors.
- [ ] Log everything in MEMORY.md.

## 5. Decision 2026-12-13: research-based product pages (no own testing)

The owner decided not to buy or test the products. Their reasoning: the
products sell well, so demand is proven. Product pages therefore become
research-based overviews instead of first-hand reviews.

**What a product page contains:** what it is, format, price and refund
terms (from the official pages), what the sales page claims vs what
published research says (with sources), who it may suit or should skip
it, at least 2 drawbacks, alternatives (free options first), FAQ.
Owner update 2026-12-13: pages do not state "we have not used it"; they
are written in a neutral research voice ("This overview is based on the
official pages and published research") and never claim or imply use.

**Trade-off (honest):** Google's review guidance rewards first-hand
evidence (own photos, measurements, use over time). Pages without it may
rank lower than tested reviews and are closer to what Google calls thin
affiliate content. Product demand also says nothing about whether the
product works for a reader. To make up for it:
- stronger informational content (pillar guide + 6-10 supporting
  articles), so money pages stay under 40% of published posts;
- original work Google cannot find elsewhere: our own comparison tables,
  plain summaries of the research, own diagrams and images;
- never imply testing: no "we tested", "our test", "after using".

**Audit changes (same PR):** posts get `method: tested | research`
(default `tested`, the old strict rules). `research` pages skip the
14-day / 2-image proof rule, but need at least 1 source, a verdict box and 2+ drawbacks. Everything else
stays: disclosure, banned hype, no rating schema, real author, owner
publish sign-off. "How we test" became "How we research"
(/how-we-test 301 to /how-we-research).

If the owner later tests a product, switch that page to `method: tested`
and add the proof; the old rules then apply again.

Owner update 2026-12-13 (later the same day): the owner asked to remove
the audit check that failed research pages on first-hand phrases ("we
tested", "after using"). Removed. The writing rule stays in CLAUDE.md:
pages do not say we used or tested a product, because we have not.

## 6. Conversion guard (owner request 2026-12-13)

The owner asked for a guard focused on traffic and sales instead.
`new-site/scripts/conversion-audit.mjs` scores every post page 0-100
(share of checks passed). A published page under 80 fails the build; a
draft under 80 is a warning. It runs in `npm run check` and
`npm run check:preview`. Each post sets `keyword` (main search term,
demand from DataForSEO in docs/RESEARCH.md) and `intent`
(info / commercial / transactional).

| Group | Check | Source / reason |
|---|---|---|
| Traffic | keyword in title, H1, meta description | Google title links + snippet docs: titles and descriptions should describe the page in the words people search |
| Traffic | keyword in the first 100 words (lede + article) | SEO convention, not a Google rule; matches what the reader came for |
| Traffic | slug = keyword | Google SEO starter guide: descriptive URLs |
| Traffic | meta description 120-160 characters | convention; Google cuts long snippets, our base audit already needs 50-160 |
| Traffic | 3+ internal links; info page links a review/comparison; money page links the pillar; no orphan pages | Google SEO starter guide: link related pages so people and Google find them; topic hub (section 1) |
| Traffic | money page FAQ with 3+ questions | real buyer questions (price, refund, "is it a scam") match search queries |
| Conversion | first CTA above the fold (first 25% of `<main>` or at most 150 visible words before it) | most readers skim (section 2) |
| Conversion | review: verdict box with a CTA, pros and cons, mobile sticky CTA | section 2 UI patterns |
| Conversion | 2-4 CTAs per product, each with its own placement id | "one CTA style, max 3 times" (section 2) + tid tracking per placement |
| Conversion | comparison or alternatives section; price and refund info | Baymard: comparison features; buyers check price and guarantee first |
| Conversion | info page: email opt-in | own audience (section 1, point 7) |
| Speed | page weight under 300 KB (HTML + local CSS/JS/images), JS under 30 KB | Core Web Vitals (web.dev) |
| Speed | images have width/height; images below the fold lazy-load | web.dev: optimize CLS; browser-level lazy loading |

Sources for this section:
- Google title links: https://developers.google.com/search/docs/appearance/title-link
- Google snippets / meta description: https://developers.google.com/search/docs/appearance/snippet
- Google SEO starter guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- web.dev, optimize CLS: https://web.dev/articles/optimize-cls
- web.dev, browser-level image lazy loading: https://web.dev/articles/browser-level-image-lazy-loading

## Sources
- Google, write high quality reviews: https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews
- Google, creating helpful content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google, spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Google, site reputation policy update (Aug 2026): https://developers.google.com/search/blog/2026/08/update-site-reputation-policy
- FTC Endorsement Guides Q&A: https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking
- Baymard, comparison features: https://baymard.com/blog/provide-comparison-features
- web.dev, Core Web Vitals thresholds: https://web.dev/articles/defining-core-web-vitals-thresholds
- Cloudflare, Astro on Workers: https://developers.cloudflare.com/workers/framework-guides/web-apps/astro
- Cloudflare, migrate from Pages to Workers: https://developers.cloudflare.com/workers/static-assets/migrate-from-pages/
- Cloudflare, Workers vs Pages compatibility: https://developers.cloudflare.com/workers/static-assets/compatibility-matrix
- Digistore24 affiliate SEO strategy: https://www.digistore24.com/blog/affiliate-marketing-seo-strategy/
- ClickBank email campaign guide: https://clickbank.com/blog/affiliate-email-marketing-campaign-for-beginners
