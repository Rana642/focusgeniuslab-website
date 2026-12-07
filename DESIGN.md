# DESIGN.md: look and page structure

> New site (rebuild, Dec 2026): see [new-site/DESIGN.md](new-site/DESIGN.md). This file describes the old static site.

## Visual system (from `assets/styles.css`)
- Fonts: headings `Lora` (serif), body `Open Sans`.
- Colors: navy `#0f172a` (headlines, theme), body `#1e293b`, secondary
  `#475569`, muted `#64748b`, purple `#8d5cc7`, blue `#5590d8` (links),
  teal `#26afbd`, section gray `#f1f5f9`, dividers `#e2e8f0`.
- Light, clean pages. One clear call to action per section.

## Site map (target)
```
/                        Home: who we are, how we review, start-here links
/how-we-review           Method + how we earn money (trust page)
/about, /contact, /privacy, /terms
/author/<name>           Real author bio, linked from every byline

Hub: Binaural beats & focus audio (informational pillar)
  /binaural-beats-for-focus        pillar guide
  /do-binaural-beats-actually-work (exists)
  /theta-vs-alpha-waves, /best-headphones-for-binaural-beats, ...
Hub: Reviews (money pages)
  /genius-switch-review   (merge genius-switch-discount into it)
  /genius-wave-review     (merge genius-wave-discount into it)
  /genius-switch-vs-genius-wave
  /best-brain-audio-programs-2026
```

## Page template: review page
1. H1 + one-line verdict.
2. Disclosure line (FTC wording) directly under the H1.
3. Byline (links to author page) + "last tested" date.
4. Quick verdict box: who it is for / not for, price, refund terms, CTA.
5. What it is (short, neutral).
6. How we tested (days, device, routine) + our own screenshots.
7. Results and observations, pros and cons.
8. Price and current offer (was the "discount" page).
9. Alternatives and who should pick which.
10. FAQ (real user questions).
11. Final verdict + CTA.

## Page template: informational article
H1, short answer first (quotable by AI Overviews), sections with H2 in
question wording, sources cited, a soft link to the relevant review or
comparison, email opt-in at the end.

## Components
- CTA button: one style, text says where it goes ("See the official
  Genius Switch page"). Affiliate links `rel="sponsored noopener"`.
- Verdict box, pros/cons table, FAQ accordion, email opt-in box.
- Star ratings only with a visible "how we score" note.
