import { defineConfig } from 'astro/config';

// Статический сайт для GitHub Pages (user-site: корень домена, base = /).
export default defineConfig({
  site: 'https://s1erra-xray.github.io',
  base: '/',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
