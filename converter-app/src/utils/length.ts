import { formatNumber } from './conversions';

// Base unit: meters
const METERS_PER = {
  meter: 1,
  kilometer: 1000,
  centimeter: 0.01,
  millimeter: 0.001,
  mile: 1609.344,
  yard: 0.9144,
  foot: 0.3048,
  inch: 0.0254,
};

export class LengthConverter {
  static toAllFromMeters(meters: number): Record<string, number> {
    return Object.fromEntries(
      Object.entries(METERS_PER).map(([unit, metersPer]) => [
        unit,
        meters / metersPer,
      ]),
    );
  }

  static convertAll(input: number): string[] {
    const meters = input; // interpret input as meters
    const values = LengthConverter.toAllFromMeters(meters);
    return Object.entries(values).map(([unit, value]) => `${unit}: ${formatNumber(value)}`);
  }
}
