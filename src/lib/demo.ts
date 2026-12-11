import type { GalleryItem } from '../components/GalleryGrid.astro';

const palettes: [string, string][] = [
  ['#3a3a3a', '#8a8a8a'], ['#1f2937', '#9ca3af'], ['#4b4b4b', '#d4d4d4'],
  ['#262626', '#737373'], ['#525252', '#e5e5e5'], ['#171717', '#a3a3a3'],
];
const sizes: [number, number][] = [[1200, 800], [800, 1200], [1200, 900], [900, 1200], [1200, 800], [1000, 1000]];

/** Локальная SVG-заглушка (data URI): градиент, без внешних картинок. */
export function demoSvg(i: number, w: number, h: number): string {
  const [a, b] = palettes[i % palettes.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function demoItems(count = 6): GalleryItem[] {
  return Array.from({ length: count }, (_, i) => {
    const [w, h] = sizes[i % sizes.length];
    const src = demoSvg(i, w, h);
    return { src, full: src, alt: `Демо-кадр ${i + 1} (заглушка)`, width: w, height: h, caption: `Демо-кадр ${i + 1} — заглушка, реальные фото появятся после подключения папки Google Drive` };
  });
}
