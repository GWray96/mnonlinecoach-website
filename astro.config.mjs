// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import vercel from '@astrojs/vercel';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.mnonlinecoach.com',
  output: 'static',
  trailingSlash: 'never',
  adapter: vercel({
    webAnalytics: { enabled: false },
    imageService: true,
  }),
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  integrations: [
    mdx(),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        if (item.url === 'https://www.mnonlinecoach.com/') item.priority = 1.0;
        else if (item.url.includes('/coaching') || item.url.includes('/calculators/')) item.priority = 0.9;
        else if (
          item.url.includes('online-fitness-coach') ||
          item.url.includes('online-weight-loss-coach') ||
          item.url.includes('sustainable-weight-loss-coaching') ||
          item.url.includes('online-fat-loss-coach') ||
          item.url.includes('online-coach-for-men')
        ) item.priority = 0.9;
        else if (item.url.includes('/blog/') || item.url.includes('/resources/') || item.url.includes('/goals/')) item.priority = 0.8;
        return item;
      },
    }),
    icon({
      include: { lucide: ['*'] },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
