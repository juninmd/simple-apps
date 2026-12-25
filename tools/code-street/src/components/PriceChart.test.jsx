import { candleShape, rangeChange } from './PriceChart';

describe('PriceChart candles', () => {
  test('a falling candle gets a drawable body and wicks that leave it', () => {
    // 1 px per dollar: opens at 100, closes at 60, high 110, low 50. Recharts sends y at the open.
    expect(candleShape({ y: 240, height: -40, open: 100, close: 60, high: 110, low: 50, openClose: [100, 60] }))
      .toEqual({ top: 200, body: 40, upperWick: 10, lowerWick: 10 });
  });

  test('a rising candle keeps its geometry', () => {
    expect(candleShape({ y: 200, height: 40, high: 100, low: 55, openClose: [60, 100] }))
      .toEqual({ top: 200, body: 40, upperWick: 0, lowerWick: 5 });
  });

  test('a candle that closes where it opened stays visible', () => {
    expect(candleShape({ y: 200, height: 0, high: 60, low: 60, openClose: [60, 60] })).toMatchObject({ body: 1, upperWick: 0, lowerWick: 0 });
  });

  test('the change is measured from the first traded value, not from zero', () => {
    expect(rangeChange([{ open: 0, close: 4000 }, { open: 4000, close: 1000 }])).toBe(-75);
  });
});
