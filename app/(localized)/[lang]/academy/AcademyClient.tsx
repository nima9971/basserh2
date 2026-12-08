'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../../../../context/LanguageContext';
import { KidCard } from '../../../../components/ui/Cards';
import { Zaki } from '../../../../components/ui/Characters';
import { Course } from '../../../../types';
import { localizePath } from '../../../../lib/i18n-routing';

interface AcademyClientProps {
  initialCourses: Course[];
}

export const AcademyClient: React.FC<AcademyClientProps> = ({ initialCourses }) => {
  const { t, lang } = useLanguage();

  return (
    <section className="max-w-7xl mx-auto px-4 py-8 md:px-6 md:py-12 relative">
      <div className="absolute top-0 start-10 hidden lg:block -translate-y-6">
        <Zaki className="w-24 h-24" action="peeking" />
      </div>
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4 md:mb-20">
        <h2 className="text-4xl font-black text-gray-900 mb-4 md:text-6xl md:mb-6">{t.sections.academyTitle}</h2>
        <p className="text-lg text-gray-600 font-medium md:text-2xl">{t.sections.academySubtitle}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        {initialCourses.map(course => (
          <Link key={course.id} href={localizePath(`/academy/${course.id}`, lang)}>
            <KidCard 
              course={course} 
              lang={lang} 
              onClick={() => {}} 
            />
          </Link>
        ))}
      </div>
    </section>
  );
};
