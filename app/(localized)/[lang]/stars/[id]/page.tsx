import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { historicalFigures } from '../../../../../data/figures';
import { translations } from '../../../../../data/translations';
import { SUPPORTED_LANGS, isValidLanguage } from '../../../../../lib/i18n-routing';
import { buildLocalizedMetadata } from '../../../../../lib/seo';
import { StarDetailClient } from './StarDetailClient';

export function generateStaticParams() {
  return SUPPORTED_LANGS.flatMap((lang) =>
    historicalFigures.map((figure) => ({ lang, id: figure.id }))
  );
}

export function generateMetadata({
  params,
}: {
  params: { lang: string; id: string };
}): Metadata {
  if (!isValidLanguage(params.lang)) return {};
  const figure = historicalFigures.find((f) => f.id === params.id);
  if (!figure) return {};
  const t = translations[params.lang];
  return buildLocalizedMetadata({
    lang: params.lang,
    pathWithoutLang: `/stars/${figure.id}`,
    title: `${figure.name[params.lang]} - ${t.stars.title} | ${t.footer.brandName}`,
    description: figure.summary[params.lang],
  });
}

export default function FigureDetailPage({
  params,
}: {
  params: { lang: string; id: string };
}) {
  if (!isValidLanguage(params.lang)) {
    notFound();
  }
  const figure = historicalFigures.find((f) => f.id === params.id);
  if (!figure) {
    notFound();
  }
  return <StarDetailClient figure={figure} />;
}
