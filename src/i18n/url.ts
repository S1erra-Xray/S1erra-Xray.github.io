import { getRelativeLocaleUrl } from 'astro:i18n';
import type { Lang } from './index';

/** Абсолютный путь страницы на языке: `localeUrl('en', '/dev')` → `/en/dev/`. Только для .astro/.ts внутри Astro. */
export const localeUrl = (lang: Lang, rest = ''): string => getRelativeLocaleUrl(lang, rest);
