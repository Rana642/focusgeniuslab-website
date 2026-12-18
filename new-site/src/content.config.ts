import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(50).max(160),
    /** info = helps readers (no affiliate CTA needed); money = review/comparison/roundup */
    kind: z.enum(['pillar', 'article', 'review', 'comparison']),
    status: z.enum(['draft', 'published']).default('draft'),
    author: z.string().default('daniel-hart'),
    updated: z.coerce.date(),
    hub: z.string().optional(),
    /** Products this page links to (ids from src/data/products.ts) */
    products: z.array(z.string()).default([]),
    /** Short answer shown first (articles) */
    answer: z.string().optional(),
    verdict: z
      .object({
        summary: z.string(),
        bestFor: z.string(),
        skipIf: z.string(),
      })
      .optional(),
    /** tested = we used it (needs testing.days + evidence). research = overview from the sales page,
     *  official terms and published research; must not claim personal use (audit guard). */
    method: z.enum(['tested', 'research']).default('tested'),
    /** Primary search term (conversion audit: title, H1, description, slug, first 100 words) */
    keyword: z.string().optional(),
    intent: z.enum(['info', 'commercial', 'transactional']).optional(),
    pros: z.array(z.string()).default([]),
    cons: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    /** First-hand proof. Reviews cannot be published without it (audit guard). */
    testing: z
      .object({
        days: z.number().int().min(0),
        evidence: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string() })).default([]),
        method: z.string().optional(),
      })
      .default({ days: 0, evidence: [] }),
    /** Rows for the comparison table (comparison pages) */
    compare: z.array(z.object({ label: z.string(), values: z.record(z.string(), z.string()) })).default([]),
    /** Header photo id from src/data/photos.ts (guides and articles) */
    photo: z.string().optional(),
    /** Comparison pages: who should pick which product (one card + CTA each) */
    picks: z.array(z.object({ product: z.string(), fit: z.string() })).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { posts };
