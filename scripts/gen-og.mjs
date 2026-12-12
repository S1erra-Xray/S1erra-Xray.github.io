// Генерация OG-картинок 1200×630 (SVG → PNG через sharp, без внешних изображений).
// Запуск: node scripts/gen-og.mjs  → public/og/{hub,dev,photo,design,manager,blog}.png
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const ACCENT = '#ff9a62';
const sub = {
  hub: 'Разработчик | Фотограф | Менеджер недвижимости',
  dev: 'Разработчик',
  photo: 'Фотограф',
  design: 'Дизайнер',
  manager: 'Менеджер недвижимости',
  blog: 'Блог',
};
const items = Object.fromEntries(Object.entries(sub).map(([id, s]) => [id, { bg: '#131415', fg: '#ececea', accent: ACCENT, font: 'DejaVu Serif', title: 'Sierra', sub: s, size: s.length > 30 ? 36 : 52 }]));

await mkdir(new URL('../public/og/', import.meta.url), { recursive: true });
for (const [id, c] of Object.entries(items)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${c.bg}"/>
<rect x="80" y="80" width="12" height="470" fill="${c.accent}"/>
<text x="130" y="320" font-family="${c.font}" font-size="120" font-weight="700" fill="${c.fg}">${c.title}</text>
<text x="132" y="410" font-family="DejaVu Sans" font-size="${c.size}" fill="${c.fg}" fill-opacity="0.75">${c.sub}</text>
<text x="132" y="540" font-family="DejaVu Sans Mono" font-size="30" fill="${c.accent}">s1erra-xray.github.io</text>
</svg>`;
  await sharp(Buffer.from(svg)).png().toFile(new URL(`../public/og/${id}.png`, import.meta.url).pathname);
  console.log('og', id);
}
