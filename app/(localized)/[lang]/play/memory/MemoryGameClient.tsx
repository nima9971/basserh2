'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../../../../context/LanguageContext';
import { MemoryGame } from '../../../../../components/features/MemoryGame';
import { localizePath } from '../../../../../lib/i18n-routing';

export default function MemoryGameClient() {
  const { lang, t } = useLanguage();
  const router = useRouter();

  return (
    <MemoryGame lang={lang} t={t} onClose={() => router.push(localizePath('/play', lang))} />
  );
}
