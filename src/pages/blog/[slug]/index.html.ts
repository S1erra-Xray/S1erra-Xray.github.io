// Старый адрес /blog/<slug> → русская версия /ru/blog/<slug>.
// Это endpoint, а не страница: i18n-middleware Astro отдаёт 404 страницам вне /ru и /en.
import { getCollection } from 'astro:content';
import { postSlug, postsInLang, publishedSorted } from '../../../lib/blog';
import { redirectPage } from '../../../lib/redirect';
import { localeUrl } from '../../../i18n/url';

export async function getStaticPaths() {
  const ru = publishedSorted(postsInLang(await getCollection('blog'), 'ru'));
  return ru.map((post) => ({ params: { slug: postSlug(post.id) } }));
}
export function GET({ params }: { params: { slug?: string } }) {
  return redirectPage(localeUrl('ru', `/blog/${params.slug}`));
}
