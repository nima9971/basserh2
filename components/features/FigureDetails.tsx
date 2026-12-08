
import React from 'react';
import { HistoricalFigure, Language, Translations } from '../../types';
import { 
  ArrowLeft, 
  Sparkles, 
  Calendar, 
  Moon, 
  User, 
  MapPin, 
  Heart, 
  ShieldCheck,
  Star
} from 'lucide-react';

interface FigureDetailsProps {
  figure: HistoricalFigure;
  lang: Language;
  t: Translations;
  onBack: () => void;
}

export const FigureDetails: React.FC<FigureDetailsProps> = ({ figure, lang, t, onBack }) => {
  const accentColor = figure.category === 'Prophet' ? 'emerald' : figure.category === 'Imam' ? 'violet' : 'pink';

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 md:px-6 md:py-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <button 
        onClick={onBack}
        className={`flex items-center gap-2 font-black mb-4 md:mb-8 transition-transform hover:-translate-x-2 rtl:hover:translate-x-2 text-${accentColor}-600`}
      >
        <ArrowLeft size={18} className="rtl:rotate-180" />
        {t.common.back}
      </button>

      <div className="bg-white rounded-3xl md:rounded-[3rem] shadow-2xl overflow-hidden border-2 md:border-4 border-white flex flex-col lg:flex-row">
        {/* Cinematic Header */}
        <div className="lg:w-2/5 relative h-[250px] md:h-[450px] lg:h-auto overflow-hidden">
          <img 
            src={figure.image} 
            alt={figure.name[lang]} 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
          <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-end items-start text-start">
            <span className={`bg-${accentColor}-500 text-white px-3 py-1 md:px-5 md:py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-2 md:mb-4 shadow-xl`}>
              {figure.category}
            </span>
            <h1 className="text-2xl md:text-5xl font-black text-white mb-1 leading-tight">
              {figure.name[lang]}
            </h1>
            <p className={`text-${accentColor}-200 text-sm md:text-xl font-bold italic`}>
              {figure.titles[lang]}
            </p>
          </div>
        </div>

        {/* Info Content */}
        <div className="lg:w-3/5 p-6 md:p-12 lg:p-16 text-start bg-gray-50/30">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8 mb-8">
            <DetailItem 
              icon={<Calendar className={`text-${accentColor}-500`} size={20} />} 
              label={t.stars.birth} 
              value={figure.birth[lang]} 
            />
            <DetailItem 
              icon={<Moon className={`text-${accentColor}-500`} size={20} />} 
              label={t.stars.death} 
              value={figure.death[lang]} 
            />
            <DetailItem 
              icon={<User className={`text-${accentColor}-500`} size={20} />} 
              label={t.stars.father} 
              value={figure.father[lang]} 
            />
            <DetailItem 
              icon={<Heart className={`text-${accentColor}-500`} size={20} />} 
              label={t.stars.mother} 
              value={figure.mother[lang]} 
            />
            <DetailItem 
              icon={<MapPin className={`text-${accentColor}-500`} size={20} />} 
              label={t.stars.birthPlace} 
              value={figure.birthPlace[lang]} 
            />
            <DetailItem 
              icon={<ShieldCheck className={`text-${accentColor}-500`} size={20} />} 
              label={t.stars.shrine} 
              value={figure.shrinePlace[lang]} 
            />
          </div>

          <div className={`bg-${accentColor}-50 rounded-2xl md:rounded-[2rem] p-6 md:p-10 border-2 border-${accentColor}-100 relative overflow-hidden mb-8 shadow-inner`}>
            <div className={`absolute top-0 end-0 p-4 md:p-8 opacity-5 text-${accentColor}-400 pointer-events-none`}>
               {/* Fix: Replaced invalid md:size prop with Tailwind responsive classes */}
               <Sparkles className="w-20 h-20 md:w-[120px] md:h-[120px]" />
            </div>
            <h3 className={`text-lg md:text-xl font-black text-${accentColor}-800 mb-3 flex items-center gap-2`}>
              <Star size={18} fill="currentColor" />
              {t.stars.legacy}
            </h3>
            <p className={`text-${accentColor}-900 text-xl md:text-2xl font-black leading-tight md:leading-snug`}>
              {figure.knownFor[lang]}
            </p>
          </div>

          <div className="prose prose-sm md:prose-lg max-w-none">
             <h4 className="text-gray-900 font-black text-lg md:text-2xl mb-3">Life Summary</h4>
             <p className="text-gray-600 font-medium leading-relaxed italic border-s-4 border-gray-200 pl-4">
               "{figure.summary[lang]}"
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const DetailItem: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 bg-white p-3 rounded-2xl shadow-sm border border-gray-100 md:gap-4 md:p-4">
    <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0 md:w-12 md:h-12 md:rounded-2xl">
      {icon}
    </div>
    <div>
      <span className="text-[9px] font-black uppercase tracking-widest text-gray-400 block mb-0.5 md:text-[10px]">
        {label}
      </span>
      <span className="text-sm font-black text-gray-800 leading-tight md:text-lg">
        {value}
      </span>
    </div>
  </div>
);
