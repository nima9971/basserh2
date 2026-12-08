import '../../globals.css';
import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Fredoka, Vazirmatn, Rubik } from 'next/font/google';
import { SUPPORTED_LANGS, getDirection, isValidLanguage } from '../../../lib/i18n-routing';
import { ROOT_METADATA } from '../../../lib/seo';
import { RootShell } from '../../../components/layout/RootShell';

const fredoka = Fredoka({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], variable: '--font-fredoka' });
const vazirmatn = Vazirmatn({ subsets: ['arabic'], weight: ['300', '400', '700'], variable: '--font-vazirmatn' });
const rubik = Rubik({ subsets: ['latin'], weight: ['300', '400', '500', '700'], variable: '--font-rubik' });

export const metadata: Metadata = ROOT_METADATA;

export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export default function LocalizedRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!isValidLanguage(params.lang)) {
    notFound();
  }

  const dir = getDirection(params.lang);

  return (
    <html
      lang={params.lang}
      dir={dir}
      className={`${fredoka.variable} ${vazirmatn.variable} ${rubik.variable}`}
      suppressHydrationWarning
    >
      <body className={`magical-gradient min-h-screen font-sans flex flex-col ${dir === 'rtl' ? 'rtl' : ''}`.trim()}>
        <RootShell>{children}</RootShell>
      </body>
    </html>
  );
}
