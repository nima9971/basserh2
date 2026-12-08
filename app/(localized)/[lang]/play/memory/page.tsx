import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { translations } from '../../../../../data/translations';
import { SUPPORTED_LANGS, isValidLanguage } from '../../../../../lib/i18n-routing';
import { buildLocalizedMetadata } from '../../../../../lib/seo';
import MemoryGameClient from './MemoryGameClient';

export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isValidLanguage(params.lang)) return {};
  const t = translations[params.lang];
  return buildLocalizedMetadata({
    lang: params.lang,
    pathWithoutLang: '/play/memory',
    title: `${t.games.memory} - ${t.games.title} | ${t.footer.brandName}`,
    description: t.games.memoryDesc,
  });
}

export default function MemoryPage({ params }: { params: { lang: string } }) {
  if (!isValidLanguage(params.lang)) {
    notFound();
  }
  return (
    <div className="py-10 px-4 md:py-16 md:px-6">
      <MemoryGameClient />
    </div>
  );
}
