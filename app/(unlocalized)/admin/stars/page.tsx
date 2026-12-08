
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Edit, Trash2, Sparkles } from 'lucide-react';
import { Button } from '../../../../components/ui/Button';
import { historicalFigures } from '../../../../data/figures';

export default function StarsPage() {
  const router = useRouter();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Manage Stars</h1>
          <p className="text-gray-500">Prophets, Imams, and Great Personalities.</p>
        </div>
        <Button variant="pink" onClick={() => router.push('/admin/stars/add')} className="shadow-lg shadow-pink-200">
          <Plus size={20} />
          Add Star
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {historicalFigures.map((figure) => (
          <div key={figure.id} className="bg-white rounded-[2rem] overflow-hidden shadow-lg border border-gray-100 group cursor-pointer hover:-translate-y-2 transition-all">
            <div className="aspect-[4/5] relative">
              <img src={figure.image} className="w-full h-full object-cover" />
              <div className="absolute top-3 left-3">
                <span className={`
                  px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-white shadow-md
                  ${figure.category === 'Prophet' ? 'bg-emerald-500' : figure.category === 'Imam' ? 'bg-violet-500' : 'bg-pink-500'}
                `}>
                  {figure.category}
                </span>
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-sm">
                 <button 
                   onClick={() => router.push(`/admin/stars/add?id=${figure.id}`)}
                   className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-800 hover:text-emerald-600 transition-colors shadow-xl"
                 >
                    <Edit size={18} />
                 </button>
                 <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-800 hover:text-red-600 transition-colors shadow-xl">
                    <Trash2 size={18} />
                 </button>
              </div>
            </div>
            <div className="p-5 text-center">
              <h3 className="font-black text-gray-800 truncate">{figure.name.en}</h3>
              <p className="text-xs text-gray-400 mt-1 truncate">{figure.titles.en}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
