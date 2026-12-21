// Single source of truth for every affiliate product and link.
// Rules (CLAUDE.md + audit): links are only built here, through affiliateUrl().
// Never paste a hoplink/promolink by hand into a page.

export type Network = 'clickbank' | 'digistore24';

export interface Product {
  id: string;
  name: string;
  network: Network;
  vendor: string;
  /** Price we can state. null = do not quote a price (send readers to the official page). */
  price: string | null;
  guarantee: string;
  format: string;
  /** One line for product cards in guides and sidebars (facts only, no claims). */
  summary: string;
  reviewSlug: string;
  /** Product card image: vendor mock-up (cropped, no third-party logos) or our own photo where the vendor bans its images. */
  image: { src: string; width: number; height: number; alt: string; /** true = our own photo, not the vendor's */ own?: boolean };
  /** Official link builder input */
  link: { base: string; placementParam?: 'tid' | 'cam' };
}

export const AFFILIATE_ID = 'shoaib642';

export const products: Record<string, Product> = {
  'genius-switch': {
    id: 'genius-switch',
    name: 'The Genius Switch',
    network: 'clickbank',
    vendor: 'thegeniusx',
    price: '$39 one-time',
    guarantee: '90-day money-back guarantee (ClickBank)',
    format: 'Digital audio, about 7 minutes a day, headphones',
    summary: 'A daily 7-minute audio track. $39 one-time, 90-day refund through ClickBank.',
    reviewSlug: 'genius-switch-review',
    image: { src: '/images/genius-switch-product.webp', width: 694, height: 473, alt: 'The Genius Switch product mock-up: a box, a disc and a phone screen' },
    link: {
      base: `https://hop.clickbank.net/?affiliate=${AFFILIATE_ID}&vendor=thegeniusx&pid=vsl`,
      placementParam: 'tid',
    },
  },
  'genius-wave': {
    id: 'genius-wave',
    name: 'The Genius Wave',
    network: 'digistore24',
    vendor: 'thegeniuswave',
    // Checked on the Digistore24 order form (product 547017) on 2026-12-18: $39.00, one line, no recurring charge
    // shown, product named "60-Day 100% Money Back Guarantee". Older pages said 90 days. Re-check before launch.
    price: '$39 one-time (order form, Dec 18, 2026)',
    guarantee: '60-day money-back guarantee (Digistore24)',
    format: 'Digital binaural-beat audio, about 7 minutes a day, headphones',
    summary: 'A daily binaural-beat audio track. $39 one-time on the order form, 60-day refund through Digistore24.',
    reviewSlug: 'genius-wave-review',
    // Our own photo, not the vendor's: the Genius Wave affiliate terms ban images the affiliate does not own (2026-12-19).
    image: { src: '/images/photos/headphones-desk-800.webp', width: 800, height: 533, alt: 'Grey over-ear headphones, a phone and a notebook on a white desk', own: true },
    // Link from the vendor's own affiliate link tool (realgeniuswave.com/DSAffiliates, read 2026-12-19):
    // https://realgeniuswave.com/DSvsl/?aff=ID&cam=CAMPAIGNKEY&pid=vsl. The campaign key shows per sale
    // in Digistore24 Reports > Transactions and is sent to GA4 as `placement` by the thank-you page tag.
    link: { base: `https://realgeniuswave.com/DSvsl/?aff=${AFFILIATE_ID}&pid=vsl`, placementParam: 'cam' },
  },
  'brain-song': {
    id: 'brain-song',
    name: 'The Brain Song',
    network: 'clickbank',
    vendor: 'brainsongx',
    // Read on thebrainsong.com (sales page, text version, FAQ, refunds page) on 2026-12-21: $39, no subscription listed,
    // sales page says 90-day guarantee but the site's refunds page says 60 days. Same vendor group as The Genius Wave,
    // whose terms ban images the affiliate does not own, so we use our own photo.
    price: '$39 one-time (sales page, Dec 21, 2026)',
    guarantee: '90-day guarantee on the sales page; the refunds page says 60 days',
    format: 'Digital audio track, once a day, headphones',
    summary: 'A daily memory audio track. $39 one-time, refund through ClickBank.',
    reviewSlug: 'brain-song-review',
    image: { src: '/images/photos/focus-reading-headphones-800.webp', width: 800, height: 533, alt: 'A young woman with headphones reads a book at a bright white desk', own: true },
    link: {
      base: `https://hop.clickbank.net/?affiliate=${AFFILIATE_ID}&vendor=brainsongx&pid=vsl`,
      placementParam: 'tid',
    },
  },
};

/** Build the outbound affiliate URL for a placement (e.g. "verdict", "table", "final"). */
export function affiliateUrl(productId: string, placement: string): string {
  const p = products[productId];
  if (!p) throw new Error(`Unknown product: ${productId}`);
  if (p.link.placementParam) {
    // Campaign keys and tids: letters and digits only (Digistore24 rule), so "mid-guide" becomes "midguide".
    const key = placement.replace(/[^A-Za-z0-9]/g, '').slice(0, 64);
    return `${p.link.base}&${p.link.placementParam}=${key}`;
  }
  return p.link.base;
}
