import { describe, expect, it } from 'vitest';
import { CYCLE_RADIUS, ARROW_SPAN, arrowShape, cycleArrowAngles, cycleNodes, exitAngle, gapArrow, type CycleRect } from '../src/lib/cycle';

const box = (x: number, y: number, hw: number, hh: number): CycleRect => ({ left: x - hw, right: x + hw, top: y - hh, bottom: y + hh });

describe('cycleNodes', () => {
  it('первый шаг сверху, дальше по часовой стрелке', () => {
    const [top, right, bottom, left] = cycleNodes(4);
    expect(top).toEqual({ x: 50, y: 50 - CYCLE_RADIUS });
    expect(right).toEqual({ x: 50 + CYCLE_RADIUS, y: 50 });
    expect(bottom).toEqual({ x: 50, y: 50 + CYCLE_RADIUS });
    expect(left).toEqual({ x: 50 - CYCLE_RADIUS, y: 50 });
  });
  it('все точки лежат на окружности', () => {
    for (const p of cycleNodes(5)) {
      expect(Math.hypot(p.x - 50, p.y - 50)).toBeCloseTo(CYCLE_RADIUS, 1);
    }
  });
});

describe('cycleArrowAngles', () => {
  it('по стрелке на каждую дугу, включая замыкающую', () => {
    expect(cycleArrowAngles(4)).toEqual([-45, 45, 135, 225]);
  });
  it('для одного шага круга нет', () => {
    expect(cycleArrowAngles(1)).toEqual([]);
  });
});

describe('arrowShape', () => {
  it('хвост — дуга по часовой от -span/2, наконечник на +span/2', () => {
    const { tail, head } = arrowShape(20);
    expect(tail).toMatch(/^M85\.45 43\.75A36 36 0 0 1 /);
    expect(head.split(' ')[0]).toBe('85.45,56.25');
  });
});

describe('exitAngle / gapArrow', () => {
  it('выход из квадрата вокруг верхней точки симметричен', () => {
    const rect = box(50, 14, 10, 10);
    expect(exitAngle(-90, 1, rect) + 90).toBeCloseTo(-90 - exitAngle(-90, -1, rect), 5);
  });
  it('стрелка сдвигается к меньшей карточке и центрируется в просвете', () => {
    const [top, right] = cycleNodes(4);
    const rects = [box(top.x, top.y, 4, 4), box(right.x, right.y, 4, 16), box(50, 86, 4, 4), box(14, 50, 4, 4)];
    const { angle, span } = gapArrow(0, rects);
    const a = exitAngle(-90, 1, rects[0]);
    const b = exitAngle(0, -1, rects[1]);
    expect(angle).toBeCloseTo((a + b) / 2, 1);
    expect(angle).toBeLessThan(-45);
    expect(span).toBe(ARROW_SPAN);
  });
  it('замыкающая стрелка лежит между последним и первым шагом', () => {
    const rects = cycleNodes(4).map((p) => box(p.x, p.y, 3, 3));
    expect(gapArrow(3, rects).angle).toBeCloseTo(225, 0);
  });
});
