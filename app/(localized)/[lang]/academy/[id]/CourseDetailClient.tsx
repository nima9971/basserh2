'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../../../../context/LanguageContext';
import { CourseDetails } from '../../../../../components/features/CourseDetails';
import { Course } from '../../../../../types';
import { localizePath } from '../../../../../lib/i18n-routing';

export function CourseDetailClient({ course }: { course: Course }) {
  const router = useRouter();
  const { t, lang } = useLanguage();

  const handleBack = () => router.push(localizePath('/academy', lang));

  return (
    <div className="py-20 px-4 md:py-24 md:px-6">
      <button onClick={handleBack} className="max-w-4xl mx-auto flex items-center gap-2 text-emerald-700 font-black mb-6 hover:-translate-x-1 rtl:hover:translate-x-1 transition-transform md:mb-8">
        ← {t.games_ui.back}
      </button>
      <CourseDetails course={course} lang={lang} t={t} onBack={handleBack} />
    </div>
  );
}
