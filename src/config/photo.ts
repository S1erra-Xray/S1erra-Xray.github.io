/**
 * Настройки галереи /photo (Google Drive).
 * ID папки и публичный ключ — из переменных окружения сборки (PUBLIC_*), см. README.
 * Ключ публичный по природе (виден в браузере): ограничьте его по HTTP referrer и только Drive API.
 */
export const photoConfig = {
  folderId: (import.meta.env.PUBLIC_DRIVE_FOLDER_ID ?? '').trim(),
  apiKey: (import.meta.env.PUBLIC_DRIVE_API_KEY ?? '').trim(),
  /** Сколько фото запрашивать за один вызов files.list (1–1000). */
  pageSize: 60,
  /** Включить альбомы = подпапки корневой папки. */
  albums: true,
} as const;

export const driveConfigured = photoConfig.folderId !== '' && photoConfig.apiKey !== '';
