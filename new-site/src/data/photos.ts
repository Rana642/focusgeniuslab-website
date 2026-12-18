// Site photos (made with an image model for this site, Dec 2026). Each has -480, -800 and -1200 .webp files
// in public/images/photos/, all 3:2. Use <Photo> to render them.
export const photos = {
  'focus-reading-headphones': 'A young woman with headphones reads a book at a bright white desk',
  'headphones-desk': 'Grey over-ear headphones, a phone and a notebook on a white desk',
  'student-library-earbuds': 'A student with earbuds takes notes at a library table',
  'laptop-headphones-home': 'A woman with headphones works on a laptop in a bright home office',
  'phone-volume-earbuds': 'A hand turns down the volume on a phone next to a case of earbuds',
} as const;
export type PhotoId = keyof typeof photos;
