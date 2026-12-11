export type PoseSource = 'Pexels' | 'Unsplash' | 'Openverse';

/** Фото из стока + всё, что нужно для обязательной атрибуции. */
export interface PoseImage {
  id: string;
  src: string;
  full: string;
  alt: string;
  width: number;
  height: number;
  author: string;
  authorUrl?: string;
  source: PoseSource;
  sourceUrl: string;
  license: string;
  licenseUrl?: string;
}

export type FetchLike = typeof fetch;

export interface ProviderOptions {
  query: string;
  perPage: number;
  fetchImpl?: FetchLike;
}
