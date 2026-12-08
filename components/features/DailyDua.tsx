
import React, { useState } from 'react';
import { Dua, Language, Translations } from '../../types';
import { duas } from '../../data/duas';
import { Button } from '../ui/Button';
import { Heart, Volume2, ArrowRight, Sparkles } from 'lucide-react';
import { Ameena } from '../ui/Characters';

interface DailyDuaProps {
  lang: Language;
  t: Translations;
}

export const DailyDua: React.FC<DailyDuaProps> = ({ lang, t }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const currentDua = duas[currentIdx];

  const playAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentDua.arabic);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.8;
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-[3rem] p-10 md:p-14 shadow-2xl relative overflow-hidden border-4 border-amber-50">
      <div className="absolute top-0 end-0 w-48 h-48 bg-amber-50 rounded-be-none rounded-es-[10rem] -z-0" />
      <div className="absolute bottom-4 end-4 hidden md:block">
        <Ameena className="w-24 h-24" action="waving" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-6 mb-12">
          <div className="w-20 h-20 bg-amber-100 rounded-3xl flex items-center justify-center text-amber-600 shadow-inner">
            <Heart size={40} fill="currentColor" />
          </div>
          <div className="text-start">
            <div className="flex items-center gap-2 text-amber-600 font-black uppercase tracking-widest text-xs mb-1">
              <Sparkles size={14} />
              Spiritual Nourishment
            </div>
            <h2 className="text-3xl font-black text-gray-900">{currentDua.title[lang]}</h2>
          </div>
        </div>

        <div className="bg-amber-50/50 border-2 border-amber-50 rounded-[2.5rem] p-10 mb-10 text-center shadow-inner group">
          <p className="text-4xl md:text-5xl leading-relaxed text-gray-800 mb-8 font-black">
            {currentDua.arabic}
          </p>
          <div className="h-px w-24 bg-amber-200 mx-auto mb-8" />
          <p className="text-xl italic text-amber-700 font-medium">
            {currentDua.transliteration.en}
          </p>
        </div>

        <div className="mb-14 text-center px-8">
          <p className="text-gray-500 text-2xl font-medium leading-relaxed italic">
            "{currentDua.translation[lang]}"
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <Button 
            variant="amber" 
            size="lg"
            onClick={playAudio}
            className={`px-10 py-5 shadow-xl shadow-amber-200 ${isPlaying ? 'animate-pulse' : ''} gap-3`}
          >
            <Volume2 size={24} />
            {isPlaying ? 'Reciting...' : 'Listen to Recitation'}
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => setCurrentIdx((currentIdx + 1) % duas.length)}
            className="px-10 border-amber-200 text-amber-700 hover:bg-amber-50"
          >
            Next Dua
            <ArrowRight size={24} className="rtl:rotate-180" />
          </Button>
        </div>
      </div>
    </div>
  );
};
