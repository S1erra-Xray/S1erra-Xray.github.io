/**
 * Вся URL-логика Google Drive в одном модуле.
 * Работает и в браузере, и в Node (для тестов). Секретов не содержит: ключ — публичный, с referrer-ограничением.
 */
export const DRIVE_FILES_ENDPOINT = 'https://www.googleapis.com/drive/v3/files';

export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
}
export interface DrivePage {
  files: DriveFile[];
  nextPageToken?: string;
}
export interface DriveQuery {
  folderId: string;
  apiKey: string;
  kind?: 'images' | 'folders';
  pageSize?: number;
  pageToken?: string;
}

const ID_RE = /^[A-Za-z0-9_-]+$/;

export function isValidDriveId(id: string): boolean {
  return ID_RE.test(id);
}

/** Условие q для files.list. */
export function buildQuery(folderId: string, kind: 'images' | 'folders' = 'images'): string {
  if (!isValidDriveId(folderId)) throw new Error('Некорректный ID папки Google Drive');
  const type =
    kind === 'images'
      ? "mimeType contains 'image/'"
      : "mimeType = 'application/vnd.google-apps.folder'";
  return `'${folderId}' in parents and ${type} and trashed = false`;
}

/** URL запроса files.list v3 (поддерживает пагинацию через pageToken). */
export function buildListUrl(opts: DriveQuery): string {
  const pageSize = Math.min(Math.max(opts.pageSize ?? 60, 1), 1000);
  const params = new URLSearchParams({
    q: buildQuery(opts.folderId, opts.kind ?? 'images'),
    pageSize: String(pageSize),
    fields: 'nextPageToken,files(id,name,mimeType)',
    orderBy: opts.kind === 'folders' ? 'name' : 'createdTime desc',
    key: opts.apiKey,
  });
  if (opts.pageToken) params.set('pageToken', opts.pageToken);
  return `${DRIVE_FILES_ENDPOINT}?${params.toString()}`;
}

/** Миниатюра. */
export function thumbUrl(id: string, width = 600): string {
  return `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${width}`;
}

/** Крупный размер (lh3). */
export function fullUrl(id: string, width = 2000): string {
  return `https://lh3.googleusercontent.com/d/${encodeURIComponent(id)}=w${width}`;
}

/** Запасной вариант, если lh3 недоступен. */
export function fullFallbackUrl(id: string, width = 2000): string {
  return thumbUrl(id, width);
}

/** Alt-текст из имени файла: убираем расширение и подчёркивания. */
export function altFromName(name: string, fallback = 'Фото'): string {
  const base = name.replace(/\.[A-Za-z0-9]{2,5}$/, '').replace(/[_]+/g, ' ').trim();
  return base || fallback;
}

/** Разбор ответа files.list; мусорные элементы отбрасываются. */
export function parseFilesResponse(json: unknown): DrivePage {
  const obj = (json ?? {}) as { files?: unknown; nextPageToken?: unknown };
  const files = Array.isArray(obj.files)
    ? obj.files.filter(
        (f): f is DriveFile =>
          !!f &&
          typeof (f as DriveFile).id === 'string' &&
          typeof (f as DriveFile).name === 'string' &&
          typeof (f as DriveFile).mimeType === 'string',
      )
    : [];
  return {
    files,
    nextPageToken: typeof obj.nextPageToken === 'string' ? obj.nextPageToken : undefined,
  };
}

/** Одна страница списка. Бросает Error при HTTP-ошибке (UI показывает состояние ошибки). */
export async function listPage(
  opts: DriveQuery,
  fetchImpl: typeof fetch = fetch,
): Promise<DrivePage> {
  const res = await fetchImpl(buildListUrl(opts));
  if (!res.ok) throw new Error(`Drive API: HTTP ${res.status}`);
  return parseFilesResponse(await res.json());
}
