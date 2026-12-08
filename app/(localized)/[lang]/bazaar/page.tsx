import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products } from '../../../../data/products';
import { translations } from '../../../../data/translations';
import { SUPPORTED_LANGS, isValidLanguage } from '../../../../lib/i18n-routing';
import { BAZAAR_SUBTITLES, buildLocalizedMetadata } from '../../../../lib/seo';
import { BazaarClient } from './BazaarClient';

export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isValidLanguage(params.lang)) return {};
  const t = translations[params.lang];
  return buildLocalizedMetadata({
    lang: params.lang,
    pathWithoutLang: '/bazaar',
    title: `${t.shop.title} - ${t.footer.brandName}`,
    description: BAZAAR_SUBTITLES[params.lang],
  });
}

export default function BazaarPage({ params }: { params: { lang: string } }) {
  if (!isValidLanguage(params.lang)) {
    notFound();
  }
  return <BazaarClient initialProducts={products} />;
}
