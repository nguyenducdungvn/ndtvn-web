import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ndtvn.com',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap({ filter: (u) => !u.includes('/thong-ke/') })],
  build: { inlineStylesheets: 'always' },
});
