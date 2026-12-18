# DESIGN.md: new site

Light, cool white, calm. One accent color. Real screenshots instead of stock "brain" art.
Tokens live in `src/styles/global.css` (`:root`).

| Token | Value | Use |
|---|---|---|
| `--bg` / `--surface` | #ffffff / #f5f7fb | page / soft sections |
| `--ink` / `--text` / `--muted` | #0b1530 / #26314d / #5b6680 | headings / body / meta |
| `--accent` | #2a5bd7 | links, buttons, verdict border |
| `--good` / `--bad` | #0b6e60 / #b4441b | pros / drawbacks |
| font | system UI stack | no web font = fast LCP |
| body size | 18px, line-height 1.7, max 70ch | readability |
| radius | 14px cards, pill buttons | |

## Page templates
- **Review**: breadcrumb, pill, H1, lede, byline (author, updated, test days, how we test) ->
  disclosure -> Quick verdict (good for / skip if / format / price / refund / CTA) ->
  pros and drawbacks -> proof (own screenshots) -> body (what it is, claims vs research,
  how we tested, price and refund, alternatives) -> FAQ -> sources -> final CTA -> author box
  -> email opt-in. Sticky CTA bar on mobile only.
- **Comparison**: table on desktop, stacked cards on mobile (Baymard), then "Which one fits you" cards with a CTA each.
- **Guide / article**: short answer box first (quotable), H2 sections, sources, soft links to
  reviews, opt-in. Sticky table of contents on desktop.
- **Home**: hero (promise + guide CTA + compare CTA), trust row, Reviews and comparisons,
  Free guides, 3-step method, opt-in.

## Images
Vendor product images only as mock-ups with a caption saying the product is a digital download.
Crop out third-party logos (NASA, universities) and badges that may be out of date (guarantee seals).
Our own diagrams are SVG in the site's colors (`public/images/*.svg`).
Logo: `public/images/logo.webp`, the brain icon and wordmark from the old site, background removed. Favicons come from the same icon.
Photos: light, cool-white scenes made with an image model, saved as WebP at 480, 800 and 1200 px in `public/images/photos/`. Add the id and alt text in `src/data/photos.ts`, then use `<Photo>` or a post's `photo:` field. No people shown as customers and no product claims in a photo.

## Email opt-in
Offers the free 7-day focus audio test (`/free/7-day-focus-test`, noindex, plus a PDF in
`public/downloads/`). The success message links to it right away; the MailerLite double opt-in
email is for the newsletter. Regenerate the PDF from the page after editing it (print styles are
in global.css).

## CTA rules
One primary button style. Reviews: verdict, final, plus one that follows the reader
(sticky bar on mobile, shown only after the verdict button scrolls away; sidebar box on desktop),
so a reader sees at most 3 on any screen. Comparisons: table/cards plus one "Which one fits you"
card per product. Guides have no affiliate links: a mid-article "Thinking about a paid program?"
card links to our overviews, so readers see the drawbacks first. Text says where it goes ("See the official ... page").
No countdowns, stars, "only X left", or badges we did not earn.

## Why these colors and fonts (decided 2026-12-06)
- **Light and cool white, not cream/yellow.** The old site used cream (#fffeec) and warm
  yellow, which looked like a sales page. Review sites people trust (Wirecutter style) use
  white space and one calm color, so the content and proof stand out, not the decoration.
- **One blue accent (#2a5bd7).** Blue reads as calm and trustworthy and is the color people
  expect for links. Using it only for links and buttons means the eye goes straight to the
  next action. Purple/teal from the old site were dropped to keep one clear CTA color.
- **Green and orange only for pros and drawbacks.** Readers understand "good / careful"
  at a glance; nothing else uses these colors.
- **Contrast checked (WCAG AA needs 4.5:1 for text):** ink on white 18.0, body text 12.9,
  muted 5.7, accent link 5.9, white on blue button 5.9, drawbacks orange 5.0, pros green
  raised to #0b6e60 so it also passes.
- **System font (no web font).** It shows the phone's or computer's own font (San
  Francisco on iPhone/Mac, Segoe UI on Windows, Roboto on Android). No font download,
  so pages load faster (old site LCP was 5.6 s on mobile; target is under 2.5 s, web.dev)
  and text never jumps when a font arrives. The old Lora serif + Open Sans pair needed two
  font downloads.
- **18px body text, 1.7 line height, max ~70 characters per line** for easy reading on
  phones and for older readers.
- All values live in `src/styles/global.css` (`:root`), so changing a color or font is a
  one-line edit.
