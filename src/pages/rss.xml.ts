import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { publishedSorted } from '../lib/blog';

export async function GET(context: APIContext) {
  const posts = publishedSorted(await getCollection('blog'));
  return rss({
    title: 'Sierra — блог',
    description: 'Заметки о коде, фотографии и посуточной аренде.',
    site: context.site ?? 'https://s1erra-xray.github.io',
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.pubDate,
      link: `/blog/${p.id}/`,
      categories: p.data.tags,
    })),
    customData: '<language>ru</language>',
  });
}
