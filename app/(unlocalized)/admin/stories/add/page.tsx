
'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { Button } from '../../../../../components/ui/Button';
import { ArrowLeft, Save, BookOpen } from 'lucide-react';
import { Story } from '../../../../../types';

import { useRouter, useSearchParams } from 'next/navigation';
import { stories } from '../../../../../data/stories';

export default function AddStoryPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center font-bold text-gray-500">Loading Story Details...</div>}>
      <AddStoryForm />
    </Suspense>
  );
}

function AddStoryForm() {
  const router = useRouter();
  const searchParams = useSearchParams() || { get: () => null };
  const editId = searchParams.get('id');
  const initialData = stories.find(s => s.id === editId) || null;
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    preview: '',
    content: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title.en,
        author: initialData.author.en,
        preview: initialData.preview.en,
        content: initialData.content.en
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => router.push('/admin/stories')} 
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors shadow-sm border border-gray-200"
          type="button"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-black text-gray-900">{initialData ? 'Edit Story' : 'Add New Story'}</h1>
      </div>

      <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-gray-100">
         <div className="flex items-center gap-2 text-violet-500 font-black text-lg mb-6">
            <BookOpen />
            Story Details
         </div>

         <div className="space-y-6 max-w-3xl">
            <InputGroup label="Title (English)" name="title" value={formData.title} onChange={handleChange} placeholder="The Tale of..." focusColor="focus:border-violet-400" />
            <InputGroup label="Author Name" name="author" value={formData.author} onChange={handleChange} placeholder="e.g., Auntie Fatima" focusColor="focus:border-violet-400" />
            
            <div className="space-y-2">
              <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Short Preview</label>
              <input 
                name="preview"
                value={formData.preview}
                onChange={handleChange}
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-3 px-4 outline-none focus:border-violet-400 focus:bg-white transition-all font-bold text-gray-700"
                placeholder="One sentence teaser..."
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Full Content</label>
              <textarea 
                name="content"
                value={formData.content}
                onChange={handleChange}
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-4 px-6 outline-none focus:border-violet-400 focus:bg-white transition-all font-medium text-gray-700 min-h-[300px] resize-none text-lg leading-relaxed"
                placeholder="Once upon a time..."
              />
            </div>

            <div className="pt-4">
              <div className="w-full h-32 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 font-bold hover:bg-violet-50 hover:border-violet-300 hover:text-violet-500 transition-all cursor-pointer overflow-hidden relative">
                 {initialData?.image ? (
                   <img src={initialData.image} className="w-full h-full object-cover" />
                 ) : "Upload Cover Illustration"}
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button variant="outline" type="button" onClick={() => router.push('/admin/stories')}>Cancel</Button>
              <Button variant="secondary" type="button" onClick={() => { alert('Saved!'); router.push('/admin/stories'); }} className="shadow-lg shadow-violet-200">
                <Save size={18} />
                {initialData ? 'Update Story' : 'Publish Story'}
              </Button>
            </div>
         </div>
      </div>
    </div>
  );
}

const InputGroup = ({ label, placeholder, type = 'text', focusColor = 'focus:border-emerald-400', name, value, onChange }: any) => (
  <div className="space-y-2">
    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">{label}</label>
    <input 
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-3 px-4 outline-none ${focusColor} focus:bg-white transition-all font-bold text-gray-700 placeholder:text-gray-300`}
    />
  </div>
);
