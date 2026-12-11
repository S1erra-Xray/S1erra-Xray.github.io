import { POSES_PER_SOURCE, type PoseCategory } from '../../config/poses';
import { fetchOpenverse } from './openverse';
import { fetchPexels } from './pexels';
import { fetchUnsplash } from './unsplash';
import type { FetchLike, PoseImage } from './types';

export interface PoseKeys {
  pexels?: string;
  unsplash?: string;
}
export interface PoseGroup {
  category: PoseCategory;
  images: PoseImage[];
}

/** Убирает дубликаты по id. */
export function dedupe(images: PoseImage[]): PoseImage[] {
  const seen = new Set<string>();
  return images.filter((i) => (seen.has(i.id) ? false : (seen.add(i.id), true)));
}

/** Чередует источники, чтобы в категории они были перемешаны. */
export function interleave<T>(lists: T[][]): T[] {
  const out: T[] = [];
  const max = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < max; i++) for (const l of lists) if (i < l.length) out.push(l[i]);
  return out;
}

/**
 * Загрузка поз на сборке. На категорию: ≤1 запрос к Pexels, ≤1 к Unsplash (если есть ключи);
 * если ключей нет или они ничего не вернули — ≤1 запрос к Openverse. Ошибки не пробрасываются.
 */
export async function loadPoses(
  categories: PoseCategory[],
  keys: PoseKeys,
  fetchImpl?: FetchLike,
  perPage: number = POSES_PER_SOURCE,
): Promise<PoseGroup[]> {
  const groups: PoseGroup[] = [];
  for (const category of categories) {
    const o = { query: category.query, perPage, fetchImpl };
    const lists: PoseImage[][] = [];
    if (keys.pexels) lists.push(await fetchPexels(keys.pexels, o));
    if (keys.unsplash) lists.push(await fetchUnsplash(keys.unsplash, o));
    let images = dedupe(interleave(lists));
    if (images.length === 0) images = await fetchOpenverse(o);
    groups.push({ category, images });
  }
  return groups;
}

export function sourcesUsed(groups: PoseGroup[]): string[] {
  return [...new Set(groups.flatMap((g) => g.images.map((i) => i.source)))];
}

let memo: Promise<PoseGroup[]> | undefined;
/** Одна загрузка на процесс сборки/dev-сервера. */
export function loadPosesOnce(categories: PoseCategory[], keys: PoseKeys): Promise<PoseGroup[]> {
  memo ??= loadPoses(categories, keys);
  return memo;
}
