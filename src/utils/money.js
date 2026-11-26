export const inr = (v) => '₹' + Math.round(v).toLocaleString('en-IN');

export const lakh = (v) => '₹' + Math.round(v * 100) / 100 + ' L';

export function calcEmi(priceLakh, downPct, ratePct, years) {
  const loan = priceLakh * 100000 * (1 - downPct / 100);
  const r = ratePct / 12 / 100;
  const n = years * 12;
  const emi = r === 0 ? loan / n : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  return { loan, emi, total: emi * n, interest: emi * n - loan };
}
