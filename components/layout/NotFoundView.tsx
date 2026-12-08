'use client';

import React from 'react';
import Link from 'next/link';
import { Zaki } from '../ui/Characters';
import { Button } from '../ui/Button';
import { useLanguage } from '../../context/LanguageContext';
import { localizePath } from '../../lib/i18n-routing';

export function NotFoundView() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-48 h-48 mb-8">
        <Zaki className="w-full h-full" action="reading" />
      </div>
      <h1 className="text-6xl font-black text-gray-900 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-gray-600 mb-8">
        This scroll seems to be missing from our library!
      </h2>
      <Link href={localizePath('/', lang)}>
        <Button variant="primary" size="lg">
          {t.support.backHome}
        </Button>
      </Link>
    </div>
  );
}
