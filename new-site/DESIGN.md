# DESIGN.md: new site

Light, cool white, calm. One accent color. Real screenshots instead of stock "brain" art.
Tokens live in `src/styles/global.css` (`:root`).

| Token | Value | Use |
|---|---|---|
| `--bg` / `--surface` | #ffffff / #f5f7fb | page / soft sections |
| `--ink` / `--text` / `--muted` | #0b1530 / #26314d / #5b6680 | headings / body / meta |
| `--accent` | #2a5bd7 | links, buttons, verdict border |
| `--good` / `--bad` | #0f7f6f / #b4441b | pros / drawbacks |
| font | system UI stack | no web font = fast LCP |
| body size | 18px, line-height 1.7, max 70ch | readability |
| radius | 14px cards, pill buttons | |

## Page templates
- **Review**: breadcrumb, pill, H1, lede, byline (author, updated, test days, how we test) ->
  disclosure -> Quick verdict (good for / skip if / format / price / refund / CTA) ->
  pros and drawbacks -> proof (own screenshots) -> body (what it is, claims vs research,
  how we tested, price and refund, alternatives) -> FAQ -> sources -> final CTA -> author box
  -> email opt-in. Sticky CTA bar on mobile only.
- **Comparison**: table on desktop, stacked cards on mobile (Baymard), then who-should-pick-which.
- **Guide / article**: short answer box first (quotable), H2 sections, sources, soft links to
  reviews, opt-in. Sticky table of contents on desktop.
- **Home**: hero (promise + guide CTA + how we test), trust row, Start here (guides),
  Reviews, 3-step method, opt-in.

## CTA rules
One primary button style. Max 3 affiliate CTAs per review (verdict, final, sticky on mobile)
plus table buttons on comparisons. Text says where it goes ("See the official ... page").
No countdowns, stars, "only X left", or badges we did not earn.
