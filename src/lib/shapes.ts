/** Внутренняя разметка геометрических фигур (viewBox 0 0 10 10); общая для Shape.astro и клиентских галерей. */
export const SHAPES: string[] = [
  '<circle cx="5" cy="5" r="4.5" fill="currentColor"/>',
  '<rect x="0.75" y="0.75" width="8.5" height="8.5" fill="currentColor"/>',
  '<polygon points="5,0.5 9.6,9.2 0.4,9.2" fill="currentColor"/>',
  '<polygon points="5,0 10,5 5,10 0,5" fill="currentColor"/>',
  '<path d="M3.9 0.5h2.2v3.4h3.4v2.2H6.1v3.4H3.9V6.1H0.5V3.9h3.4z" fill="currentColor"/>',
  '<circle cx="5" cy="5" r="3.8" fill="none" stroke="currentColor" stroke-width="2"/>',
];
export const shapeInner = (i: number): string => SHAPES[((i % SHAPES.length) + SHAPES.length) % SHAPES.length];
