
import React from 'react';
import { Product, Language, Translations } from '../../types';
import { Button } from '../ui/Button';
import { ArrowLeft, Star, CheckCircle2, ShoppingBag, Lightbulb } from 'lucide-react';

interface ProductDetailsProps {
  product: Product;
  lang: Language;
  t: Translations;
  onBack: () => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ product, lang, t, onBack }) => {
  const isOutOfStock = product.stock === 0;

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col lg:flex-row gap-16 bg-white rounded-[4rem] p-10 lg:p-16 shadow-2xl border-4 border-pink-50 relative overflow-hidden">
        
        {/* Gallery Section */}
        <div className="lg:w-1/2">
          <button 
            onClick={onBack}
            className="mb-8 flex items-center gap-2 text-pink-500 font-black hover:-translate-x-1 rtl:hover:translate-x-1 transition-transform"
          >
            <ArrowLeft size={20} className="rtl:rotate-180" />
            {t.common.back}
          </button>
          <div className="aspect-square rounded-[3rem] bg-pink-50 overflow-hidden shadow-inner border-8 border-white group">
            <img 
              src={product.image} 
              alt={product.name[lang]} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
          </div>
          <div className="mt-8 grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-square rounded-[1.5rem] bg-pink-50 opacity-40 hover:opacity-100 cursor-pointer border-4 border-white hover:border-pink-300 transition-all overflow-hidden shadow-sm">
                <img src={product.image} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <div className="lg:w-1/2 flex flex-col pt-10 lg:pt-0 text-start">
          <div className="mb-4">
            <span className="bg-pink-100 text-pink-600 font-black px-5 py-2 rounded-full text-xs uppercase tracking-widest border border-pink-200">
              {product.category}
            </span>
          </div>
          
          <h1 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight tracking-tight">{product.name[lang]}</h1>
          
          <div className="flex flex-wrap items-center gap-8 mb-10">
            <div className="flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={24} 
                  className={i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'} 
                />
              ))}
              <span className="ml-3 font-black text-gray-400 text-lg">
                {product.rating} <span className="text-sm font-medium">({product.reviewsCount} {t.shop.reviews})</span>
              </span>
            </div>
            <div className={`text-sm font-black flex items-center gap-2 px-4 py-2 rounded-2xl ${isOutOfStock ? 'bg-pink-50 text-pink-500' : 'bg-emerald-50 text-emerald-600'}`}>
              <div className={`w-2.5 h-2.5 rounded-full ${isOutOfStock ? 'bg-pink-500' : 'bg-emerald-500 animate-pulse'}`} />
              {isOutOfStock ? t.shop.outOfStock : t.shop.inStock}
            </div>
          </div>

          <div className="text-gray-500 text-xl leading-relaxed mb-10 font-medium">
            {product.longDescription?.[lang] || product.description[lang]}
          </div>

          <div className="bg-gray-50 rounded-[2.5rem] p-8 mb-10 border border-gray-100">
            <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
              <CheckCircle2 className="text-emerald-500" />
              {t.shop.features}
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.features?.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-gray-600 font-bold">
                  <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center text-[10px]">
                    <CheckCircle2 size={14} strokeWidth={3} />
                  </div>
                  {feature[lang]}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto pt-10 border-t border-gray-100 flex items-center justify-between gap-8">
            <div className="text-4xl font-black text-amber-600 flex items-baseline gap-1">
              {product.price}
              <span className="text-lg font-black opacity-50 uppercase ps-1">{t.shop.currency}</span>
            </div>
            <Button 
              variant="pink" 
              size="lg" 
              className="flex-grow shadow-2xl shadow-pink-200 gap-3 py-5"
              disabled={isOutOfStock}
              onClick={() => alert(`${product.name[lang]} ${t.product_details.added}`)}
            >
              <ShoppingBag size={24} />
              {t.shop.buyNow}
            </Button>
          </div>
        </div>
      </div>

      {/* Fun Fact Section */}
      <div className="mt-16 bg-amber-50 rounded-[3rem] p-12 flex flex-col md:flex-row items-center gap-10 border-4 border-white shadow-xl relative overflow-hidden">
        <div className="absolute -top-10 -end-10 text-amber-100 rtl:scale-x-[-1]">
           <Lightbulb size={200} />
        </div>
        <div className="w-24 h-24 bg-amber-400 text-white flex items-center justify-center rounded-3xl shadow-2xl rotate-6 flex-shrink-0 relative z-10">
          <Lightbulb size={48} strokeWidth={3} />
        </div>
        <div className="relative z-10 text-start">
          <h4 className="text-2xl font-black text-amber-900 mb-4 uppercase tracking-wider">{t.product_details.secret}</h4>
          <p className="text-amber-800 text-xl font-medium leading-relaxed italic">
            {t.product_details.secretText}
          </p>
        </div>
      </div>
    </div>
  );
};
