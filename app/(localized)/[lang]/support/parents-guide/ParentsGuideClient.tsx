'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../../../../context/LanguageContext';
import { Button } from '../../../../../components/ui/Button';
import { ArrowLeft, BookOpenCheck } from 'lucide-react';
import { Ameena } from '../../../../../components/ui/Characters';
import { localizePath } from '../../../../../lib/i18n-routing';

export function ParentsGuideClient() {
  const { t, lang } = useLanguage();
  const router = useRouter();

  return (
    <section className="max-w-5xl mx-auto px-4 py-16 md:py-24 relative">
      <div className="absolute top-0 end-0 md:end-10 animate-float-slow">
        <Ameena className="w-24 h-24 md:w-32 md:h-32" action="waving" />
      </div>
      <div className="text-center mb-16 animate-in fade-in slide-in-from-top-4">
        <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center text-emerald-600 mx-auto mb-8 shadow-inner border-2 border-white">
          <BookOpenCheck size={48} />
        </div>
        <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">{t.support.parentsTitle}</h2>
        <p className="text-lg md:text-2xl text-gray-600 font-medium max-w-2xl mx-auto">{t.support.parentsDesc}</p>
      </div>
      <div className="bg-white/80 backdrop-blur-xl rounded-[3rem] p-8 md:p-16 shadow-2xl border-4 border-white leading-relaxed text-gray-700 font-medium md:text-xl relative z-10">
        <div className="space-y-8">
          <p>Basserh Academy is designed as a safe, ad-free environment where Islamic values are taught through storytelling and play. Our curriculum is vetted by educational experts and religious scholars.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border-2 border-emerald-50">
              <h5 className="font-black text-emerald-700 mb-2">Age Appropriate</h5>
              <p className="text-sm">Content is tagged for specific age groups (4-17) to ensure complexity and safety match your child's stage.</p>
            </div>
            <div className="bg-white p-6 rounded-3xl border-2 border-emerald-50">
              <h5 className="font-black text-emerald-700 mb-2">Safe Exploration</h5>
              <p className="text-sm">No external links or unmonitored chat rooms. Your child's privacy is our primary spiritual duty.</p>
            </div>
          </div>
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
