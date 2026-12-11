import { APP_NAME } from '../../config/poses';
import type { PoseImage } from './types';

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

export function fromUnsplash(p: UnsplashPhoto): PoseImage {
  return {
    id: `unsplash-${p.id}`,
    src: p.urls.small,
    full: p.urls.regular,
    alt: p.alt_description || p.description || `Фото: ${p.user.name}`,
    width: p.width,
    height: p.height,
    author: p.user.name,
    authorUrl: p.user.links?.html ? withUtm(p.user.links.html) : undefined,
    source: 'Unsplash',
    sourceUrl: withUtm(p.links.html),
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

export function fromPexels(p: PexelsPhoto): PoseImage {
  return {
    id: `pexels-${p.id}`,
    src: p.src.medium,
    full: p.src.large2x ?? p.src.large,
    alt: p.alt || `Фото: ${p.photographer}`,
    width: p.width,
    height: p.height,
    author: p.photographer,
    authorUrl: p.photographer_url,
    source: 'Pexels',
    sourceUrl: p.url,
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
  if (!thumb || !thumb.startsWith('https://') || !p.foreign_landing_url || !p.license) return null;
  const full = p.url && p.url.startsWith('https://') ? p.url : thumb;
  const lic = `CC ${p.license.toUpperCase()}${p.license_version ? ' ' + p.license_version : ''}`;
  return {
    id: `openverse-${p.id}`,
    src: thumb,
    full,
    alt: p.title || `Фото: ${p.creator ?? 'автор не указан'}`,
    width: p.width ?? 3,
    height: p.height ?? 2,
    author: p.creator || 'автор не указан',
    authorUrl: p.creator_url || undefined,
    source: 'Openverse',
    sourceUrl: p.foreign_landing_url,
    license: lic,
    licenseUrl: p.license_url || undefined,
  };
}
