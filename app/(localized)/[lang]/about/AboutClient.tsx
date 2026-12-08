'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../../../context/LanguageContext';
import { Button } from '../../../../components/ui/Button';
import { ArrowLeft, Info } from 'lucide-react';
import { Zaki, Ameena } from '../../../../components/ui/Characters';
import { localizePath } from '../../../../lib/i18n-routing';

export function AboutClient() {
  const { t, lang } = useLanguage();
  const router = useRouter();

  return (
    <section className="max-w-5xl mx-auto px-4 py-16 md:py-24 relative">
      <div className="absolute top-0 end-0 md:end-10 animate-float-slow">
        <Ameena className="w-24 h-24 md:w-32 md:h-32" action="waving" />
      </div>
      <div className="text-center mb-16 animate-in fade-in slide-in-from-top-4">
        <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center text-emerald-600 mx-auto mb-8 shadow-inner border-2 border-white">
          <Info size={48} />
        </div>
        <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">{t.footer.about}</h2>
        <p className="text-lg md:text-2xl text-gray-600 font-medium max-w-2xl mx-auto">{t.support.aboutDesc}</p>
      </div>
      <div className="bg-white/80 backdrop-blur-xl rounded-[3rem] p-8 md:p-16 shadow-2xl border-4 border-white leading-relaxed text-gray-700 font-medium md:text-xl relative z-10">
         <p className="text-2xl font-black text-emerald-800 mb-4">{t.support.visionTitle}</p>
         <p>{t.support.visionDesc}</p>
         <div className="flex justify-center py-10">
            <Zaki className="w-48 h-48" action="waving" />
         </div>
      </div>
      <div className="mt-12 text-center flex flex-col items-center gap-6">
        <Button variant="outline" onClick={() => router.push(localizePath('/', lang))}>
          <ArrowLeft size={18} />
          {t.support.backHome}
        </Button>
      </div>
    </section>
  );
}
