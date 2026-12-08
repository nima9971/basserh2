'use client';

import React from 'react';
import { useLanguage } from '../../../../context/LanguageContext';
import { DailyDua } from '../../../../components/features/DailyDua';

export function SoulClient() {
  const { t, lang } = useLanguage();

  return (
    <div className="py-20 px-4 md:py-24 md:px-6">
      <DailyDua lang={lang} t={t} />
    </div>
  );
}
