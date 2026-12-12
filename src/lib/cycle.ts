// Геометрия замкнутой круговой диаграммы («Как работаю»): координаты в процентах квадрата 100×100.
// Шаг 0 — сверху, дальше по часовой стрелке. Стрелка с хвостом — дуга кольца с наконечником;
// рисуется вокруг угла 0 и ставится на место поворотом вокруг центра.

export const CYCLE_RADIUS = 36;
/** Угловая длина стрелки по умолчанию, градусы. */
export const ARROW_SPAN = 14;
const CENTER = 50;
const HEAD_LENGTH = 2.2;
const HEAD_HALF_WIDTH = 1.3;

export interface CyclePoint { x: number; y: number }
export interface ArrowShape { tail: string; head: string }
export interface CycleRect { left: number; top: number; right: number; bottom: number }

const round = (v: number): number => Math.round(v * 100) / 100;
const toRad = (deg: number): number => (deg * Math.PI) / 180;

export function pointAt(deg: number, r = CYCLE_RADIUS): CyclePoint {
  return { x: round(CENTER + r * Math.cos(toRad(deg))), y: round(CENTER + r * Math.sin(toRad(deg))) };
}

/** Угол шага i из n; для i = n даёт угол шага 0 плюс полный оборот (удобно для замыкающей дуги). */
export const stepAngle = (i: number, n: number): number => -90 + (i * 360) / n;

export function cycleNodes(n: number, r = CYCLE_RADIUS): CyclePoint[] {
  return Array.from({ length: n }, (_, i) => pointAt(stepAngle(i, n), r));
}

/** Углы стрелок по умолчанию — посередине между соседними шагами, последняя замыкает круг. */
export function cycleArrowAngles(n: number): number[] {
  if (n < 2) return [];
  return Array.from({ length: n }, (_, i) => round(stepAngle(i, n) + 180 / n));
}

/** Стрелка длиной span градусов с центром на угле 0, наконечник смотрит по часовой стрелке. */
export function arrowShape(span = ARROW_SPAN, r = CYCLE_RADIUS): ArrowShape {
  const tipDeg = span / 2;
  const baseDeg = tipDeg - (HEAD_LENGTH / r) * (180 / Math.PI);
  const from = pointAt(-tipDeg, r);
  const to = pointAt(baseDeg, r);
  const tip = pointAt(tipDeg, r);
  const inner = pointAt(baseDeg, r - HEAD_HALF_WIDTH);
  const outer = pointAt(baseDeg, r + HEAD_HALF_WIDTH);
  return {
    tail: `M${from.x} ${from.y}A${r} ${r} 0 0 1 ${to.x} ${to.y}`,
    head: `${tip.x},${tip.y} ${outer.x},${outer.y} ${inner.x},${inner.y}`,
  };
}

/** Первый угол (шаг 0.5°), на котором кольцо выходит из прямоугольника; dir = 1 — по часовой. */
export function exitAngle(start: number, dir: 1 | -1, rect: CycleRect, r = CYCLE_RADIUS): number {
  for (let d = 0; d <= 180; d += 0.5) {
    const a = start + dir * d;
    const p = pointAt(a, r);
    if (p.x < rect.left || p.x > rect.right || p.y < rect.top || p.y > rect.bottom) return a;
  }
  return start;
}

/** Центр видимого просвета кольца между карточками шагов i и i+1 и длина стрелки под него. */
export function gapArrow(i: number, rects: readonly CycleRect[]): { angle: number; span: number } {
  const n = rects.length;
  const a = exitAngle(stepAngle(i, n), 1, rects[i]);
  const b = exitAngle(stepAngle(i + 1, n), -1, rects[(i + 1) % n]);
  return { angle: round((a + b) / 2), span: round(Math.max(0, Math.min(ARROW_SPAN, (b - a) * 0.6))) };
}
