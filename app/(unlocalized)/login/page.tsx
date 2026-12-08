
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../../context/LanguageContext';
import { LoginPage } from '../../../components/features/LoginPage';

export default function Page() {
  const { t, lang, setLang } = useLanguage();
  const router = useRouter();

  return (
    <div className="py-20 px-4 md:py-24 md:px-6">
      <LoginPage lang={lang} setLang={setLang} t={t} onBack={() => router.push(`/${lang}`)} />
    </div>
  );
}
