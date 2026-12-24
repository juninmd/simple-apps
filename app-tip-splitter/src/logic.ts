export interface TipResult {
  total: string;
  perPerson: string;
  tipAmount: string;
  /** How many people pay one cent more than `perPerson` so the shares add up to the total. */
  extraCentPeople: number;
}

const formatCents = (cents: number): string => (cents / 100).toFixed(2);

/** One line for the table when the bill does not divide evenly, or null when it does. */
export const describeSplit = (result: TipResult, people: number): string | null => {
  const { perPerson, extraCentPeople } = result;
  if (extraCentPeople === 0) return null;
  const base = Math.round(Number(perPerson) * 100);
  const share = (count: number, cents: number) =>
    `${count} ${count === 1 ? 'pays' : 'pay'} $${formatCents(cents)}`;
  return `${share(people - extraCentPeople, base)}, ${share(extraCentPeople, base + 1)}`;
};

/**
 * Parses a user-typed amount. Accepts a comma as decimal separator (pt-BR
 * keyboards type "12,50") and rejects partial or non-finite input such as
 * "12abc" or "1e999", which parseFloat would silently accept.
 */
export const parseAmount = (raw: string): number => {
  const s = raw.trim().replace(',', '.');
  if (!/^\d*\.?\d+$|^\d+\.$/.test(s)) return NaN;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
};

/**
 * Calculates the total bill and amount per person based on the bill amount, tip percentage, and number of people.
 *
 * @param bill - The total bill amount.
 * @param tipPct - The tip percentage (e.g., 15 for 15%).
 * @param people - The number of people to split the bill among.
 * @returns The amounts formatted as strings, or null if inputs are invalid. Everything is computed in
 * whole cents: the bill plus the tip always equals the total, and the shares always add up to it.
 */
export const calculateTip = (bill: number, tipPct: number, people: number): TipResult | null => {
  if (!Number.isFinite(bill) || bill < 0) return null;
  if (!Number.isFinite(tipPct) || tipPct < 0) return null;
  if (!Number.isInteger(people) || people < 1) return null;

  const billCents = Math.round(bill * 100);
  const tipCents = Math.round((billCents * tipPct) / 100);
  const totalCents = billCents + tipCents;

  return {
    total: formatCents(totalCents),
    perPerson: formatCents(Math.floor(totalCents / people)),
    tipAmount: formatCents(tipCents),
    extraCentPeople: totalCents % people,
  };
};
