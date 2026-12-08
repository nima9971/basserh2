'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '../../../../context/LanguageContext';
import { GameCard } from '../../../../components/ui/Cards';
import { Zaki, Ameena } from '../../../../components/ui/Characters';
import { localizePath } from '../../../../lib/i18n-routing';

export function PlayClient() {
  const { t, lang } = useLanguage();
  const router = useRouter();

  return (
    <section className="max-w-7xl mx-auto px-4 py-8 md:px-6 md:py-12 relative">
      <div className="absolute top-0 start-0 hidden lg:block">
        <Zaki className="w-20 h-20" action="peeking" />
      </div>
      <div className="absolute bottom-0 end-0 hidden lg:block">
        <Ameena className="w-24 h-24" action="waving" />
      </div>
      <div className="text-center mb-12 animate-in fade-in slide-in-from-top-4 md:mb-20">
        <h2 className="text-4xl font-black text-emerald-700 mb-4 md:text-6xl md:mb-6">{t.sections.gamesTitle}</h2>
        <p className="text-lg text-gray-600 font-medium md:text-2xl">{t.sections.gamesSubtitle}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto md:gap-12 relative z-10">
        <GameCard 
          title={t.games.quiz}
          desc={t.games.quizDesc}
          icon="quiz"
          color="border-violet-500"
          playText={t.games.playNow}
          onClick={() => router.push(localizePath('/play/quiz', lang))}
        />
        <GameCard 
          title={t.games.memory}
          desc={t.games.memoryDesc}
          icon="memory"
          color="border-pink-500"
          playText={t.games.playNow}
          onClick={() => router.push(localizePath('/play/memory', lang))}
        />
        <GameCard 
          title={t.games_ui.nourTitle}
          desc={t.games_ui.nourDesc}
          icon="pattern"
          color="border-amber-500"
          playText={t.games.playNow}
          onClick={() => router.push(localizePath('/play/pattern', lang))}
        />
      </div>
    </section>
  );
}
