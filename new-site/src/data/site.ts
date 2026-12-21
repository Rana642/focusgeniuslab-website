export const site = {
  name: 'Focus Genius Lab',
  tagline: 'Focus audio, checked against research',
  // GA4 property 545689724, loaded directly with gtag.js (owner 2026-12-19: no GTM on the new site).
  // Events: outbound_click (affiliate_product, placement), form_submit, scroll_75.
  ga4Id: 'G-MJJGV2NZ46',
  // Google AdSense publisher id, e.g. 'ca-pub-1234567890123456' (AdSense > Account > Account information).
  // Empty = no AdSense code, no verification tag, and /ads.txt only holds a comment.
  // When set: verification meta tag on every page, Auto ads script on indexable pages only
  // (not on noindex pages such as 404 and the free test page), and /ads.txt gets the Google line.
  adsenseClient: '',
  // Only place the contact email is set. Owner must create this mailbox before launch.
  contactEmail: 'contact@focusgeniuslab.com',
  // MailerLite form "FocusGeniusLab Home Opt-in" (double opt-in), copied from the old site's embed (2026-12-06).
  mailerlite: {
    embedId: '49562211',
    action: 'https://assets.mailerlite.com/jsonp/2519063/forms/206139228794389572/subscribe',
    recaptchaSiteKey: '6Lf1KHQUAAAAAFNKEX1hdSWCS3mRMv4FlFaNslaD',
    webformsJs: 'https://groot.mailerlite.com/js/w/webforms.min.js?v83147fa8ce2d95cb73ece7f28b469519',
  },
  disclosure:
    'We earn a commission if you buy through links on this page. You pay the same price, and the commission does not change what we write.',
};

export const nav = [
  { href: '/binaural-beats-for-focus', label: 'Focus audio guide' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/genius-switch-vs-genius-wave', label: 'Compare' },
  { href: '/how-we-research', label: 'How we research' },
];
