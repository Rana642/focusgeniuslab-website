// build.format 'file' makes pathnames like /reviews.html and /index.html; the live URLs have no .html.
// Used for the canonical URL (Base.astro) and the active nav link (Header.astro), so both stay in step.
export function cleanPath(pathname: string): string {
  return pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '') || '/';
}
