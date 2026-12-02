import { getCollection } from 'astro:content';

export const topics = [
  { slug: 'ml', title: 'Machine learning' },
  { slug: 'stats', title: 'Statistics' },
  { slug: 'it', title: 'Information theory' },
  { slug: 'vae', title: 'Variational autoencoders' },
  { slug: 'paper-reviews', title: 'Paper reviews' },
];

export async function publishedNotes() {
  return (await getCollection('notes', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
