/**
 * Настройки галереи /design (Google Drive): отдельная папка, тот же API-ключ, что и у /photo.
 * Подпапки = категории («Логотипы», «Баннеры», «Обложки»). См. README.
 */
export const designConfig = {
  folderId: (import.meta.env.PUBLIC_DRIVE_DESIGN_FOLDER_ID ?? '').trim(),
  apiKey: (import.meta.env.PUBLIC_DRIVE_API_KEY ?? '').trim(),
  /** Сколько работ запрашивать за один вызов files.list (1–1000). */
  pageSize: 60,
  /** Подпапки корневой папки — категории. */
  albums: true,
} as const;

export const designConfigured = designConfig.folderId !== '' && designConfig.apiKey !== '';
