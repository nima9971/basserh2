import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { courses } from '../../../../../data/courses';
import { translations } from '../../../../../data/translations';
import { SUPPORTED_LANGS, isValidLanguage } from '../../../../../lib/i18n-routing';
import { buildLocalizedMetadata } from '../../../../../lib/seo';
import { CourseDetailClient } from './CourseDetailClient';

export function generateStaticParams() {
  return SUPPORTED_LANGS.flatMap((lang) =>
    courses.map((course) => ({ lang, id: course.id }))
  );
}

export function generateMetadata({
  params,
}: {
  params: { lang: string; id: string };
}): Metadata {
  if (!isValidLanguage(params.lang)) return {};
  const course = courses.find((c) => c.id === params.id);
  if (!course) return {};
  const t = translations[params.lang];
  return buildLocalizedMetadata({
    lang: params.lang,
    pathWithoutLang: `/academy/${course.id}`,
    title: `${course.title[params.lang]} - ${t.sections.academyTitle} | ${t.footer.brandName}`,
    description: course.description[params.lang],
  });
}

export default function CourseDetailPage({
  params,
}: {
  params: { lang: string; id: string };
}) {
  if (!isValidLanguage(params.lang)) {
    notFound();
  }
  const course = courses.find((c) => c.id === params.id);
  if (!course) {
    notFound();
  }
  return <CourseDetailClient course={course} />;
}
