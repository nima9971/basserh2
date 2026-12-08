'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../../../../context/LanguageContext';
import { FigureDetails } from '../../../../../components/features/FigureDetails';
import { HistoricalFigure } from '../../../../../types';
import { localizePath } from '../../../../../lib/i18n-routing';

export function StarDetailClient({ figure }: { figure: HistoricalFigure }) {
  const router = useRouter();
  const { t, lang } = useLanguage();

  return (
    <div className="py-20 md:py-24">
      <FigureDetails figure={figure} lang={lang} t={t} onBack={() => router.push(localizePath('/stars', lang))} />
    </div>
  );
}
