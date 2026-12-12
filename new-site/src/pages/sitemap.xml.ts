import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { authors } from '../data/authors';

// Only indexable URLs: published posts, static pages, real authors. Drafts never appear.
const STATIC = ['', '/reviews', '/how-we-research', '/disclosure', '/about', '/contact', '/privacy', '/terms'];

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('posts')).filter((p) => p.data.status === 'published');
  const urls = [
    ...STATIC.map((p) => ({ loc: p })),
    ...posts.map((p) => ({ loc: `/${p.id}`, lastmod: p.data.updated.toISOString().slice(0, 10) })),
    ...Object.values(authors).filter((a) => !a.placeholder).map((a) => ({ loc: `/author/${a.id}` })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${new URL(u.loc || '/', site)}</loc>${'lastmod' in u && u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
