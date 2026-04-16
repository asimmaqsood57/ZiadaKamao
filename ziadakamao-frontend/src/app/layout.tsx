import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Providers } from '@/components/common/Providers';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ZiadaKamao — 9 to 5 ke baad, apna future banao',
  description: "Pakistan ka pehla AI-powered side income advisor. Corporate employees ke liye.",
  openGraph: {
    title: 'ZiadaKamao',
    description: '9 to 5 ke baad, apna future banao',
    siteName: 'ZiadaKamao',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
