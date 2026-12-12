// Real author only (Google helpful content: "Who"). Never invent credentials.
// placeholder: true blocks publishing any review (audit guard) until the owner fills this in.
export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo?: string;
  placeholder?: boolean;
}

export const authors: Record<string, Author> = {
  // Stable pen name chosen with the owner (2026-12-13). The bio states only what the editor really does.
  'daniel-hart': {
    id: 'daniel-hart',
    name: 'Daniel Hart',
    role: 'Editor',
    bio: 'Daniel Hart is the editor of Focus Genius Lab. Daniel reads the published research on binaural beats and focus music, checks vendor sales pages and refund terms, and writes plain-English guides and comparisons so readers can decide before they buy.',
  },
};
