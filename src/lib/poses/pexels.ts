import { fromPexels } from './attribution';
import { getJson } from './http';
import type { PoseImage, ProviderOptions } from './types';

export async function fetchPexels(apiKey: string, o: ProviderOptions): Promise<PoseImage[]> {
  const url = `https://api.pexels.com/v1/search?${new URLSearchParams({
    query: o.query,
    per_page: String(o.perPage),
    orientation: 'portrait',
  })}`;
  const data = await getJson<{ photos?: Parameters<typeof fromPexels>[0][] }>(
    url,
    { Authorization: apiKey },
    o.fetchImpl,
    'pexels',
  );
  return (data?.photos ?? []).map(fromPexels).filter((x): x is PoseImage => x !== null);
}
