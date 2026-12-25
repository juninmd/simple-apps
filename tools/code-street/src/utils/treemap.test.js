import { squarify } from './treemap';

const area = ({ w, h }) => w * h;

describe('squarify', () => {
  test('fills the whole box with areas proportional to the weights', () => {
    const rects = squarify([6, 6, 4, 3, 2, 2, 1], 600, 400);
    expect(rects).toHaveLength(7);
    expect(rects.reduce((sum, rect) => sum + area(rect), 0)).toBeCloseTo(600 * 400);
    expect(area(rects[0]) / area(rects[6])).toBeCloseTo(6);
    rects.forEach(({ x, y, w, h }) => {
      expect(Math.min(x, y)).toBeGreaterThanOrEqual(0);
      expect(x + w).toBeLessThanOrEqual(600.001);
      expect(y + h).toBeLessThanOrEqual(400.001);
    });
  });

  test.each([[1200, 256], [320, 192]])('keeps the tiles close to squares in a %i x %i box', (w, h) => {
    const ratios = squarify(Array(12).fill(1), w, h).map((rect) => Math.max(rect.w / rect.h, rect.h / rect.w));
    expect(Math.max(...ratios)).toBeLessThan(2.5);
  });

  test('one feature takes everything and an empty market draws nothing', () => {
    expect(squarify([5], 300, 100)).toEqual([{ x: 0, y: 0, w: 300, h: 100 }]);
    expect(squarify([], 300, 100)).toEqual([]);
  });
});
