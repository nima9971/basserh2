
import React from 'react';
import { HistoricalFigure, Language, Translations } from '../../types';
import { historicalFigures } from '../../data/figures';
import { Sparkles, Star, Heart } from 'lucide-react';
import { Zaki } from '../ui/Characters';

interface FiguresListProps {
  lang: Language;
  t: Translations;
  onSelect: (figure: HistoricalFigure) => void;
}

export const FiguresList: React.FC<FiguresListProps> = ({ lang, t, onSelect }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in duration-700 relative">
      <div className="absolute top-10 start-10 hidden lg:block animate-float-slow">
        <Zaki className="w-24 h-24" action="peeking" />
      </div>
      <header className="text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 bg-emerald-100/50 text-emerald-800 px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest mb-6 border border-emerald-200">
          <Sparkles size={16} />
          {t.stars.title}
        </div>
        <h2 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 tracking-tight">
          {t.stars.title}
        </h2>
        <p className="text-xl text-gray-600 font-medium max-w-2xl mx-auto leading-relaxed">
          {t.stars.subtitle}
        </p>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {historicalFigures.map((figure) => (
          <div 
            key={figure.id}
            onClick={() => onSelect(figure)}
            className="group relative cursor-pointer"
          >
            <div className={`
              absolute -inset-2 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500
              ${figure.category === 'Prophet' ? 'bg-emerald-400' : figure.category === 'Imam' ? 'bg-violet-400' : 'bg-pink-400'}
            `} />
            <div className="relative bg-white rounded-[2.2rem] overflow-hidden shadow-xl border-4 border-white transition-all duration-500 group-hover:-translate-y-3">
              <div className="aspect-[4/5] relative">
                <img 
                  src={figure.image} 
                  alt={figure.name[lang]} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Category Badge */}
                <div className={`
                  absolute top-4 start-4 px-4 py-1.5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-white shadow-lg
                  ${figure.category === 'Prophet' ? 'bg-emerald-500' : figure.category === 'Imam' ? 'bg-violet-500' : 'bg-pink-500'}
                `}>
                  {figure.category}
                </div>
              </div>
              
              <div className="p-6 text-start">
                <h3 className="text-xl font-black text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors">
                  {figure.name[lang]}
                </h3>
                <p className="text-xs text-gray-400 font-bold line-clamp-1 italic">
                  {figure.titles[lang]}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
