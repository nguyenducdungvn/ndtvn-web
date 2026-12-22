import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ndtvn.com',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap({
    filter: (u) => !u.includes('/thong-ke/'),
    // Game tĩnh trong public/ nên Astro không tự thấy
    customPages: ['https://ndtvn.com/tro-choi/invisible-flaw/', 'https://ndtvn.com/tro-choi/phu-thuy-hop-kim/', 'https://ndtvn.com/tro-choi/phu-thuy-phan-kim/'],
  })],
  build: { inlineStylesheets: 'always' },
});
