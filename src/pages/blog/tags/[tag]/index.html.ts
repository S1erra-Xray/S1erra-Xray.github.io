// Старый адрес /blog/tags/<tag> → /ru/blog/tags/<tag> (endpoint — см. blog/[slug]/index.html.ts).
import { getCollection } from 'astro:content';
import { collectTags, postsInLang } from '../../../../lib/blog';
import { redirectPage } from '../../../../lib/redirect';
import { localeUrl } from '../../../../i18n/url';

export async function getStaticPaths() {
  const ru = postsInLang(await getCollection('blog'), 'ru');
  return collectTags(ru, 'ru').map(({ tag }) => ({ params: { tag } }));
}
export function GET({ params }: { params: { tag?: string } }) {
  return redirectPage(localeUrl('ru', `/blog/tags/${encodeURIComponent(params.tag ?? '')}`));
}
