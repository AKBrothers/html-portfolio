import { formatNumber } from './conversions';

// Mock rates relative to USD. In a real app, replace via API.
const MOCK_RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.78,
  JPY: 156.5,
  INR: 83.2,
  CAD: 1.36,
  AUD: 1.52,
};

export class CurrencyConverter {
  static convertAll(amountInUsd: number): string[] {
    return Object.entries(MOCK_RATES).map(([code, rate]) => {
      const value = amountInUsd * rate;
      return `${code}: ${formatNumber(value, 2)}`;
    });
  }
}
