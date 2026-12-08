'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../../../context/LanguageContext';
import { FiguresList } from '../../../../components/features/FiguresList';
import { localizePath } from '../../../../lib/i18n-routing';

export function StarsClient() {
  const { t, lang } = useLanguage();
  const router = useRouter();

  return (
    <div className="pt-10">
      <FiguresList 
        lang={lang} 
        t={t} 
        onSelect={(figure) => router.push(localizePath(`/stars/${figure.id}`, lang))} 
      />
    </div>
  );
}
