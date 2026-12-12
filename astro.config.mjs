import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Статический сайт для GitHub Pages (user-site: корень домена, base = /).
export default defineConfig({
  site: 'https://s1erra-xray.github.io',
  base: '/',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404') && !page.endsWith('/404/') })],
});
