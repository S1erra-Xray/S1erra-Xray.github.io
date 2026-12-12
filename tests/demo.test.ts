import { describe, expect, it } from 'vitest';
import { demoItems } from '../src/lib/demo';

describe('demoItems', () => {
  it('по умолчанию использует тексты раздела photo', () => {
    expect(demoItems('ru', 2)[0].alt).toContain('кадр');
  });
  it('для design использует тексты раздела design', () => {
    const items = demoItems('en', 3, 'design');
    expect(items).toHaveLength(3);
    expect(items[0].alt).toContain('layout');
  });
});
