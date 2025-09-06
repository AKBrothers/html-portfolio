"use client";

import { useMemo, useState } from 'react';
import { ConversionKind, getAvailableConversions } from '@/utils/conversions';
import { LengthConverter } from '@/utils/length';
import { TemperatureConverter } from '@/utils/temperature';
import { WeightConverter } from '@/utils/weight';
import { CurrencyConverter } from '@/utils/currency';

type ConverterMap = {
  [K in ConversionKind]: {
    label: string;
    convert: (value: number) => string[];
    placeholder: string;
    suffix?: string;
  };
};

export default function ConverterPage() {
  const [kind, setKind] = useState<ConversionKind>('temperature');
  const [input, setInput] = useState<string>("");
  const [error, setError] = useState<string>("");

  const converters: ConverterMap = useMemo(() => ({
    temperature: {
      label: 'Temperature',
      convert: (v) => TemperatureConverter.convertAll(v),
      placeholder: 'Enter temperature (e.g., 32)',
    },
    length: {
      label: 'Length',
      convert: (v) => LengthConverter.convertAll(v),
      placeholder: 'Enter length (e.g., 1.5)',
    },
    weight: {
      label: 'Weight',
      convert: (v) => WeightConverter.convertAll(v),
      placeholder: 'Enter weight (e.g., 10)',
    },
    currency: {
      label: 'Currency',
      convert: (v) => CurrencyConverter.convertAll(v),
      placeholder: 'Enter amount (e.g., 100)',
      suffix: 'USD base (mock rates)',
    },
  }), []);

  const results = useMemo(() => {
    const trimmed = input.trim();
    if (trimmed.length === 0) return [];
    const value = Number(trimmed);
    if (Number.isNaN(value)) return [];
    return converters[kind].convert(value);
  }, [input, kind, converters]);

  function handleInputChange(val: string) {
    setInput(val);
    if (val.trim().length === 0) {
      setError("");
      return;
    }
    const n = Number(val);
    if (Number.isNaN(n)) {
      setError('Please enter a valid number');
    } else {
      setError("");
    }
  }

  return (
    <main className="container-page py-8 sm:py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Dynamic Converter</h1>
        <p className="mt-2 text-gray-600">Convert currency, temperature, and units instantly.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <section className="card">
          <div className="card-body">
            <label className="block text-sm font-medium text-gray-700">Conversion type</label>
            <select
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
              value={kind}
              onChange={(e) => setKind(e.target.value as ConversionKind)}
            >
              {getAvailableConversions().map((k) => (
                <option key={k} value={k}>
                  {converters[k].label}
                </option>
              ))}
            </select>

            <label className="mt-4 block text-sm font-medium text-gray-700">Value</label>
            <div className="mt-1 flex items-center gap-2">
              <input
                inputMode="decimal"
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200"
                placeholder={converters[kind].placeholder}
                value={input}
                onChange={(e) => handleInputChange(e.target.value)}
              />
              {converters[kind].suffix && (
                <span className="text-xs text-gray-500 whitespace-nowrap">{converters[kind].suffix}</span>
              )}
            </div>
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
            <p className="mt-2 text-xs text-gray-500">Results update instantly as you type.</p>
          </div>
        </section>

        <section className="card">
          <div className="card-body">
            <h2 className="text-lg font-semibold">Converted</h2>
            <ul className="mt-3 space-y-2">
              {results.length === 0 && (
                <li className="text-sm text-gray-500">Enter a value to see results.</li>
              )}
              {results.map((line, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2 text-sm"
                >
                  <span className="font-medium">{line.split(':')[0]}</span>
                  <span className="text-gray-700">{line.split(':').slice(1).join(':').trim()}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <div className="mt-8 text-center text-xs text-gray-500">
        Add more converters by extending utilities in <code>src/utils</code>.
      </div>
    </main>
  );
}
