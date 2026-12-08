
'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { Button } from '../../../../../components/ui/Button';
import { ArrowLeft, Save, Sparkles, ImagePlus } from 'lucide-react';
import { HistoricalFigure } from '../../../../../types';

import { useRouter, useSearchParams } from 'next/navigation';
import { historicalFigures } from '../../../../../data/figures';

export default function AddStarPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center font-bold text-gray-500">Loading Star Details...</div>}>
      <AddStarForm />
    </Suspense>
  );
}

function AddStarForm() {
  const router = useRouter();
  const searchParams = useSearchParams() || { get: () => null };
  const editId = searchParams.get('id');
  const initialData = historicalFigures.find(f => f.id === editId) || null;
  const [formData, setFormData] = useState({
    nameEn: '',
    nameAr: '',
    title: '',
    category: 'Prophet',
    birthDate: '',
    birthPlace: '',
    knownFor: '',
    summary: '',
    image: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        nameEn: initialData.name.en,
        nameAr: initialData.name.ar,
        title: initialData.titles.en,
        category: initialData.category,
        birthDate: initialData.birth.en,
        birthPlace: initialData.birthPlace.en,
        knownFor: initialData.knownFor.en,
        summary: initialData.summary.en,
        image: initialData.image
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => router.push('/admin/stars')} 
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors shadow-sm border border-gray-200"
          type="button"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-black text-gray-900">{initialData ? 'Edit Star' : 'Add New Star'}</h1>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Image Upload Area */}
          <div className="lg:col-span-1">
            <div className="aspect-[3/4] bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-300 hover:border-emerald-400 hover:bg-emerald-50 transition-all flex flex-col items-center justify-center cursor-pointer group relative overflow-hidden">
              {formData.image ? (
                <img src={formData.image} className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <>
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md mb-4 group-hover:scale-110 transition-transform">
                    <ImagePlus className="text-gray-400 group-hover:text-emerald-500" size={24} />
                  </div>
                  <p className="font-bold text-gray-400 group-hover:text-emerald-600">Upload Portrait</p>
                  <p className="text-xs text-gray-300 mt-2">Recommended: 800x1000px</p>
                </>
              )}
            </div>
          </div>

          {/* Form Fields */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputGroup label="Name (English)" name="nameEn" value={formData.nameEn} onChange={handleChange} placeholder="e.g., Prophet Yusuf (AS)" />
              <InputGroup label="Name (Arabic)" name="nameAr" value={formData.nameAr} onChange={handleChange} placeholder="مثال: النبي يوسف (ع)" dir="rtl" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputGroup label="Title (English)" name="title" value={formData.title} onChange={handleChange} placeholder="e.g., The Truthful" />
              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Category</label>
                <select name="category" value={formData.category} onChange={handleChange} className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-3 px-4 outline-none focus:border-emerald-400 focus:bg-white transition-all font-bold text-gray-700 h-[52px]">
                  <option>Prophet</option>
                  <option>Imam</option>
                  <option>Lady</option>
                  <option>Companion</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <InputGroup label="Birth Date" name="birthDate" value={formData.birthDate} onChange={handleChange} placeholder="e.g., 17th Rabi al-Awwal" />
               <InputGroup label="Birth Place" name="birthPlace" value={formData.birthPlace} onChange={handleChange} placeholder="e.g., Mecca" />
            </div>

            <InputGroup label="Known For" name="knownFor" value={formData.knownFor} onChange={handleChange} placeholder="e.g., Patience and beauty..." />

            <div className="space-y-2">
              <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Summary (English)</label>
              <textarea 
                name="summary"
                value={formData.summary}
                onChange={handleChange}
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-3 px-4 outline-none focus:border-emerald-400 focus:bg-white transition-all font-bold text-gray-700 min-h-[120px] resize-none"
                placeholder="Write a brief summary for the card..."
              />
            </div>

            <div className="pt-6 flex justify-end gap-4">
              <Button variant="outline" type="button" onClick={() => router.push('/admin/stars')}>Cancel</Button>
              <Button variant="primary" type="button" onClick={() => { alert('Saved!'); router.push('/admin/stars'); }} className="shadow-lg shadow-emerald-200">
                <Save size={18} />
                {initialData ? 'Update Star' : 'Save Star'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const InputGroup = ({ label, placeholder, dir = 'ltr', type = 'text', name, value, onChange }: any) => (
  <div className="space-y-2">
    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">{label}</label>
    <input 
      type={type}
      name={name}
      dir={dir}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-3 px-4 outline-none focus:border-emerald-400 focus:bg-white transition-all font-bold text-gray-700 placeholder:text-gray-300"
    />
  </div>
);
