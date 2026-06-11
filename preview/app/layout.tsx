import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Skintense Pages Preview',
  description: 'Local preview for Skintense HTML landing pages',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
