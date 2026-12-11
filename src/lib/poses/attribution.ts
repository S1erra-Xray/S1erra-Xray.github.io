import { APP_NAME } from '../../config/poses';
import type { PoseImage } from './types';

/** Возвращает нормализованный URL, только если схема http/https; иначе undefined. */
export function safeHttpUrl(u: string | null | undefined): string | undefined {
  if (!u) return undefined;
  try {
    const x = new URL(u);
    return x.protocol === 'http:' || x.protocol === 'https:' ? x.href : undefined;
  } catch {
    return undefined;
  }
}

function safeUtm(u: string | null | undefined): string | undefined {
  const s = safeHttpUrl(u);
  return s ? withUtm(s) : undefined;
}

/** Добавляет utm-параметры, требуемые Unsplash. */
export function withUtm(url: string, app: string = APP_NAME): string {
  const u = new URL(url);
  u.searchParams.set('utm_source', app);
  u.searchParams.set('utm_medium', 'referral');
  return u.href;
}

interface UnsplashPhoto {
  id: string;
  alt_description?: string | null;
  description?: string | null;
  width: number;
  height: number;
  urls: { small: string; regular: string };
  links: { html: string };
  user: { name: string; links?: { html?: string } };
}

export function fromUnsplash(p: UnsplashPhoto): PoseImage | null {
  const sourceUrl = safeUtm(p.links.html);
  if (!sourceUrl) return null;
  return {
    id: `unsplash-${p.id}`,
    src: p.urls.small,
    full: p.urls.regular,
    alt: p.alt_description || p.description || `Фото: ${p.user.name}`,
    width: p.width,
    height: p.height,
    author: p.user.name,
    authorUrl: safeUtm(p.user.links?.html),
    source: 'Unsplash',
    sourceUrl,
    license: 'Unsplash License',
    licenseUrl: 'https://unsplash.com/license',
  };
}

interface PexelsPhoto {
  id: number;
  width: number;
  height: number;
  url: string;
  photographer: string;
  photographer_url?: string;
  alt?: string | null;
  src: { medium: string; large: string; large2x?: string };
}

export function fromPexels(p: PexelsPhoto): PoseImage | null {
  const sourceUrl = safeHttpUrl(p.url);
  if (!sourceUrl) return null;
  return {
    id: `pexels-${p.id}`,
    src: p.src.medium,
    full: p.src.large2x ?? p.src.large,
    alt: p.alt || `Фото: ${p.photographer}`,
    width: p.width,
    height: p.height,
    author: p.photographer,
    authorUrl: safeHttpUrl(p.photographer_url),
    source: 'Pexels',
    sourceUrl,
    license: 'Pexels License',
    licenseUrl: 'https://www.pexels.com/license/',
  };
}

interface OpenverseItem {
  id: string;
  title?: string | null;
  url?: string | null;
  thumbnail?: string | null;
  foreign_landing_url?: string | null;
  creator?: string | null;
  creator_url?: string | null;
  license?: string | null;
  license_version?: string | null;
  license_url?: string | null;
  width?: number | null;
  height?: number | null;
}

/** Возвращает null, если не хватает данных для корректной атрибуции или картинка не https. */
export function fromOpenverse(p: OpenverseItem): PoseImage | null {
  const thumb = p.thumbnail || p.url;
  const sourceUrl = safeHttpUrl(p.foreign_landing_url);
  if (!thumb || !thumb.startsWith('https://') || !sourceUrl || !p.license) return null;
  const full = p.url && p.url.startsWith('https://') ? p.url : thumb;
  const code = p.license.toLowerCase();
  const lic =
    code === 'cc0'
      ? 'CC0 1.0'
      : code === 'pdm'
        ? 'Public Domain Mark'
        : `CC ${code.toUpperCase()}${p.license_version ? ' ' + p.license_version : ''}`;
  return {
    id: `openverse-${p.id}`,
    src: thumb,
    full,
    alt: p.title || `Фото: ${p.creator ?? 'автор не указан'}`,
    width: p.width ?? 3,
    height: p.height ?? 2,
    author: p.creator || 'автор не указан',
    authorUrl: safeHttpUrl(p.creator_url),
    source: 'Openverse',
    sourceUrl,
    license: lic,
    licenseUrl: safeHttpUrl(p.license_url),
  };
}
