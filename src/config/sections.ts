/** Разделы сайта: id и путь (без языкового префикса). Подписи и тексты — в src/i18n/{ru,en}.ts. */
export type SectionId = 'hub' | 'dev' | 'photo' | 'design' | 'manager' | 'blog';
export type NavId = Exclude<SectionId, 'hub'>;
export interface NavItem { id: NavId; path: string }

export const SITE_NAME = 'Sierra';

/** Единая навигация шапки (одинаковая на всех страницах). */
export const nav: NavItem[] = [
  { id: 'dev', path: '/dev' },
  { id: 'photo', path: '/photo' },
  { id: 'design', path: '/design' },
  { id: 'manager', path: '/manager' },
  { id: 'blog', path: '/blog' },
];

/** Путь раздела без языкового префикса ('' — главная). */
export const sectionPath: Record<SectionId, string> = {
  hub: '',
  dev: '/dev',
  photo: '/photo',
  design: '/design',
  manager: '/manager',
  blog: '/blog',
};
