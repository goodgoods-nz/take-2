export const NZ_GST_RATE = 0.15;
const nzd = new Intl.NumberFormat('en-NZ', { style: 'currency', currency: 'NZD', minimumFractionDigits: 2 });
export function formatNZD(amount) {
  const n = typeof amount === 'string' ? parseFloat(amount) : amount;
  return nzd.format(n);
}
export function excludeGST(inclusiveAmount) {
  const n = typeof inclusiveAmount === 'string' ? parseFloat(inclusiveAmount) : inclusiveAmount;
  return n / (1 + NZ_GST_RATE);
}
export function formatPricePair(inclusiveAmount) {
  const incl = typeof inclusiveAmount === 'string' ? parseFloat(inclusiveAmount) : inclusiveAmount;
  return { incl: formatNZD(incl), excl: formatNZD(excludeGST(incl)) };
}
