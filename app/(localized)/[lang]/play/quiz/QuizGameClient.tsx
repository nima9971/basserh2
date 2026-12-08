'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../../../../context/LanguageContext';
import { QuizGame } from '../../../../../components/features/QuizGame';
import { localizePath } from '../../../../../lib/i18n-routing';

export function QuizGameClient() {
  const { lang, t } = useLanguage();
  const router = useRouter();

  return (
    <div className="py-10 px-4 md:py-16 md:px-6">
      <QuizGame lang={lang} t={t} onClose={() => router.push(localizePath('/play', lang))} />
    </div>
  );
}
