'use client';

import React from 'react';
import { useLanguage } from '../../../../context/LanguageContext';
import { StoriesList } from '../../../../components/features/StoriesList';

export function LibraryClient() {
  const { t, lang } = useLanguage();

  return (
    <div className="py-20 px-4 md:py-24 md:px-6">
      <StoriesList lang={lang} t={t} />
    </div>
  );
}
