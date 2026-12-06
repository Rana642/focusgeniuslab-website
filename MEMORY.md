# MEMORY.md: project state and activity log

## Current state (2026-12-06)
- 12 public pages, all indexed by Google, but Google impressions dropped to
  about 0 from 5 Aug 2026 (August 2026 update window). Before: 20-45/day.
- Lifetime: ~7 Google clicks, 2 affiliate link clicks, 0 sales.
- GA4 "Direct" traffic is mostly bots.
- Backlinks: 8 domains, spam score 59.
- Genius Wave links use `#aff=shoaib642` (not the official Digistore24
  promolink). ClickBank hoplinks resolve correctly.
- MailerLite opt-in is a placeholder.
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
