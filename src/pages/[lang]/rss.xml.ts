import type { APIContext } from 'astro';
import { locales, type Lang } from '../../i18n/index';
import { buildFeed } from '../../lib/feed';

export const getStaticPaths = () => locales.map((lang) => ({ params: { lang } }));

export async function GET(context: APIContext) {
  return buildFeed(context.params.lang as Lang, context.site);
}
