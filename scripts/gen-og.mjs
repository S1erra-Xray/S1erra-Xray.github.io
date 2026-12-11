// Генерация OG-картинок 1200×630 (SVG → PNG через sharp, без внешних изображений).
// Запуск: node scripts/gen-og.mjs  → public/og/{hub,dev,photo,rent}.png
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const items = {
  hub: { bg: '#131415', fg: '#ececea', accent: '#4fd1b5', font: 'DejaVu Serif', title: 'S1erra Xray', sub: 'Разработка · Фотография · Аренда' },
  dev: { bg: '#0d1117', fg: '#e6edf3', accent: '#3fb950', font: 'DejaVu Sans Mono', title: '~/dev', sub: 'S1erra Xray — разработчик' },
  photo: { bg: '#fafafa', fg: '#111111', accent: '#111111', font: 'DejaVu Serif', title: 'PHOTO', sub: 'S1erra Xray — фотограф' },
  rent: { bg: '#f7f9fb', fg: '#12263a', accent: '#1d4f91', font: 'DejaVu Sans', title: 'Rent', sub: 'S1erra Xray — управление объектами' },
};

await mkdir(new URL('../public/og/', import.meta.url), { recursive: true });
for (const [id, c] of Object.entries(items)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${c.bg}"/>
<rect x="80" y="80" width="12" height="470" fill="${c.accent}"/>
<text x="130" y="320" font-family="${c.font}" font-size="120" font-weight="700" fill="${c.fg}">${c.title}</text>
<text x="132" y="410" font-family="DejaVu Sans" font-size="44" fill="${c.fg}" fill-opacity="0.75">${c.sub}</text>
<text x="132" y="540" font-family="DejaVu Sans Mono" font-size="30" fill="${c.accent}">s1erra-xray.github.io</text>
</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(new URL(`../public/og/${id}.png`, import.meta.url).pathname);
  console.log('og', id);
}
