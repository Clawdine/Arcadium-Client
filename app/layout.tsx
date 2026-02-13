import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Arcadium — OpsMeeting Machine',
  description: 'Paste messy meeting notes → get decisions, action items, risks, and a 7/30‑day plan.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
