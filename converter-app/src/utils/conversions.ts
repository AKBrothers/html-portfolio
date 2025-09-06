export type ConversionKind = 'temperature' | 'length' | 'weight' | 'currency';

export function getAvailableConversions(): ConversionKind[] {
  return ['temperature', 'length', 'weight', 'currency'];
}

export function formatNumber(value: number, maximumFractionDigits = 4): string {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits }).format(value);
}
