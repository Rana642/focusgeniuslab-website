import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export const PREVIEW = process.env.PREVIEW === '1';
export const MONEY_KINDS = ['review', 'comparison'] as const;

/** Published posts always; drafts only in preview builds (never in production). */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts');
  return all
    .filter((p) => PREVIEW || p.data.status === 'published')
    .sort((a, b) => b.data.updated.getTime() - a.data.updated.getTime());
}

export const isMoney = (p: Post) => (MONEY_KINDS as readonly string[]).includes(p.data.kind);
