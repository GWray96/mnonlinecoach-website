import { getCollection, type CollectionEntry } from 'astro:content';

export async function getPublishedBlog(): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

export async function getPublishedResources(): Promise<CollectionEntry<'resources'>[]> {
  const items = await getCollection('resources', ({ data }) => !data.draft);
  return items.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

export async function getCalculators(): Promise<CollectionEntry<'calculators'>[]> {
  const items = await getCollection('calculators');
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function getServices(): Promise<CollectionEntry<'services'>[]> {
  const items = await getCollection('services');
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function getLocations(): Promise<CollectionEntry<'locations'>[]> {
  return getCollection('locations', ({ data }) => !data.draft);
}

export async function getSuburbLocations() {
  const all = await getLocations();
  return all.filter((l) => l.data.areaType === 'suburb');
}

export async function getOnlineCityLocations() {
  const all = await getLocations();
  return all.filter((l) => l.data.areaType === 'online-city');
}

export async function getGoals(): Promise<CollectionEntry<'goals'>[]> {
  return getCollection('goals', ({ data }) => !data.draft);
}

export async function getTestimonials(): Promise<CollectionEntry<'testimonials'>[]> {
  const items = await getCollection('testimonials');
  return items.sort((a, b) => a.data.order - b.data.order);
}

export async function getPublishedGlossary(): Promise<CollectionEntry<'glossary'>[]> {
  const items = await getCollection('glossary', ({ data }) => !data.draft);
  return items.sort((a, b) => a.data.term.localeCompare(b.data.term));
}

export async function getGlossaryByCategory(category: string) {
  const all = await getPublishedGlossary();
  return all.filter((g) => g.data.category === category);
}

export async function getGlossaryAlphabet(): Promise<string[]> {
  const items = await getPublishedGlossary();
  return [...new Set(items.map((i) => i.data.alphabetLetter.toUpperCase()))].sort();
}

export async function getFaqForPage(pageSlug: string) {
  const all = await getCollection('faq');
  return all
    .filter((f) => f.data.appearsOn.includes(pageSlug) || f.data.appearsOn.includes('general'))
    .sort((a, b) => a.data.order - b.data.order);
}

export function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function categorySlug(category: string): string {
  return category.toLowerCase().replace(/\s+/g, '-');
}
