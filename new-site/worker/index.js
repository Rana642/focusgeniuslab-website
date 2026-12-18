// Cloudflare Worker in front of the static site. It only handles /api/* (see
// run_worker_first in wrangler.jsonc); every other path is served from ./dist.
//
// /api/cb-postback: ClickBank S2S postback -> GA4 Measurement Protocol.
// ClickBank calls (Integrations > Postback/Pixels > Custom, S2S, GET):
//   https://focusgeniuslab.com/api/cb-postback?key=<CB_POSTBACK_KEY>&event={event_type}
//     &receipt={receipt_id}&earn={affiliate_earnings}&cur={currency}&tid={tid}
//     &vendor={vendor}&extclid={extclid}
// Secrets (wrangler secret put): CB_POSTBACK_KEY, GA4_API_SECRET.

const GA4_ID = 'G-MJJGV2NZ46';
const VENDOR_TO_PRODUCT = { thegeniusx: 'genius-switch' };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/cb-postback') return cbPostback(url, env);
    return env.ASSETS.fetch(request);
  },
};

async function cbPostback(url, env) {
  const q = url.searchParams;
  if (!env.CB_POSTBACK_KEY || q.get('key') !== env.CB_POSTBACK_KEY) {
    return new Response('forbidden', { status: 403 });
  }
  if (!env.GA4_API_SECRET) return new Response('not configured', { status: 503 });

  const event = (q.get('event') || '').toUpperCase();
  const receipt = q.get('receipt') || '';
  const earn = Number.parseFloat(q.get('earn') || '0') || 0;
  const currency = /^[A-Z]{3}$/.test(q.get('cur') || '') ? q.get('cur') : 'USD';
  const vendor = (q.get('vendor') || '').toLowerCase();
  const product = VENDOR_TO_PRODUCT[vendor] || vendor || 'unknown';
  const placement = (q.get('tid') || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64) || 'none';
  // extclid carries the GA client id when the hoplink was built with it; otherwise a
  // stable id per receipt keeps the hit valid (the sale just is not tied to a session).
  const extclid = (q.get('extclid') || '').match(/^\d+\.\d+$/) ? q.get('extclid') : null;
  const clientId = extclid || `cb.${receipt.replace(/[^A-Za-z0-9]/g, '') || Date.now()}`;

  // Refunds and chargebacks become GA4 refunds; any other order event (SALE, BILL, TEST...) a purchase.
  const name = /RFND|REFUND|CGBK|CHARGEBACK/.test(event) ? 'refund' : 'purchase';

  const params = {
    transaction_id: `cb-${receipt}`,
    value: name === 'refund' ? -Math.abs(earn) : earn,
    currency,
    affiliate_product: product,
    placement,
    network: 'clickbank',
  };
  // ClickBank's "Test" button sends receipt=ABC12345, vendor=vendor, tid=tid (seen 2026-12-19):
  // mark those as debug so they stay out of GA4 revenue reports (they show only in DebugView).
  const isTest = event.includes('TEST') || receipt === 'ABC12345' || vendor === 'vendor';
  if (isTest) params.debug_mode = true;

  const res = await fetch(
    `https://www.google-analytics.com/mp/collect?measurement_id=${GA4_ID}&api_secret=${encodeURIComponent(env.GA4_API_SECRET)}`,
    { method: 'POST', body: JSON.stringify({ client_id: clientId, events: [{ name, params }] }) },
  );
  return new Response(res.ok ? 'ok' : 'ga4 error', { status: res.ok ? 200 : 502 });
}
