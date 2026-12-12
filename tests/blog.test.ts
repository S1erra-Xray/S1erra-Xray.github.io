import { describe, expect, it } from 'vitest';
import { collectTags, formatDate, postNumber, postsByTag, publishedSorted, type PostLike } from '../src/lib/blog';

const mk = (id: string, date: string, draft = false, tags: string[] = []): PostLike => ({
  id,
  data: { title: id, pubDate: new Date(date), draft, tags },
});
const posts = [
  mk('b', '2026-02-01', false, ['код']),
  mk('draft', '2026-05-01', true, ['код', 'секрет']),
  mk('a', '2026-01-01', false, ['кадр', 'код']),
  mk('c', '2026-03-01', false),
];

describe('blog utils', () => {
  it('filters drafts and sorts by date descending', () => {
    expect(publishedSorted(posts).map((p) => p.id)).toEqual(['c', 'b', 'a']);
  });
  it('does not mutate input', () => {
    const copy = [...posts];
    publishedSorted(posts);
    expect(posts).toEqual(copy);
  });
  it('tie-breaks equal dates by id', () => {
    expect(publishedSorted([mk('z', '2026-01-01'), mk('m', '2026-01-01')]).map((p) => p.id)).toEqual(['m', 'z']);
  });
  it('collects tags ignoring drafts', () => {
    expect(collectTags(posts)).toEqual([{ tag: 'код', count: 2 }, { tag: 'кадр', count: 1 }]);
  });
  it('filters by tag, no drafts', () => {
    expect(postsByTag(posts, 'код').map((p) => p.id)).toEqual(['b', 'a']);
    expect(postsByTag(posts, 'секрет')).toEqual([]);
  });
  it('numbers posts from oldest', () => {
    expect(postNumber(posts, 'a')).toBe('001');
    expect(postNumber(posts, 'c')).toBe('003');
  });
  it('formats date as ISO day', () => {
    expect(formatDate(new Date('2026-12-12T10:00:00Z'))).toBe('2026-12-12');
  });
});
