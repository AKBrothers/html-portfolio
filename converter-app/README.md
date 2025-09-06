# Dynamic Converter

A modular converter web application built with Next.js (App Router), React, and Tailwind CSS. Convert temperature, length, weight, and currency (mock) instantly.

## Features

- Modern stack: Next.js 14, React 18, Tailwind CSS
- Modular utilities in `src/utils` for easy extension
- Responsive, accessible UI with cards and dropdowns
- Error handling for invalid inputs
- API route placeholder for currency exchange rates
- Ready for deployment to Vercel/Netlify

## Getting Started

```bash
npm i
npm run dev
```

Open http://localhost:3000.

## Add a new converter

1. Create a file in `src/utils`, e.g. `speed.ts` exporting `convertAll(value: number): string[]`.
2. Add an entry to `src/utils/conversions.ts` `ConversionKind` union and `getAvailableConversions()`.
3. Wire it in `src/components/ConverterPage.tsx` inside the `converters` map.

## Deployment

- Vercel: push to a Git repo and import into Vercel. No extra config needed.
- Netlify: use Next on Netlify adapter or Netlify runtime for Next.js.

## Environment Variables (for live currency)

- Example placeholders: `EXCHANGE_API_URL`, `EXCHANGE_API_KEY`.
- Update `src/app/api/currency/route.ts` to fetch live rates.

## License

MIT