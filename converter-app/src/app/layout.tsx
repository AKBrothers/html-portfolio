import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dynamic Converter',
  description: 'Convert currency, temperature, and units instantly',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full bg-gray-50">
      <body className="min-h-full antialiased text-gray-900">{children}</body>
    </html>
  );
}
