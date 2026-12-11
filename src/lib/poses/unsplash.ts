import { fromUnsplash } from './attribution';
import { getJson } from './http';
import type { PoseImage, ProviderOptions } from './types';

export async function fetchUnsplash(accessKey: string, o: ProviderOptions): Promise<PoseImage[]> {
  const url = `https://api.unsplash.com/search/photos?${new URLSearchParams({
    query: o.query,
    per_page: String(o.perPage),
    orientation: 'portrait',
  })}`;
  const data = await getJson<{ results?: Parameters<typeof fromUnsplash>[0][] }>(
    url,
    { Authorization: `Client-ID ${accessKey}`, 'Accept-Version': 'v1' },
    o.fetchImpl,
    'unsplash',
  );
  return (data?.results ?? []).map(fromUnsplash).filter((x): x is PoseImage => x !== null);
}
