import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { translations } from '../../../../../data/translations';
import { SUPPORTED_LANGS, isValidLanguage } from '../../../../../lib/i18n-routing';
import { buildLocalizedMetadata } from '../../../../../lib/seo';
import { ParentsGuideClient } from './ParentsGuideClient';

export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isValidLanguage(params.lang)) return {};
  const t = translations[params.lang];
  return buildLocalizedMetadata({
    lang: params.lang,
    pathWithoutLang: '/support/parents-guide',
    title: `${t.support.parentsTitle} - ${t.footer.brandName}`,
    description: t.support.parentsDesc,
  });
}

export default function ParentsGuidePage({ params }: { params: { lang: string } }) {
  if (!isValidLanguage(params.lang)) {
    notFound();
  }
  return <ParentsGuideClient />;
}
