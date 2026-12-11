import { describe, expect, it, vi } from 'vitest';
import { fromOpenverse, fromPexels, fromUnsplash, withUtm } from '../src/lib/poses/attribution';
import { dedupe, interleave, loadPoses } from '../src/lib/poses';

const unsplash = {
  id: 'u1', alt_description: 'a woman', width: 100, height: 150,
  urls: { small: 'https://images.unsplash.com/s', regular: 'https://images.unsplash.com/r' },
  links: { html: 'https://unsplash.com/photos/u1' },
  user: { name: 'Ann', links: { html: 'https://unsplash.com/@ann' } },
};
const pexels = {
  id: 7, width: 100, height: 150, url: 'https://www.pexels.com/photo/7/', photographer: 'Bob',
  photographer_url: 'https://www.pexels.com/@bob', alt: 'pose', src: { medium: 'https://images.pexels.com/m', large: 'https://images.pexels.com/l' },
};

describe('attribution', () => {
  it('adds utm to unsplash links', () => {
    const im = fromUnsplash(unsplash);
    expect(im.sourceUrl).toContain('utm_source=s1erra-xray-portfolio');
    expect(im.sourceUrl).toContain('utm_medium=referral');
    expect(im.authorUrl).toContain('utm_medium=referral');
    expect(withUtm('https://unsplash.com/?a=1')).toContain('a=1');
  });
  it('pexels links to photo page', () => {
    const im = fromPexels(pexels);
    expect(im.sourceUrl).toBe('https://www.pexels.com/photo/7/');
    expect(im.author).toBe('Bob');
    expect(im.source).toBe('Pexels');
  });
  it('openverse requires https and landing page', () => {
    expect(fromOpenverse({ id: 'x', thumbnail: 'http://a/t', foreign_landing_url: 'https://l', license: 'by' })).toBeNull();
    const im = fromOpenverse({ id: 'x', thumbnail: 'https://a/t', foreign_landing_url: 'https://l', license: 'by', license_version: '4.0', creator: 'C' });
    expect(im?.license).toBe('CC BY 4.0');
  });
  it('dedupe and interleave', () => {
    expect(interleave([[1, 3], [2]])).toEqual([1, 2, 3]);
    const a = fromPexels(pexels);
    expect(dedupe([a, a])).toHaveLength(1);
  });
});

describe('loadPoses', () => {
  const cats = [{ id: 'a', label: 'A', query: 'q' }];
  it('does not throw on network failure and returns empty category', async () => {
    const f = vi.fn().mockRejectedValue(new Error('net'));
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const g = await loadPoses(cats, { pexels: 'k', unsplash: 'k' }, f as unknown as typeof fetch);
    expect(g[0].images).toEqual([]);
    warn.mockRestore();
  });
  it('429 falls back to openverse; one request per source', async () => {
    const f = vi.fn(async (url: string) =>
      url.includes('openverse')
        ? { ok: true, json: async () => ({ results: [{ id: 'o', thumbnail: 'https://t', foreign_landing_url: 'https://l', license: 'by' }] }) }
        : { ok: false, status: 429 });
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const g = await loadPoses(cats, { pexels: 'k', unsplash: 'k' }, f as unknown as typeof fetch);
    expect(f).toHaveBeenCalledTimes(3);
    expect(g[0].images[0].source).toBe('Openverse');
    warn.mockRestore();
  });
  it('without keys only openverse is called', async () => {
    const f = vi.fn(async () => ({ ok: true, json: async () => ({ results: [] }) }));
    await loadPoses(cats, {}, f as unknown as typeof fetch);
    expect(f).toHaveBeenCalledTimes(1);
  });
});
