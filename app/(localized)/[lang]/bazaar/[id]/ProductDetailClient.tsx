'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../../../../context/LanguageContext';
import { ProductDetails } from '../../../../../components/features/ProductDetails';
import { Product } from '../../../../../types';
import { localizePath } from '../../../../../lib/i18n-routing';

export function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter();
  const { t, lang } = useLanguage();

  return (
    <div className="py-20 px-4 md:py-24 md:px-6">
      <ProductDetails product={product} lang={lang} t={t} onBack={() => router.push(localizePath('/bazaar', lang))} />
    </div>
  );
}
