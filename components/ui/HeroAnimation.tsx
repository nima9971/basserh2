
import React from 'react';
import { 
  BookOpen, 
  Sparkles, 
  Star, 
  Gamepad2, 
  Heart, 
  Flower2,
  Cloud
} from 'lucide-react';
import { Zaki, Ameena } from './Characters';

export const HeroAnimation: React.FC = () => {
  return (
    <div className="relative w-full h-[550px] flex items-center justify-center select-none overflow-visible">
      
      {/* Background Floating Cloud Base */}
      <div className="absolute w-[90%] h-[200px] bg-sky-100/40 blur-3xl rounded-full bottom-20 animate-pulse" />
      
      {/* The Floating Island Platform */}
      <div className="relative w-full max-w-xl aspect-square flex items-center justify-center">
        
        {/* ZAKI SCENE - Top Left Cloud */}
        <div className="absolute start-0 top-10 animate-float-slow z-20">
          <div className="relative">
            {/* The Cloud Zaki sits on */}
            <div className="absolute -bottom-10 -left-10 text-white/80 scale-[2]">
              <Cloud size={48} fill="currentColor" />
            </div>
            <Zaki className="w-40 h-40" action="reading" />
            {/* Spiritual Particles */}
            {[...Array(3)].map((_, i) => (
              <div 
                key={i} 
                className="knowledge-particle text-amber-400" 
                style={{ insetInlineStart: `${30 + i * 20}%`, animationDelay: `${i * 0.6}s` }}
              >
                <Sparkles size={16} />
              </div>
            ))}
          </div>
          <div className="mt-2 bg-emerald-500 text-white px-4 py-1 rounded-full text-[10px] font-black shadow-lg text-center">
            Zaki the Scholar
          </div>
        </div>

        {/* AMEENA SCENE - Bottom Right Garden */}
        <div className="absolute end-0 bottom-10 animate-float z-20" style={{ animationDelay: '1s' }}>
          <div className="relative">
             {/* The Garden Patch */}
             <div className="absolute -bottom-10 -right-10 w-48 h-20 bg-emerald-100/60 rounded-full blur-xl" />
             <div className="absolute -top-10 -right-4 text-pink-400 animate-float-slow">
                <Flower2 size={32} fill="currentColor" />
             </div>
             <Ameena className="w-40 h-40" action="waving" />
          </div>
          <div className="mt-2 bg-pink-500 text-white px-4 py-1 rounded-full text-[10px] font-black shadow-lg text-center">
            Ameena the Kind
          </div>
        </div>

        {/* CENTRAL LOGO HEART */}
        <div className="relative z-10 w-72 h-72 bg-white rounded-[5rem] shadow-2xl border-[12px] border-emerald-50 flex items-center justify-center overflow-hidden animate-float-slow" style={{ animationDelay: '0.5s' }}>
           <div className="absolute inset-0 bg-gradient-to-br from-sky-50 to-transparent" />
           <div className="relative flex flex-col items-center">
              <div className="w-28 h-28 bg-emerald-500 rounded-[2.5rem] flex items-center justify-center text-white shadow-xl">
                 <Heart size={56} fill="currentColor" />
              </div>
              <div className="mt-6 flex flex-col items-center">
                 <span className="text-3xl font-black text-emerald-900 tracking-tighter">Basserh</span>
                 <span className="text-xs font-bold text-emerald-600 uppercase tracking-[0.3em]">Academy</span>
              </div>
           </div>
        </div>

        {/* Floating Tablet/Game Element in center */}
        <div className="absolute top-[60%] start-[-5%] bg-violet-600 p-2 rounded-2xl shadow-2xl border-4 border-white rotate-12 animate-float-slow z-30">
           <Gamepad2 size={32} className="text-white" />
        </div>

        {/* Extra Sparkles */}
        <div className="absolute top-1/4 right-0 text-amber-300 animate-glow-pulse">
           <Star size={24} fill="currentColor" />
        </div>

      </div>
    </div>
  );
};
