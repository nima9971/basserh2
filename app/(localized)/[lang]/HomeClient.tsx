'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '../../../context/LanguageContext';
import { HeroAnimation } from '../../../components/ui/HeroAnimation';
import { Button } from '../../../components/ui/Button';
import { KidCard, GameCard } from '../../../components/ui/Cards';
import { DailyDua } from '../../../components/features/DailyDua';
import { courses } from '../../../data/courses';
import { Nour, Zaki } from '../../../components/ui/Characters';
import { localizePath } from '../../../lib/i18n-routing';
import { GraduationCap, Sparkles, Rocket, ArrowRight, Gamepad2, Heart } from 'lucide-react';

export function HomeClient() {
  const { t, lang } = useLanguage();

  return (
    <div className="-mt-24 pt-24 space-y-24 pb-20 md:space-y-40 md:pb-32">
      <Nour />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden py-10 px-4 pt-32 md:pt-48 md:pb-24 md:px-6">
        <div className="absolute top-0 end-0 w-64 h-64 bg-sky-200/40 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2 rtl:-translate-x-1/2 md:w-[600px] md:h-[600px] md:blur-[140px]" />
        <div className="absolute bottom-0 start-0 w-64 h-64 bg-amber-200/40 blur-[80px] rounded-full translate-y-1/2 -translate-x-1/2 rtl:translate-x-1/2 md:w-[500px] md:h-[500px] md:blur-[120px]" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10 md:gap-16">
          <div className="text-center lg:text-start order-2 lg:order-1 px-2">
            <div className="inline-flex items-center gap-2 bg-emerald-100/50 text-emerald-800 px-4 py-1.5 rounded-full font-bold mb-6 shadow-sm border border-emerald-200 animate-in fade-in slide-in-from-bottom-2 duration-700 md:px-6 md:py-2 md:mb-8">
              <Rocket size={18} className="animate-bounce" />
              <span className="text-xs md:text-sm">{t.hero.badge}</span>
            </div>
            
            <h1 className="text-4xl font-black text-gray-900 mb-6 tracking-tighter leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 md:text-7xl lg:text-8xl md:mb-8 md:leading-[1.05]">
              {t.home.heroTitle}
            </h1>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 md:text-2xl md:mb-12">
              {t.hero.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 md:gap-6">
              <Link href={localizePath('/academy', lang)} className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="shadow-xl shadow-emerald-200/50 w-full sm:min-w-[200px]">
                  <GraduationCap size={22} />
                  {t.home.startLearning}
                </Button>
              </Link>
              <Link href={localizePath('/stars', lang)} className="w-full sm:w-auto">
                <Button variant="pink" size="lg" className="shadow-xl shadow-pink-200/50 w-full sm:min-w-[200px]">
                  <Sparkles size={22} />
                  {t.nav.stars}
                </Button>
              </Link>
            </div>
          </div>

          <div className="order-1 lg:order-2 animate-in fade-in zoom-in duration-1000 transform scale-90 md:scale-100">
             <HeroAnimation />
          </div>
        </div>
      </div>
      
      {/* Academy Selection */}
      <section className="max-w-7xl mx-auto px-4 relative md:px-6">
        <div className="absolute -top-10 end-0 hidden lg:block">
           <Zaki className="w-24 h-24" action="peeking" />
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-10 gap-6 md:mb-16">
          <div className="text-center md:text-start">
            <div className="flex items-center justify-center md:justify-start gap-3 text-emerald-600 font-black uppercase tracking-widest text-[10px] mb-3 md:text-sm md:mb-4">
              <GraduationCap size={18} />
              {t.sections.academyTracks}
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-2 md:text-5xl">{t.sections.academyTitle}</h2>
            <p className="text-gray-600 text-sm font-medium md:text-xl">{t.sections.academySubtitle}</p>
          </div>
          <Link href={localizePath('/academy', lang)} className="w-full md:w-auto">
            <Button variant="outline" size="sm" className="group border-emerald-500 text-emerald-700 hover:bg-emerald-50 w-full md:w-auto">
              {t.sections.viewTracks}
              <ArrowRight size={18} className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {courses.slice(0, 3).map(course => (
            <Link key={course.id} href={localizePath(`/academy/${course.id}`, lang)}>
              <KidCard course={course} lang={lang} onClick={() => {}} />
            </Link>
          ))}
        </div>
      </section>

      {/* Games Preview */}
      <section className="bg-gray-900 py-16 text-white overflow-hidden relative rounded-3xl mx-3 shadow-2xl md:py-32 md:rounded-[4rem] md:mx-0">
        <div className="max-w-7xl mx-auto px-4 relative z-10 md:px-6">
          <div className="text-center mb-12 md:mb-20">
            <div className="flex items-center justify-center gap-3 text-violet-400 font-black uppercase tracking-widest text-[10px] mb-4 md:text-sm">
              <Gamepad2 size={20} />
              {t.sections.gameArena}
            </div>
            <h2 className="text-4xl font-black mb-4 md:text-6xl md:mb-6">{t.games.title}</h2>
            <p className="text-sm text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed md:text-xl">
              {t.sections.gamesSubtitle}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto md:gap-12">
            <Link href={localizePath('/play/quiz', lang)} className="w-full">
              <GameCard 
                title={t.games.quiz}
                desc={t.games.quizDesc}
                icon="quiz"
                color="border-violet-600"
                playText={t.games.playNow}
                onClick={() => {}}
              />
            </Link>
            <Link href={localizePath('/play/memory', lang)} className="w-full">
              <GameCard 
                title={t.games.memory}
                desc={t.games.memoryDesc}
                icon="memory"
                color="border-pink-600"
                playText={t.games.playNow}
                onClick={() => {}}
              />
            </Link>
            <Link href={localizePath('/play/pattern', lang)} className="w-full">
              <GameCard 
                title={t.games_ui.nourTitle}
                desc={t.games_ui.nourDesc}
                icon="pattern"
                color="border-amber-600"
                playText={t.games.playNow}
                onClick={() => {}}
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Daily Dua */}
      <section className="max-w-7xl mx-auto px-4 relative md:px-6">
        <div className="bg-white/40 backdrop-blur-md rounded-3xl p-8 border-4 border-amber-200/50 relative overflow-hidden shadow-xl md:rounded-[4rem] md:p-24">
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="text-center mb-10 md:mb-16">
               <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-700 px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest mb-4 md:px-6 md:py-2 md:text-sm md:mb-6">
                 <Heart size={14} fill="currentColor" />
                 {t.sections.duaBadge}
               </div>
               <h2 className="text-4xl font-black text-amber-900 mb-4 tracking-tight md:text-6xl md:mb-6">{t.nav.duas}</h2>
               <p className="text-amber-800 text-lg font-medium leading-relaxed max-w-2xl mx-auto md:text-2xl">
                 {t.sections.duaSubtitle}
               </p>
            </div>
            <DailyDua lang={lang} t={t} />
          </div>
        </div>
      </section>
    </div>
  );
}
