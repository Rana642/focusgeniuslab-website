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
  /** Official link builder input */
  link: { base: string; placementParam?: 'tid' | 'campaignkey' };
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
    price: null,
    guarantee: '90-day money-back guarantee (Digistore24)',
    format: 'Digital binaural-beat audio, about 7 minutes a day, headphones',
    summary: 'A daily 7-minute binaural-beat track. Price changes with promotions, 90-day refund through Digistore24.',
    reviewSlug: 'genius-wave-review',
    // Official promolink copied from the Digistore24 dashboard (checked 2026-12-06).
    // Campaign keys are not added until tested with Digistore24's attribution tool (CHECKLIST P0).
    link: { base: `https://ingeniuswave.com/DSvsl/#aff=${AFFILIATE_ID}` },
  },
};

/** Build the outbound affiliate URL for a placement (e.g. "verdict", "table", "final"). */
export function affiliateUrl(productId: string, placement: string): string {
  const p = products[productId];
  if (!p) throw new Error(`Unknown product: ${productId}`);
  if (p.link.placementParam === 'tid') {
    return `${p.link.base}&tid=${encodeURIComponent(placement)}`;
  }
  return p.link.base;
}
