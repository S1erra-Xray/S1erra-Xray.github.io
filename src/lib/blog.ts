/** Чистые утилиты выборки постов блога (без зависимости от astro:content — тестируются в vitest). */
export interface PostLike {
  id: string;
  data: { title: string; pubDate: Date; draft: boolean; tags: string[] };
}

/** Без черновиков, новые сверху (при равных датах — по id для стабильности). */
export function publishedSorted<T extends PostLike>(posts: readonly T[]): T[] {
  return posts
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.id.localeCompare(b.id));
}

/** Уникальные теги опубликованных постов с количеством, по убыванию, затем по алфавиту. */
export function collectTags<T extends PostLike>(posts: readonly T[]): { tag: string; count: number }[] {
  const m = new Map<string, number>();
  for (const p of publishedSorted(posts)) for (const t of p.data.tags) m.set(t, (m.get(t) ?? 0) + 1);
  return [...m].map(([tag, count]) => ({ tag, count })).sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, 'ru'));
}

export function postsByTag<T extends PostLike>(posts: readonly T[], tag: string): T[] {
  return publishedSorted(posts).filter((p) => p.data.tags.includes(tag));
}

/** Номер поста «001» по порядку публикации (старейший = 001). */
export function postNumber<T extends PostLike>(posts: readonly T[], id: string): string {
  const asc = publishedSorted(posts).reverse();
  const i = asc.findIndex((p) => p.id === id);
  return String(i + 1).padStart(3, '0');
}

export const formatDate = (d: Date): string => d.toISOString().slice(0, 10);
