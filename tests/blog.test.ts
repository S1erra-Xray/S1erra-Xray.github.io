import { describe, expect, it } from 'vitest';
import { collectTags, formatDate, isoDate, postLang, postNumber, postSlug, postsByTag, postsInLang, publishedSorted, translationOf, type PostLike } from '../src/lib/blog';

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
  it('splits id into language and slug', () => {
    expect(postLang('ru/hello-world')).toBe('ru');
    expect(postLang('en/hello-world')).toBe('en');
    expect(postLang('hello-world')).toBeNull();
    expect(postSlug('en/hello-world')).toBe('hello-world');
    expect(postSlug('plain')).toBe('plain');
  });
  it('selects posts by language', () => {
    const l = [mk('ru/a', '2026-01-01'), mk('en/a', '2026-01-01'), mk('ru/b', '2026-02-01')];
    expect(postsInLang(l, 'ru').map((p) => p.id)).toEqual(['ru/a', 'ru/b']);
    expect(postsInLang(l, 'en').map((p) => p.id)).toEqual(['en/a']);
  });
  it('finds a published translation with the same slug', () => {
    const l = [mk('ru/a', '2026-01-01'), mk('en/a', '2026-01-01'), mk('ru/b', '2026-02-01'), mk('en/d', '2026-02-01', true), mk('ru/d', '2026-02-01')];
    expect(translationOf(l, 'ru/a', 'en')?.id).toBe('en/a');
    expect(translationOf(l, 'ru/b', 'en')).toBeUndefined();
    expect(translationOf(l, 'ru/d', 'en')).toBeUndefined();
  });
  it('sorts tags with the language locale', () => {
    const l = [mk('en/a', '2026-01-01', false, ['b', 'a'])];
    expect(collectTags(l, 'en').map((t) => t.tag)).toEqual(['a', 'b']);
  });
  it('formats date as ISO day', () => {
    expect(formatDate(new Date('2026-12-12T10:00:00Z'))).toBe('12.12.2026');
    expect(formatDate(new Date('2026-03-05T00:00:00Z'))).toBe('05.03.2026');
    expect(isoDate(new Date('2026-12-12T10:00:00Z'))).toBe('2026-12-12');
  });
});
