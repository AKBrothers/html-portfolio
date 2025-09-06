import { formatNumber } from './conversions';

// Base unit: kilograms
const KILOGRAMS_PER = {
  kilogram: 1,
  gram: 0.001,
  milligram: 0.000001,
  pound: 0.45359237,
  ounce: 0.028349523125,
  ton: 1000,
};

export class WeightConverter {
  static toAllFromKilograms(kilograms: number): Record<string, number> {
    return Object.fromEntries(
      Object.entries(KILOGRAMS_PER).map(([unit, kgPer]) => [unit, kilograms / kgPer]),
    );
  }

  static convertAll(input: number): string[] {
    const kilograms = input; // interpret input as kilograms
    const values = WeightConverter.toAllFromKilograms(kilograms);
    return Object.entries(values).map(([unit, value]) => `${unit}: ${formatNumber(value)}`);
  }
}
