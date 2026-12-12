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
  owner: {
    id: 'owner',
    name: 'Site author (name to be set)',
    role: 'Editor',
    bio: 'Owner to fill in: real name or stable pen name, true background, why you write about focus audio. No invented degrees or titles.',
    placeholder: true,
  },
};
