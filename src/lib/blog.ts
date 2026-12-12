/**
 * Чистые утилиты выборки постов блога (без зависимости от astro:content — тестируются в vitest).
 * Посты лежат в src/content/blog/<lang>/<slug>.md; id записи — `<lang>/<slug>`, перевод связан одинаковым slug.
 */
import { locales, type Lang } from '../i18n/index';

export interface PostLike {
  id: string;
  data: { title: string; pubDate: Date; draft: boolean; tags: string[] };
}

/** Язык поста по id (`ru/hello` → `ru`); null — id без языкового каталога. */
export function postLang(id: string): Lang | null {
  const head = id.split('/')[0];
  return (locales as readonly string[]).includes(head) ? (head as Lang) : null;
}

/** slug поста без языка (`ru/hello` → `hello`). */
export const postSlug = (id: string): string => (postLang(id) ? id.slice(id.indexOf('/') + 1) : id);

/** Посты одного языка. */
export function postsInLang<T extends PostLike>(posts: readonly T[], lang: Lang): T[] {
  return posts.filter((p) => postLang(p.id) === lang);
}

/** Перевод поста на язык `lang` (тот же slug, опубликованный) или undefined. */
export function translationOf<T extends PostLike>(posts: readonly T[], id: string, lang: Lang): T | undefined {
  const slug = postSlug(id);
  return publishedSorted(posts).find((p) => postLang(p.id) === lang && postSlug(p.id) === slug);
}

/** Без черновиков, новые сверху (при равных датах — по id для стабильности). */
export function publishedSorted<T extends PostLike>(posts: readonly T[]): T[] {
  return posts
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id));
}

/** Уникальные теги опубликованных постов с количеством, по убыванию, затем по алфавиту (локаль — язык интерфейса). */
export function collectTags<T extends PostLike>(posts: readonly T[], lang: Lang = 'ru'): { tag: string; count: number }[] {
  const m = new Map<string, number>();
  for (const p of publishedSorted(posts)) for (const t of p.data.tags) m.set(t, (m.get(t) ?? 0) + 1);
  return [...m].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, lang));
}

export function postsByTag<T extends PostLike>(posts: readonly T[], tag: string): T[] {
  return publishedSorted(posts).filter((p) => p.data.tags.includes(tag));
}

/** Номер поста «001» по порядку публикации (старейший = 001). Передавайте посты одного языка. */
export function postNumber<T extends PostLike>(posts: readonly T[], id: string): string {
  const asc = publishedSorted(posts).reverse();
  const i = asc.findIndex((p) => p.id === id);
  return String(i + 1).padStart(3, '0');
}

/** ISO-дата «ГГГГ-ММ-ДД» для атрибута datetime. */
export const isoDate = (d: Date): string => d.toISOString().slice(0, 10);

/** Отображаемая дата «ДД.ММ.ГГГГ» (UTC, как и во frontmatter). */
export const formatDate = (d: Date): string => isoDate(d).split('-').reverse().join('.');
