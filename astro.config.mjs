import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import minify from './src/integrations/minify.mjs';

// Статический сайт для GitHub Pages (user-site: корень домена, base = /).
// Два языка: /ru/... и /en/... (встроенный i18n Astro), корень `/` — страница выбора языка.
export default defineConfig({
  site: 'https://s1erra-xray.github.io',
  base: '/',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  i18n: {
    locales: ['ru', 'en'],
    defaultLocale: 'ru',
    // Корень `/` — своя статическая страница (src/pages/index.astro), а не авторедирект на /ru.
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  // Старые адреса без языка → русская версия. Динамические (/blog/<slug>, /blog/tags/<tag>) —
  // endpoint-страницы src/pages/blog/**/index.html.ts (i18n-middleware не даёт 404 endpoint-ам).
  redirects: {
    '/dev': '/ru/dev/',
    '/photo': '/ru/photo/',
    '/design': '/ru/design/',
    '/rent': '/ru/manager/',
    '/blog': '/ru/blog/',
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'ru', locales: { ru: 'ru-RU', en: 'en-US' } },
      filter: (page) => {
        const p = new URL(page).pathname;
        return !/\/404\/?$/.test(p) && p !== '/';
      },
    }),
    // последней: минификация HTML и обфускация JS в готовом dist/
    minify(),
  ],
  // Для dev в Docker (compose.dev.yml): опрос файлов, чтобы HMR видел правки
  // в примонтированной папке на Windows/WSL2 и macOS. На сборку не влияет.
  vite: {
    server: {
      watch: process.env.ASTRO_DEV_POLLING === 'true' ? { usePolling: true, interval: 300 } : undefined,
    },
  },
});
