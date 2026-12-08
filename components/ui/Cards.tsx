
// import React from 'react';
// import { Course, Product, Language } from '../../types';
// import { User, Clock, Star, ArrowRight, ShoppingBag, BrainCircuit, Puzzle, Sparkles } from 'lucide-react';

// export const KidCard: React.FC<{ course: Course; lang: Language; onClick: () => void }> = ({ course, lang, onClick }) => (
//   <div 
//     onClick={onClick}
//     className="bg-white rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white hover:border-violet-100 transition-all cursor-pointer group hover:-translate-y-1"
//   >
//     <div className="relative h-48 md:h-56 overflow-hidden">
//       <img src={course.thumbnail} alt={course.title[lang]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
//       <div className="absolute top-3 md:top-4 end-3 md:end-4 bg-white/90 backdrop-blur-sm text-violet-800 font-bold px-2.5 md:px-3 py-1 md:py-1.5 rounded-xl md:rounded-2xl text-[10px] md:text-xs flex items-center gap-1 shadow-sm">
//         <Clock size={10} className="text-violet-500" />
//         Age {course.ageGroup}
//       </div>
//     </div>
//     <div className="p-5 md:p-7 text-start">
//       <h3 className="text-xl md:text-2xl font-black text-gray-800 mb-2 md:mb-3 group-hover:text-violet-600 transition-colors line-clamp-1">{course.title[lang]}</h3>
//       <p className="text-gray-500 text-xs md:text-sm line-clamp-2 mb-4 md:mb-6 leading-relaxed">{course.description[lang]}</p>
//       <div className="flex items-center justify-between pt-3 md:pt-4 border-t border-gray-50">
//         <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs md:text-sm truncate max-w-[70%]">
//           {/* Fix: Replaced invalid md:size prop with Tailwind responsive classes */}
//           <User className="w-3.5 h-3.5 md:w-4 md:h-4" />
//           {course.instructor[lang]}
//         </div>
//         <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-violet-50 flex items-center justify-center text-violet-600 group-hover:bg-violet-600 group-hover:text-white transition-all rtl:rotate-180">
//           {/* Fix: Replaced invalid md:size prop with Tailwind responsive classes */}
//           <ArrowRight className="w-[18px] h-[18px] md:w-5 md:h-5" />
//         </div>
//       </div>
//     </div>
//   </div>
// );

// export const ProductCard: React.FC<{ product: Product; lang: Language; onClick: () => void; currencyText: string; buyText: string }> = ({ product, lang, onClick, currencyText, buyText }) => (
//   <div 
//     onClick={onClick}
//     className="bg-white rounded-2xl md:rounded-[2rem] p-3 md:p-5 shadow-xl border-4 border-transparent hover:border-pink-100 transition-all flex flex-col items-center text-center cursor-pointer group h-full"
//   >
//     <div className="w-full aspect-square rounded-2xl md:rounded-3xl bg-pink-50 overflow-hidden mb-3 md:mb-5 relative shadow-inner">
//       <img src={product.image} alt={product.name[lang]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
//       {product.stock < 10 && (
//         <div className="absolute top-2 md:top-3 start-2 md:start-3 bg-pink-500 text-white text-[8px] md:text-[10px] font-black px-2 py-0.5 md:px-2.5 md:py-1 rounded-full uppercase tracking-tighter shadow-md">
//           Few Left!
//         </div>
//       )}
//     </div>
//     <h3 className="text-sm md:text-lg font-black text-gray-800 mb-1 group-hover:text-pink-600 transition-colors line-clamp-1">{product.name[lang]}</h3>
//     <div className="flex items-center gap-1 mb-2 md:mb-3">
//       {/* Fix: Replaced invalid md:size prop with Tailwind responsive classes */}
//       <Star className="w-3 h-3 md:w-3.5 md:h-3.5 fill-amber-400 text-amber-400" />
//       <span className="text-[10px] md:text-xs text-gray-400 font-black">{product.rating}</span>
//     </div>
//     <p className="text-[10px] md:text-xs text-gray-400 mb-4 md:mb-5 h-6 md:h-8 overflow-hidden line-clamp-2 leading-relaxed italic">{product.description[lang]}</p>
//     <div className="mt-auto w-full flex flex-col xs:flex-row items-center justify-between bg-gray-50 p-2 md:p-3 rounded-xl md:rounded-2xl gap-2">
//       <div className="text-amber-600 font-black text-sm md:text-lg">
//         {product.price}<span className="text-[8px] md:text-[10px] ms-1 opacity-60 uppercase">{currencyText}</span>
//       </div>
//       <div className="flex items-center gap-1.5 md:gap-2 bg-pink-500 text-white text-[9px] md:text-[11px] font-black px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl shadow-md group-hover:bg-pink-600 transition-all w-full xs:w-auto justify-center">
//         {/* Fix: Replaced invalid md:size prop with Tailwind responsive classes */}
//         <ShoppingBag className="w-3 h-3 md:w-3.5 md:h-3.5" />
//         {buyText}
//       </div>
//     </div>
//   </div>
// );

// export const GameCard: React.FC<{ title: string; desc: string; icon: 'quiz' | 'memory' | 'pattern'; color: string; onClick: () => void; playText: string }> = ({ title, desc, icon, color, onClick, playText }) => {
//   const IconComponent = icon === 'quiz' ? BrainCircuit : icon === 'memory' ? Puzzle : Sparkles;
  
//   return (
//     <div 
//       onClick={onClick}
//       className={`bg-white rounded-3xl md:rounded-[2.5rem] p-6 md:p-10 shadow-xl border-b-8 md:border-b-[12px] ${color} cursor-pointer hover:-translate-y-2 transition-all text-center flex flex-col items-center group`}
//     >
//       <div className={`w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-3xl flex items-center justify-center text-2xl md:text-4xl mb-6 md:mb-8 shadow-inner bg-gray-50 group-hover:scale-110 transition-transform`}>
//         <IconComponent className={`w-10 h-10 md:w-12 md:h-12 ${color.replace('border-', 'text-')}`} fill={icon === 'pattern' ? 'currentColor' : 'none'} />
//       </div>
//       <h3 className="text-2xl md:text-3xl font-black mb-2 md:mb-4 text-gray-800 line-clamp-1">{title}</h3>
//       <p className="text-xs md:text-base text-gray-500 mb-6 md:mb-10 leading-relaxed font-medium line-clamp-2">{desc}</p>
//       <button className={`w-full py-3 md:py-5 rounded-xl md:rounded-2xl font-black text-sm md:text-lg text-white transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 md:gap-3 ${color.replace('border-', 'bg-')}`}>
//         <ArrowRight className="w-5 h-5 md:w-6 md:h-6 rtl:rotate-180" />
//         {playText}
//       </button>
//     </div>
//   );
// };


import React from 'react';
import { Course, Product, Language } from '../../types';
import { User, Clock, Star, ArrowRight, ShoppingBag, BrainCircuit, Puzzle, Sparkles } from 'lucide-react';


export const KidCard: React.FC<{ course: Course; lang: Language; onClick: () => void }> = ({ course, lang, onClick }) => (
  <div 
    onClick={onClick}
    className="bg-white rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white hover:border-violet-100 transition-all cursor-pointer group hover:-translate-y-1"
  >
    <div className="relative h-48 md:h-56 overflow-hidden">
      <img src={course.thumbnail} alt={course.title[lang]} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute top-3 md:top-4 end-3 md:end-4 bg-white/90 backdrop-blur-sm text-violet-800 font-bold px-2.5 md:px-3 py-1 md:py-1.5 rounded-xl md:rounded-2xl text-[10px] md:text-xs flex items-center gap-1 shadow-sm">
        <Clock size={10} className="text-violet-500" />
        Age {course.ageGroup}
      </div>
    </div>
    <div className="p-5 md:p-7 text-start">
      <h3 className="text-xl md:text-2xl font-black text-gray-800 mb-2 md:mb-3 group-hover:text-violet-600 transition-colors line-clamp-1">{course.title[lang]}</h3>
      <p className="text-gray-500 text-xs md:text-sm line-clamp-2 mb-4 md:mb-6 leading-relaxed">{course.description[lang]}</p>
      <div className="flex items-center justify-between pt-3 md:pt-4 border-t border-gray-50">
        <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs md:text-sm truncate max-w-[70%]">
          <User className="w-3.5 h-3.5 md:w-4 md:h-4" />
          {course.instructor[lang]}
        </div>
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-violet-50 flex items-center justify-center text-violet-600 group-hover:bg-violet-600 group-hover:text-white transition-all rtl:rotate-180">
          <ArrowRight className="w-[18px] h-[18px] md:w-5 md:h-5" />
        </div>
      </div>
    </div>
  </div>
);


export const ProductCard: React.FC<{ product: Product; lang: Language; onClick: () => void; currencyText: string; buyText: string }> = ({ product, lang, onClick, currencyText, buyText }) => (
  <div 
    onClick={onClick}
    className="bg-white rounded-2xl md:rounded-[2rem] p-3 md:p-5 shadow-xl border-4 border-transparent hover:border-pink-100 transition-all flex flex-col items-center text-center cursor-pointer group h-full"
  >
    <div className="w-full aspect-square rounded-2xl md:rounded-3xl bg-pink-50 overflow-hidden mb-3 md:mb-5 relative shadow-inner">
      <img src={product.image} alt={product.name[lang]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
      {product.stock < 10 && (
        <div className="absolute top-2 md:top-3 start-2 md:start-3 bg-pink-500 text-white text-[8px] md:text-[10px] font-black px-2 py-0.5 md:px-2.5 md:py-1 rounded-full uppercase tracking-tighter shadow-md">
          Few Left!
        </div>
      )}
    </div>
    <h3 className="text-sm md:text-lg font-black text-gray-800 mb-1 group-hover:text-pink-600 transition-colors line-clamp-1">{product.name[lang]}</h3>
    <div className="flex items-center gap-1 mb-2 md:mb-3">
      <Star className="w-3 h-3 md:w-3.5 md:h-3.5 fill-amber-400 text-amber-400" />
      <span className="text-[10px] md:text-xs text-gray-400 font-black">{product.rating}</span>
    </div>
    <p className="text-[10px] md:text-xs text-gray-400 mb-4 md:mb-5 h-6 md:h-8 overflow-hidden line-clamp-2 leading-relaxed italic">{product.description[lang]}</p>
    <div className="mt-auto w-full flex flex-col xs:flex-row items-center justify-between bg-gray-50 p-2 md:p-3 rounded-xl md:rounded-2xl gap-2">
      <div className="text-amber-600 font-black text-sm md:text-lg">
        {product.price}<span className="text-[8px] md:text-[10px] ms-1 opacity-60 uppercase">{currencyText}</span>
      </div>
      <div className="flex items-center gap-1.5 md:gap-2 bg-pink-500 text-white text-[9px] md:text-[11px] font-black px-3 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl shadow-md group-hover:bg-pink-600 transition-all w-full xs:w-auto justify-center">
        <ShoppingBag className="w-3 h-3 md:w-3.5 md:h-3.5" />
        {buyText}
      </div>
    </div>
  </div>
);


export const GameCard: React.FC<{ title: string; desc: string; icon: 'quiz' | 'memory' | 'pattern'; color: string; onClick: () => void; playText: string }> = ({ title, desc, icon, color, onClick, playText }) => {
  const IconComponent = icon === 'quiz' ? BrainCircuit : icon === 'memory' ? Puzzle : Sparkles;
  
  // Map color prop to appropriate background/text themes dynamically if needed
  const themeColor = color.includes('violet') 
    ? 'text-violet-600 bg-violet-600 hover:bg-violet-700' 
    : color.includes('pink') 
    ? 'text-pink-600 bg-pink-600 hover:bg-pink-700' 
    : 'text-amber-600 bg-amber-600 hover:bg-amber-700';

  const iconColor = color.includes('violet') 
    ? 'text-violet-600' 
    : color.includes('pink') 
    ? 'text-pink-600' 
    : 'text-amber-600';

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-3xl md:rounded-[2.5rem] p-6 md:p-10 shadow-xl border border-gray-100 cursor-pointer hover:-translate-y-2 transition-all text-center flex flex-col items-center group hover:shadow-2xl"
    >
      <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl md:rounded-3xl flex items-center justify-center text-2xl md:text-4xl mb-6 md:mb-8 shadow-inner bg-gray-50 group-hover:scale-110 transition-transform">
        <IconComponent className={`w-10 h-10 md:w-12 md:h-12 ${iconColor}`} fill={icon === 'pattern' ? 'currentColor' : 'none'} />
      </div>
      <h3 className="text-2xl md:text-3xl font-black mb-2 md:mb-4 text-gray-800 line-clamp-1">{title}</h3>
      <p className="text-xs md:text-base text-gray-500 mb-6 md:mb-10 leading-relaxed font-medium line-clamp-2">{desc}</p>
      <button className={`w-full py-3 md:py-5 rounded-xl md:rounded-2xl font-black text-sm md:text-lg text-white transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 md:gap-3 ${themeColor}`}>
        <ArrowRight className="w-5 h-5 md:w-6 md:h-6 rtl:rotate-180" />
        {playText}
      </button>
    </div>
  );
};
