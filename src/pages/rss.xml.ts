import type { APIContext } from 'astro';
import { defaultLang } from '../i18n/index';
import { buildFeed } from '../lib/feed';

/** Старый адрес ленты: остаётся русской лентой (то же, что /ru/rss.xml). */
export async function GET(context: APIContext) {
  return buildFeed(defaultLang, context.site);
}
