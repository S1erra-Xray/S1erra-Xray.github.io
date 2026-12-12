import { describe, expect, it, vi } from 'vitest';
import {
  altFromName, buildListUrl, buildQuery, fullFallbackUrl, fullUrl, listPage, parseFilesResponse, thumbUrl,
} from '../src/lib/drive';

describe('drive', () => {
  it('builds q for images and folders', () => {
    expect(buildQuery('abc_123')).toBe("'abc_123' in parents and mimeType contains 'image/' and trashed = false");
    expect(buildQuery('abc', 'folders')).toContain('vnd.google-apps.folder');
  });
  it('rejects unsafe folder id', () => {
    expect(() => buildQuery("x' or '1'='1")).toThrow();
  });
  it('builds list url with pagination and fields', () => {
    const u = new URL(buildListUrl({ folderId: 'F1', apiKey: 'K', pageSize: 5000, pageToken: 'T' }));
    expect(u.origin + u.pathname).toBe('https://www.googleapis.com/drive/v3/files');
    expect(u.searchParams.get('pageSize')).toBe('1000');
    expect(u.searchParams.get('pageToken')).toBe('T');
    expect(u.searchParams.get('key')).toBe('K');
    expect(u.searchParams.get('fields')).toContain('id,name,mimeType');
  });
  it('builds image urls', () => {
    expect(thumbUrl('ID', 600)).toBe('https://drive.google.com/thumbnail?id=ID&sz=w600');
    expect(fullUrl('ID')).toBe('https://lh3.googleusercontent.com/d/ID=w2000');
    expect(fullFallbackUrl('ID')).toBe('https://drive.google.com/thumbnail?id=ID&sz=w2000');
  });
  it('derives alt', () => {
    expect(altFromName('summer_walk.JPG')).toBe('summer walk');
    expect(altFromName('.jpg')).toBe('Фото');
    expect(altFromName('.jpg', 'Photo')).toBe('Photo');
  });
  it('parses responses defensively', () => {
    expect(parseFilesResponse(null)).toEqual({ files: [], nextPageToken: undefined });
    const r = parseFilesResponse({ files: [{ id: '1', name: 'a', mimeType: 'image/jpeg' }, { id: 2 }], nextPageToken: 'n' });
    expect(r.files).toHaveLength(1);
    expect(r.nextPageToken).toBe('n');
  });
  it('listPage throws on HTTP error', async () => {
    const f = vi.fn().mockResolvedValue({ ok: false, status: 403 });
    await expect(listPage({ folderId: 'F', apiKey: 'K' }, f as unknown as typeof fetch)).rejects.toThrow('403');
  });
});
