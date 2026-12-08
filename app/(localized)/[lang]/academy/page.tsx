import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { courses } from '../../../../data/courses';
import { translations } from '../../../../data/translations';
import { SUPPORTED_LANGS, isValidLanguage } from '../../../../lib/i18n-routing';
import { buildLocalizedMetadata } from '../../../../lib/seo';
import { AcademyClient } from './AcademyClient';

export function generateStaticParams() {
  return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  if (!isValidLanguage(params.lang)) return {};
  const t = translations[params.lang];
  return buildLocalizedMetadata({
    lang: params.lang,
    pathWithoutLang: '/academy',
    title: `${t.sections.academyTitle} - ${t.footer.brandName}`,
    description: t.sections.academySubtitle,
  });
}

export default function AcademyPage({ params }: { params: { lang: string } }) {
  if (!isValidLanguage(params.lang)) {
    notFound();
  }
  return <AcademyClient initialCourses={courses} />;
}
