// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL decides canonical URLs. Domain choice is still open (see docs/new-site/PLAN.md, A).
const site = process.env.SITE_URL ?? 'https://focusgeniuslab.com';

export default defineConfig({
  site,
  trailingSlash: 'never',
  build: { format: 'file' }, // /genius-wave-review.html served as /genius-wave-review (same URLs as the old site)
  // Inline (empty) PostCSS config: stops Vite from picking up a postcss.config
  // in a parent folder (e.g. when the repo is cloned inside another project).
  vite: { css: { postcss: {} } },
  // Sitemap is src/pages/sitemap.xml.ts: only published posts and indexable pages.
});
