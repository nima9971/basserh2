'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../../../../context/LanguageContext';
import { ProductCard } from '../../../../components/ui/Cards';
import { Ameena } from '../../../../components/ui/Characters';
import { Product } from '../../../../types';
import { localizePath } from '../../../../lib/i18n-routing';

interface BazaarClientProps {
  initialProducts: Product[];
}

export const BazaarClient: React.FC<BazaarClientProps> = ({ initialProducts }) => {
  const { t, lang } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 py-8 md:px-6 md:py-12 relative">
      <div className="absolute top-0 end-20 hidden lg:block -translate-y-8">
        <Ameena className="w-24 h-24" action="waving" />
      </div>
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4 md:mb-20">
        <h2 className="text-4xl font-black text-pink-600 mb-4 md:text-6xl md:mb-6">{t.shop.title}</h2>
        <p className="text-lg text-gray-600 font-medium md:text-2xl">Acquire rare artifacts and gear.</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        {initialProducts.map(product => (
          <Link key={product.id} href={localizePath(`/bazaar/${product.id}`, lang)}>
            <ProductCard 
              product={product} 
              lang={lang} 
              currencyText={t.shop.currency} 
              buyText={t.shop.buyNow}
              onClick={() => {}} 
            />
          </Link>
        ))}
      </div>
    </section>
  );
};
