
'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '../../../../../components/ui/Button';
import { ArrowLeft, Save, GraduationCap, Plus } from 'lucide-react';
import { Course } from '../../../../../types';
import { courses } from '../../../../../data/courses';

export default function AddCoursePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center font-bold text-gray-500">Loading Course Details...</div>}>
      <AddCourseForm />
    </Suspense>
  );
}

function AddCourseForm() {
  const router = useRouter();
  const searchParams = useSearchParams() || { get: () => null };
  const editId = searchParams.get('id');
  const initialData = courses.find(c => c.id === editId) || null;

  const [title, setTitle] = useState('');
  const [instructor, setInstructor] = useState('');
  const [ageGroup, setAgeGroup] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title.en);
      setInstructor(initialData.instructor.en);
      setAgeGroup(initialData.ageGroup);
      setDescription(initialData.description.en);
    }
  }, [initialData]);

  const handleSave = () => {
    // Save logic here
    alert(initialData ? 'Course updated!' : 'Course created!');
    router.push('/admin/courses');
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => router.push('/admin/courses')} 
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 transition-colors shadow-sm border border-gray-200"
          type="button"
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-3xl font-black text-gray-900">{initialData ? 'Edit Course' : 'Add New Course'}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* General Info */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100">
            <h2 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-2">
              <GraduationCap className="text-violet-500" />
              General Information
            </h2>
            <div className="space-y-6">
              <InputGroup label="Course Title (English)" placeholder="e.g., Advanced Tajweed" value={title} onChange={(e: any) => setTitle(e.target.value)} />
              <div className="grid grid-cols-2 gap-6">
                 <InputGroup label="Instructor" placeholder="e.g., Sheikh Ali" value={instructor} onChange={(e: any) => setInstructor(e.target.value)} />
                 <InputGroup label="Age Group" placeholder="e.g., 10-15" value={ageGroup} onChange={(e: any) => setAgeGroup(e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">Description</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-3 px-4 outline-none focus:border-violet-400 focus:bg-white transition-all font-bold text-gray-700 min-h-[100px] resize-none"
                  placeholder="Course overview..."
                />
              </div>
            </div>
          </div>

          {/* Syllabus */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100">
             <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-black text-gray-800">Syllabus</h2>
                <button className="text-sm font-bold text-violet-600 hover:bg-violet-50 px-3 py-1 rounded-lg transition-colors flex items-center gap-1">
                  <Plus size={16} /> Add Lesson
                </button>
             </div>
             <div className="space-y-4">
               {(initialData?.syllabus || [1, 2, 3]).map((lesson, i) => (
                 <div key={typeof lesson === 'number' ? lesson : lesson.id} className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                   <div className="w-8 h-8 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center font-bold text-sm">
                     {i + 1}
                   </div>
                   <input 
                     defaultValue={typeof lesson === 'object' ? lesson.title.en : ''}
                     placeholder={`Lesson ${i + 1} Title`}
                     className="flex-1 bg-transparent border-none outline-none font-bold text-gray-700 placeholder:text-gray-400"
                   />
                   <input 
                     defaultValue={typeof lesson === 'object' ? lesson.duration : ''}
                     placeholder="Duration"
                     className="w-24 bg-white border border-gray-200 rounded-lg px-2 py-1 text-xs font-bold text-gray-600 text-center"
                   />
                 </div>
               ))}
             </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
           {/* Publish Card */}
           <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-gray-100">
             <div className="w-full aspect-video bg-gray-100 rounded-2xl mb-6 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 font-bold cursor-pointer hover:bg-gray-50 hover:text-gray-500 hover:border-gray-400 transition-all relative overflow-hidden">
               {initialData?.thumbnail ? (
                 <img src={initialData.thumbnail} className="absolute inset-0 w-full h-full object-cover" />
               ) : "Upload Thumbnail"}
             </div>
             <Button variant="primary" onClick={handleSave} className="w-full shadow-lg shadow-emerald-200 mb-3">
               <Save size={18} />
               {initialData ? 'Update Course' : 'Publish Course'}
             </Button>
             <Button variant="outline" className="w-full">
               Save Draft
             </Button>
           </div>
        </div>
      </div>
    </div>
  );
}

const InputGroup = ({ label, placeholder, dir = 'ltr', type = 'text', value, onChange }: any) => (
  <div className="space-y-2">
    <label className="block text-xs font-black uppercase tracking-widest text-gray-400 ml-1">{label}</label>
    <input 
      type={type}
      dir={dir}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl py-3 px-4 outline-none focus:border-violet-400 focus:bg-white transition-all font-bold text-gray-700 placeholder:text-gray-300"
    />
  </div>
);
