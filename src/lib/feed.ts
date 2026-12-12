import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { postSlug, postsInLang, publishedSorted } from './blog';
import { t, type Lang } from '../i18n/index';
import { localeUrl } from '../i18n/url';

/** RSS-лента блога на одном языке (используется /ru/rss.xml, /en/rss.xml и /rss.xml — русская). */
export async function buildFeed(lang: Lang, site: URL | undefined) {
  const d = t(lang).blog;
  const posts = publishedSorted(postsInLang(await getCollection('blog'), lang));
  const base = site ?? 'https://s1erra-xray.github.io';
  return rss({
    title: d.rssTitle,
    description: d.rssDescription,
    site: `${base.toString().replace(/\/+$/, '')}/${lang}/`, // channel <link> — языковая главная
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: localeUrl(lang, `/blog/${postSlug(p.id)}`),
      categories: p.data.tags,
    })),
    customData: `<language>${lang}</language>`,
  });
}
