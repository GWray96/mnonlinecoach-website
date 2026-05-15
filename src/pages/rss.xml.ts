import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedBlog } from '@/lib/content';
import { SITE } from '@/lib/site';

export async function GET(context: APIContext) {
  const posts = await getPublishedBlog();
  return rss({
    title: `${SITE.name} — Blog`,
    description: `No-BS articles on fat loss, training, nutrition and mindset from ${SITE.founder.name}.`,
    site: context.site || SITE.url,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.publishedAt,
      description: p.data.description,
      link: `/blog/${p.id}`,
      categories: [p.data.category, ...p.data.tags],
      author: p.data.author,
    })),
    customData: `<language>en-gb</language>`,
  });
}
