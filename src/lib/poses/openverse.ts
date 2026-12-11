import { fromOpenverse } from './attribution';
import { getJson } from './http';
import type { PoseImage, ProviderOptions } from './types';

/** Openverse (CC) — без ключа; используется, когда нет ключей Pexels/Unsplash или они не дали результата. */
export async function fetchOpenverse(o: ProviderOptions): Promise<PoseImage[]> {
  const url = `https://api.openverse.org/v1/images/?${new URLSearchParams({
    q: o.query,
    page_size: String(o.perPage),
    license_type: 'commercial',
    category: 'photograph',
  })}`;
  const data = await getJson<{ results?: Parameters<typeof fromOpenverse>[0][] }>(
    url,
    { 'User-Agent': 's1erra-xray-portfolio (static site build)' },
    o.fetchImpl,
    'openverse',
  );
  return (data?.results ?? []).map(fromOpenverse).filter((x): x is PoseImage => x !== null);
}
