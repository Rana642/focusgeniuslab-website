import type { APIRoute } from 'astro';
import { site } from '../data/site';

// /ads.txt (IAB Authorized Digital Sellers). Google's line: google.com, pub-ID, DIRECT, f08c47fec0942fa0
// The publisher id comes from site.adsenseClient ('ca-pub-…' -> 'pub-…').
export const GET: APIRoute = () => {
  const pub = site.adsenseClient.replace(/^ca-/, '');
  const body = pub
    ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`
    : '# No ad networks yet. Google AdSense line is added when site.adsenseClient is set.\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
