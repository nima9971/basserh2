import '../globals.css';
import React from 'react';
import type { Metadata } from 'next';
import { Fredoka, Vazirmatn, Rubik } from 'next/font/google';
import { ROOT_METADATA } from '../../lib/seo';
import { RootShell } from '../../components/layout/RootShell';

const fredoka = Fredoka({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-fredoka' });
const vazirmatn = Vazirmatn({ subsets: ['arabic'], weight: ['300', '400', '700'], variable: '--font-vazirmatn' });
const rubik = Rubik({ subsets: ['latin'], weight: ['300', '400', '500', '700'], variable: '--font-rubik' });

export const metadata: Metadata = ROOT_METADATA;

export default function UnlocalizedRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${vazirmatn.variable} ${rubik.variable}`}
      suppressHydrationWarning
    >
      <body className="magical-gradient min-h-screen font-sans flex flex-col">
        <RootShell>{children}</RootShell>
      </body>
    </html>
  );
}
