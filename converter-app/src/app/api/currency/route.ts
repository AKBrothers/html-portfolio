import { NextResponse } from 'next/server';

// This endpoint is a placeholder showing where live currency logic would go.
// It returns mock rates and can be swapped to a real provider using env vars.

export async function GET() {
  const data = {
    base: 'USD',
    provider: 'mock',
    rates: {
      USD: 1,
      EUR: 0.92,
      GBP: 0.78,
      JPY: 156.5,
      INR: 83.2,
      CAD: 1.36,
      AUD: 1.52,
    },
  } as const;

  return NextResponse.json(data, { status: 200 });
}
