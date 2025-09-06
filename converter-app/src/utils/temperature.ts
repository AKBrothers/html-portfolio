import { formatNumber } from './conversions';

export class TemperatureConverter {
  static celsiusToFahrenheit(celsius: number): number {
    return (celsius * 9) / 5 + 32;
  }

  static celsiusToKelvin(celsius: number): number {
    return celsius + 273.15;
  }

  static fahrenheitToCelsius(fahrenheit: number): number {
    return ((fahrenheit - 32) * 5) / 9;
  }

  static kelvinToCelsius(kelvin: number): number {
    return kelvin - 273.15;
  }

  static convertAll(input: number): string[] {
    // Interpret input as Celsius for simplicity
    const c = input;
    const f = TemperatureConverter.celsiusToFahrenheit(c);
    const k = TemperatureConverter.celsiusToKelvin(c);
    return [
      `Celsius: ${formatNumber(c)}`,
      `Fahrenheit: ${formatNumber(f)}`,
      `Kelvin: ${formatNumber(k)}`,
    ];
  }
}
