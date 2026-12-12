export const site = {
  name: 'Focus Genius Lab',
  tagline: 'Focus audio, checked against research',
  // Existing Google Tag Manager container (pushes outbound_click / form_submit / scroll_75).
  gtmId: 'GTM-NDV8LHWX',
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
