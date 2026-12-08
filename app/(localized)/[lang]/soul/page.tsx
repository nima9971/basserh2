import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { translations } from '../../../../data/translations';
import { SUPPORTED_LANGS, isValidLanguage } from '../../../../lib/i18n-routing';
import { buildLocalizedMetadata } from '../../../../lib/seo';
import { SoulClient } from './SoulClient';

export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isValidLanguage(params.lang)) return {};
  const t = translations[params.lang];
  return buildLocalizedMetadata({
    lang: params.lang,
    pathWithoutLang: '/soul',
    title: `${t.sections.duaTitle} - ${t.nav.duas} | ${t.footer.brandName}`,
    description: t.sections.duaSubtitle,
  });
}

export default function SoulPage({ params }: { params: { lang: string } }) {
  if (!isValidLanguage(params.lang)) {
    notFound();
  }
  return <SoulClient />;
}
