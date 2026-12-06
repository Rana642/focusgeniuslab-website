# Research: how a successful affiliate site is built (Dec 2026)

Sources are official docs first (Google, FTC, ClickBank, Digistore24), then
well-known SEO publishers. Each rule below says where it comes from.

## 1. What our own data says (audit, 2026-12-06)

| Fact | Number | Source |
|---|---|---|
| Pages indexed | all 12 sitemap pages (checked by URL Inspection) | Google Search Console |
| Google impressions per day | 20-45 in July 2026, about 0 since 5 Aug 2026 | GSC |
| Google clicks, lifetime | about 7 | GSC |
| Affiliate link clicks (`outbound_click`) | 2 | GA4 property 545689724 |
| "Direct" GA4 visits | mostly bots (about 2 second sessions) | GA4 |
| Backlinks | 10 links, 8 domains, spam score 59 | DataForSEO |
| Mobile speed | Performance 71, SEO 100, LCP 5.6 s | PageSpeed |
| Content mix | 1 informational page vs 6 money pages | repo |
| "genius switch" US searches | ~260/mo (880 in Oct 2026) | DataForSEO |
| "genius wave" US searches | ~390/mo | DataForSEO |
| "binaural beats for focus" | ~4,400/mo | DataForSEO |
| "binaural beats" | ~40,500/mo | DataForSEO |

Conclusion: nothing is technically broken. Google stopped showing the site
around the August 2026 update window, and there was never enough traffic to
make a sale (a sale usually needs 50-100 affiliate clicks).

## 2. Google: what review and affiliate content must do

**Write high quality reviews** (developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews)
- Evaluate from the user's view, and show you are knowledgeable.
- Give evidence of your own experience: photos, audio, screenshots, links.
- Share measurements, explain what sets the product apart from competitors.
- Cover alternatives and say which option suits which person.
- Give benefits and drawbacks from your own research.
- When you call something "best", explain why with first-hand evidence.
- Quality and originality matter more than length.

**Creating helpful content** (developers.google.com/search/docs/fundamentals/creating-helpful-content)
- Who: clear bylines linked to a real author page. Never invent authors.
- How: explain how the review was made (and AI use, where readers expect it).
- Why: made to help people, not mainly to attract search visits.
- Warning signs: content made for search first, many topics hoping some
  rank, writing to a word count, entering a niche without real expertise.

**Spam policies** (developers.google.com/search/docs/essentials/spam-policies)
- Thin affiliation: affiliate pages with little original value get demoted.
- Doorway pages: many near-same pages built to rank for similar queries.
  Our two "discount" pages + two "review" pages for the same 2 products are
  close to this pattern.
- Scaled content abuse: mass-produced pages with little value.
- Link spam: bought or automated links. Paid/affiliate links need
  `rel="sponsored"` or `rel="nofollow"`.

## 3. FTC (US law): disclosures and reviews

- FTC Endorsement Guides, "what people are asking" (ftc.gov): the disclosure
  must be clear and close to the recommendation, e.g. "I get commissions for
  purchases made through links in this post". "Affiliate link" alone is not
  enough.
- FTC Consumer Reviews and Testimonials Rule (final, Aug 2024): no fake or
  invented reviews/testimonials. Star ratings must be honest and explained.

## 4. Product selection (ClickBank / Digistore24)

- ClickBank blog, gravity score: aim for gravity about 50-200 (author's
  guidance, not a rule). Very high gravity means many competing affiliates.
- ClickBank blog, how to choose products: check average $/conversion and
  make sure EPC is above your cost per click. Good funnels have a VSL,
  exit pop-up, one-time offer, order bumps and upsells.
- Digistore24 top offers (Oct 2026): Energetic Seed, The Herbal, Mobile
  Profits, Last Battery 67, NeuroMind Pro. Genius Wave is not in any of
  the monthly top lists.
- Our rule: pick a product only if (a) it has real search or social
  demand, (b) gravity 20-200 / it is on a top list, (c) its sales page
  makes no claims we cannot repeat honestly, (d) we can buy and test it.

## 5. Links and tracking

- Digistore24 help, "Getting started as an affiliate": the official link
  is `https://www.checkout-ds24.com/redir/PRODUCT-ID/AFFILIATE/CAMPAIGNKEY`
  from Marketplace > Promote now > Copy promolink. Campaign key shows in
  Reports > Transactions. Do not use link shorteners.
- Our Genius Wave product id is 547017 (from its checkout URL), so the
  link should look like
  `https://www.checkout-ds24.com/redir/547017/shoaib642/review` (confirm
  in the Digistore24 dashboard first).
- ClickBank hoplinks already use `tid=` per placement. Good.

## 6. Site structure

- Diggity Marketing, info-to-money ratio (study of 1,500+ affiliate sites
  after a core update): survivors averaged ~67% informational, ~29%
  commercial. Health/YMYL sites: 70%+ informational. New small sites can
  start near 40% commercial. We are at about 85% commercial.
- Digistore24 blog, affiliate SEO strategy 2026: topic clusters (pillar
  page + supporting pages linked both ways), buyer-intent long tail, FAQs
  in real user wording, first-hand photos and tests, author bios,
  disclosure near the top, earn niche links, write answers that AI
  Overviews can quote.
- Ahrefs, content hubs: group pages into hubs around one topic with a hub
  page linking to every subpage.

## 7. Traffic beyond Google

- ClickBank blog, bridge page: a pre-sell page between traffic and the
  offer (quiz, lead magnet, advertorial, short video), with a hook, an
  education part and one clear next step. Keep the message the same from
  ad to bridge page to sales page.
- ClickBank blog, YouTube affiliate guide and email campaign guide:
  YouTube reviews/demos and an email list are the main free channels.
- Our MailerLite form is still a placeholder, so we capture no emails.

## 8. Checklists from GitHub

- `marcobiedermann/search-engine-optimization`: well-known SEO checklist
  (unique content, titles, meta descriptions, alt text, sitemaps, mobile).
- `thedaviddias/Front-End-Checklist`: HTML/head/performance checklist.
Use these for the technical items. The site already passes most of them
(PageSpeed SEO score 100), so they are not our bottleneck.

## Source links
- https://developers.google.com/search/docs/specialty/ecommerce/write-high-quality-reviews
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://developers.google.com/search/docs/essentials/spam-policies
- https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking
- https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers
- https://clickbank.com/blog/clickbank-gravity-score
- https://www.clickbank.com/blog/how-to-choose-affiliate-products
- https://www.clickbank.com/blog/affiliate-bridge-page
- https://www.clickbank.com/blog/affiliate-marketing-on-youtube/
- https://clickbank.com/blog/affiliate-email-marketing-campaign-for-beginners
- https://help.digistore24.com/hc/en-us/articles/24291871025553-Getting-started-as-an-affiliate
- https://digistore24.com/en/blog/top-digistore24-offers/
- https://www.digistore24.com/blog/affiliate-marketing-seo-strategy/
- https://diggitymarketing.com/info-to-money-content-ratio/
- https://ahrefs.com/blog/content-hub/
- https://github.com/marcobiedermann/search-engine-optimization
- https://github.com/thedaviddias/Front-End-Checklist
- https://www.seroundtable.com/google-august-2026-spam-update-41895.html
