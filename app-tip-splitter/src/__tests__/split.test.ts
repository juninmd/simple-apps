import { calculateTip, describeSplit, type TipResult } from '../logic';

const split = (bill: number, tip: number, people: number): TipResult => {
  const result = calculateTip(bill, tip, people);
  if (!result) throw new Error('expected a valid split');
  return result;
};

const toCents = (value: string) => Math.round(Number(value) * 100);

describe('splits that do not divide evenly', () => {
  it('gives the leftover cent to one person', () => {
    const result = split(100, 0, 3);
    expect(result).toMatchObject({ perPerson: '33.33', extraCentPeople: 1 });
    expect(describeSplit(result, 3)).toBe('2 pay $33.33, 1 pays $33.34');
  });

  it('does not collect more than the bill', () => {
    const result = split(20, 0, 3);
    expect(result).toMatchObject({ perPerson: '6.66', extraCentPeople: 2 });
    expect(describeSplit(result, 3)).toBe('1 pays $6.66, 2 pay $6.67');
  });

  it('adds no extra line when the split is exact', () => {
    expect(describeSplit(split(100, 20, 2), 2)).toBeNull();
  });

  it('always adds up: shares to the total, bill plus tip to the total', () => {
    for (const bill of [0.01, 10.05, 19.99, 100, 123.45, 87654.32]) {
      for (const tip of [0, 10, 12.5, 15, 20]) {
        for (let people = 1; people <= 12; people += 1) {
          const result = split(bill, tip, people);
          const total = toCents(result.total);
          expect(toCents(result.perPerson) * people + result.extraCentPeople).toBe(total);
          expect(Math.round(bill * 100) + toCents(result.tipAmount)).toBe(total);
        }
      }
    }
  });
});
