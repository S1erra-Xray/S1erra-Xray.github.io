import type { FetchLike } from './types';

/** GET JSON с таймаутом; при любой ошибке/не-2xx (в т.ч. 429) возвращает null и логирует предупреждение. */
export async function getJson<T>(
  url: string,
  headers: Record<string, string>,
  fetchImpl: FetchLike = fetch,
  label = 'poses',
): Promise<T | null> {
  try {
    const res = await fetchImpl(url, { headers, signal: AbortSignal.timeout(12_000) });
    if (!res.ok) {
      console.warn(`[${label}] HTTP ${res.status} — пропускаем`);
      return null;
    }
    return (await res.json()) as T;
  } catch (e) {
    console.warn(`[${label}] ошибка запроса: ${(e as Error).message} — пропускаем`);
    return null;
  }
}
