
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Edit, Trash2, Search, Clock, Users } from 'lucide-react';
import { Button } from '../../../../components/ui/Button';
import { courses } from '../../../../data/courses';

export default function CoursesPage() {
  const router = useRouter();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Manage Courses</h1>
          <p className="text-gray-500">Curriculum, lessons, and assignments.</p>
        </div>
        <Button variant="primary" onClick={() => router.push('/admin/courses/add')} className="shadow-lg shadow-emerald-200">
          <Plus size={20} />
          Add Course
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-[2rem] p-6 shadow-xl border border-gray-100 flex flex-col group hover:border-emerald-200 transition-all">
            <div className="flex items-start justify-between mb-6">
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gray-100">
                  <img src={course.thumbnail} alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-black text-lg text-gray-900 mb-1">{course.title.en}</h3>
                  <div className="flex items-center gap-2 text-xs text-gray-500 font-bold">
                    <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-lg">Age {course.ageGroup}</span>
                    <span>• {course.syllabus.length} Lessons</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                 <button 
                   onClick={() => router.push(`/admin/courses/add?id=${course.id}`)}
                   className="p-2 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                 >
                    <Edit size={18} />
                 </button>
                 <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all">
                    <Trash2 size={18} />
                 </button>
              </div>
            </div>
            
            <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between text-sm text-gray-500 font-medium">
               <div className="flex items-center gap-2">
                 <Users size={16} className="text-gray-400" />
                 <span>204 Students</span>
               </div>
               <div className="flex items-center gap-2">
                 <Clock size={16} className="text-gray-400" />
                 <span>Active</span>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
