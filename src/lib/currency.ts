const CURRENCY_PRECISION: Record<string, number> = {
  USDC: 6,
  XLM: 7,
  USD: 2,
  EUR: 2,
  GBP: 2,
  CAD: 2,
  AUD: 2,
  NGN: 2,
  KES: 2,
  GHS: 2,
  ZAR: 2,
  JPY: 0,
};

export function getCurrencyPrecision(currency: string): number {
  return CURRENCY_PRECISION[currency.toUpperCase()] ?? 2;
}

export function formatMinorUnits(
  amountMinor: number | string,
  precision = 2,
): string {
  const num =
    typeof amountMinor === 'string' ? Number(amountMinor) : amountMinor;
  if (!Number.isFinite(num)) {
    return (0).toFixed(precision);
  }
  const major = num / Math.pow(10, precision);
  return major.toLocaleString('en-US', {
    minimumFractionDigits: Math.min(precision, 2),
    maximumFractionDigits: precision,
  });
}
