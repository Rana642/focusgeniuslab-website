# MEMORY.md: project state and activity log

## Current state (2026-12-06)
- 12 public pages, all indexed by Google, but Google impressions dropped to
  about 0 from 5 Aug 2026 (August 2026 update window). Before: 20-45/day.
- Lifetime: ~7 Google clicks, 2 affiliate link clicks, 0 sales.
- GA4 "Direct" traffic is mostly bots.
- Backlinks: 8 domains, spam score 59.
- ClickBank hoplinks resolve correctly. Genius Wave links match the official promolink.
- MailerLite: account 2519063, embedded form "FocusGeniusLab Home Opt-in"
  (id 206139228794389572, double opt-in) -> group "FocusGeniusLab Subscribers". Live on home page after upload.
- Digistore24 (dashboard 2026-12-06): approved for The Genius Wave. Official
  promolink = `https://ingeniuswave.com/DSvsl/#aff=shoaib642` (same as site). 0 promoclicks in last 30 days.
  Genius Wave stats: $46.77, 75% commission, ~$40.48 net/sale, 15% cart
  conversion, 7.79% cancellations, online since 2024-04-05.
- Content mix: ~85% money pages, ~15% informational.

## Decisions
- 2026-12-06: Follow docs/CHECKLIST.md in order (P0 tracking/trust, P1
  Google trust, P2 informational hub, P3 non-Google traffic, P4 product
  review). Keep current products until P4 review.

## Activity log
Format: `YYYY-MM-DD | what | why | result`

- 2026-07-15 | Site launched, GTM added | start | live
- 2026-07-28 | Discount pages, roundup, tracking.js | buy-intent pages | last content change
- 2026-12-06 | Audit with GSC, GA4, DataForSEO, PageSpeed | zero sales | traffic/trust problem, not broken links
- 2026-12-06 | Web research + checklist + CLAUDE/DESIGN/MEMORY docs; .htaccess blocks *.md and /docs | plan the fix | this PR
- 2026-12-06 | Checked Digistore24 + MailerLite dashboards (user logged in) | P0 | approved for Genius Wave and site link is the official promolink (first read wrongly as not approved, corrected); no MailerLite form; disclosures and rel=sponsored already OK
- 2026-12-06 | Created MailerLite group + embedded form, wired into index.html opt-in; success redirects to /thankyou; removed undelivered free-guide promise (home, thankyou, privacy); CSS cache-bust v=20261206 | P0 email capture | needs upload + one test signup
- 2026-12-06 | Owner wants a brand-new site on Cloudflare (old repo deletion pending confirmation). Research + checklist + stack in docs/new-site/PLAN.md | redesign | recommended Astro static on Cloudflare Workers; next = UI design after owner OK
- 2026-12-06 | Owner approved plan; asked for audit guards + start implementation. Built new-site/ (Astro 7 static, Cloudflare Workers config, products.ts, components, templates, 4 draft posts, _redirects) + guards (audit.mjs, audit-selftest.mjs, plan-guard.mjs, CI workflow, PR template, CLAUDE.md rules) | PLAN.md B+C | preview audit passes; production audit blocks launch until author/about/contact filled and reviews tested
- 2026-12-06 | Owner decided to keep focusgeniuslab.com for the new site | PLAN.md A | DNS move to Cloudflare at launch (ask first)
- 2026-12-06 | Documented why colors/fonts were chosen (new-site/DESIGN.md), contrast checked, pros green darkened to #0b6e60 to pass AA; opened GitHub Settings > Actions for owner to enable CI | owner asked | waiting on owner to allow Actions
- 2026-12-06 | Added new-site/.nvmrc (Node 22) so Cloudflare builds and local dev use the Node version Astro 7 needs | owner enabled GitHub Actions | first CI run on PR 2
- 2026-12-06 | Old site .htaccess now also blocks /new-site and /.github if the repo is uploaded to Hostinger by hand | owner enabled Actions | first CI run on PR 2
- 2026-12-07 | PR 1 merged by owner; PR 2 retargeted to main and main merged in | so CI guards run on PR 2 | waiting for checks
- 2026-12-07 | PR 2 merged; workflow now registered on main. Wired the existing MailerLite form into the new site opt-in (lazy-loaded reCAPTCHA + MailerLite JS); added workflow_dispatch so guards can be run by hand | PLAN.md C | needs one test signup after launch
- 2026-12-13 | Work moved to owner's Windows desktop (D:\Work\Projects\Affiliate Marketing\Focus Genious Lab) so the humanizer plugin can be used. Fixed new-site scripts for Windows: cross-env for PREVIEW=1, fileURLToPath in audit scripts (paths with spaces), inline empty PostCSS config so a parent folder's postcss.config is not picked up | PLAN.md C | check:preview passes on Windows; production check fails only on about/contact owner TODO text (expected)
- 2026-12-13 | Humanizer pass on new-site reader text (4 posts, home, how-we-test, reviews, opt-in, disclosure line, author meta). Removed claims the site cannot back yet ("our honest test" titles, "what we found after using it", "we only recommend what we have tested"), fixed how-we-test meta ("how we score": we do not score), 4-step home process matching how-we-test, plain wording. Facts, numbers, sources, products.ts, draft status and "to be filled/not done yet" guard text kept | owner asked: humanizer first | scanner 95-100 on all files, check:preview passes
- 2026-12-13 | Owner decided not to buy/test the products (demand is proven in their view). Switched product pages to research-based overviews: PLAN.md section 5 (decision + honest SEO trade-off + how we make up for it), CLAUDE.md/README rules, `method: tested|research` in the post schema, audit research mode (fails on first-hand claims, needs source + verdict + 2 drawbacks when published; tested mode unchanged), self-test now 15 checks, "How we test" -> "How we research" (+301), removed proof section / "not tested yet" / own-money trust row, rewrote 2 reviews + comparison with real drawbacks and research, humanizer scan 95-100 | owner decision | check:preview passes; a test publish of genius-switch-review fails only on the placeholder author
- 2026-12-13 | Owner asked to drop the "we have not used it" lines (not needed, not marketing). Removed them from both overviews, comparison, reviews page, disclosure and How we research; pages now say "This overview is based on the official pages and published research". First-hand-claim guard, drawbacks, sources and disclosure rules unchanged; PLAN.md section 5 updated | owner instruction | humanizer 95-100, check:preview passes
- 2026-12-13 | Owner asked to drop the false-claim guard and add a traffic + sales guard. Removed the first-hand phrase check (writing rule kept in CLAUDE.md). Added scripts/conversion-audit.mjs: per-post score 0-100 on SEO (keyword in title/H1/description/first 100 words, slug, 120-160 description, 3+ internal links, hub links, no orphans, 3+ FAQ), conversion (CTA above the fold, verdict CTA, 2-4 CTAs with own placements, alternatives, price/refund, pros/cons, sticky CTA, opt-in) and speed (300 KB page, 30 KB JS, image size + lazy); published <80 fails. keyword/intent on 4 posts (DataForSEO demand), new descriptions, extra FAQs, Wave alternatives section, verdict CTA moved above the details. Self-test covers 14 conversion breaks. PLAN.md section 6 lists rules + sources | owner request | all 4 posts score 100/100, check:preview passes
- 2026-12-13 | Owner asked for a suitable non-Pakistani pen name. Author is now "Daniel Hart" (id daniel-hart, Editor, initials avatar, true bio: reads research, checks sales pages and refund terms, writes guides), placeholder removed, posts default to this author. Wrote About and Contact pages. Contact email contact@focusgeniuslab.com lives only in src/data/site.ts. OWNER TODO BEFORE LAUNCH: create the contact@focusgeniuslab.com mailbox. Also fixed audit page paths on Windows (backslashes) | PLAN.md A + D | check:preview and production check both pass (production has 0 published posts until the owner approves publishing)
- 2026-12-13 | Owner said "baki ijazat hai": merged main (PR 3) into the branch, opened PR 4, then wrote 8 supporting articles chosen by DataForSEO US demand ($0.09): music for studying, white noise for studying, binaural beats for studying, binaural beats for ADHD, do binaural beats work, brown noise for focus, are binaural beats safe, pink noise vs white noise. Every fact cited (Kämpfe 2011, Perham & Currie 2014, Angwin 2017, Söderlund 2007, Nigg 2024, Kennel 2010, Malandrone 2022, Ngo 2013, Henin 2019, WHO-ITU safe listening, plus the 2 binaural reviews); pillar links all of them. Set status: published on pillar + 8 articles + 3 product pages (owner approval) | PLAN.md D | 12 posts all score 100/100 on the conversion guard, money pages 3/12 = 25%, check:preview and production check pass, humanizer 95-100. Not deployed; GitHub Actions still shows 0 runs
- 2026-12-18 | Humanizer v0.2.0 pass on new-site copy (12 posts, pages, components, site/author data): scanner + ai-pattern-auditor + meaning-keeper. Fixed a typo, 3 'not X, Y' lines, 'steady'/'matters' words, a closing moral, two 'common search' openers, passive 'can be tried'; added the missing sources block to the comparison page (its description said 'Sources included'). Kept answer boxes that open with the keyword (SEO snippet). Facts, numbers, prices, links and medical caveats unchanged. Branch built on f59cbd0, so this PR also carries the 8 articles that missed PR 4 | owner asked: apply humanizer skill to the new site | scanner 95-100 on all posts, check:preview passes
