import { en } from './en';
import { ru, type Dict } from './ru';

/** Языки сайта. Должны совпадать с `i18n.locales` в astro.config.mjs. */
export const locales = ['ru', 'en'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'ru';

const dicts: Record<Lang, Dict> = { ru, en };

/** Словарь интерфейса для языка. */
export const t = (lang: Lang): Dict => dicts[lang];

export const isLang = (v: unknown): v is Lang => typeof v === 'string' && (locales as readonly string[]).includes(v);

/** `og:locale` и BCP-47 коды для разметки. */
export const ogLocale: Record<Lang, string> = { ru: 'ru_RU', en: 'en_US' };

/** Локализуемое поле контента: строка (одинакова для всех языков) или { ru, en }. */
export type Localized = string | Record<Lang, string>;
export const loc = (v: Localized, lang: Lang): string => (typeof v === 'string' ? v : v[lang]);

/** Язык из пути вида `/en/blog/...` (null — путь без языкового префикса). */
export function langFromPath(pathname: string): Lang | null {
  const m = /^\/(ru|en)(?=\/|$)/.exec(pathname);
  return m ? (m[1] as Lang) : null;
}

/** Путь без языкового префикса и без хвостового слэша: `/en/dev/` → `/dev`, `/en/` → ``. */
export function stripLang(pathname: string): string {
  return pathname.replace(/^\/(ru|en)(?=\/|$)/, '').replace(/\/+$/, '');
}
