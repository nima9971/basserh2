
'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Edit, Trash2, BookOpen } from 'lucide-react';
import { Button } from '../../../../components/ui/Button';
import { stories } from '../../../../data/stories';

export default function StoriesPage() {
  const router = useRouter();

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Manage Stories</h1>
          <p className="text-gray-500">Tales from the Library.</p>
        </div>
        <Button variant="secondary" onClick={() => router.push('/admin/stories/add')} className="shadow-lg shadow-violet-200">
          <Plus size={20} />
          Add Story
        </Button>
      </div>

      <div className="space-y-4">
        {stories.map((story) => (
          <div key={story.id} className="flex flex-col md:flex-row items-center gap-6 bg-white rounded-[2rem] p-4 pr-8 shadow-md border border-gray-100 hover:shadow-xl transition-all">
            <div className="w-full md:w-32 h-32 rounded-2xl overflow-hidden flex-shrink-0">
              <img src={story.image} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-black text-gray-800 mb-2">{story.title.en}</h3>
              <p className="text-gray-500 text-sm line-clamp-2">{story.preview.en}</p>
              <div className="flex items-center justify-center md:justify-start gap-2 mt-3 text-xs font-bold text-violet-500">
                <BookOpen size={14} />
                by {story.author.en}
              </div>
            </div>
            <div className="flex gap-3">
               <button 
                 onClick={() => router.push(`/admin/stories/add?id=${story.id}`)}
                 className="p-3 bg-gray-50 rounded-xl text-gray-500 hover:bg-violet-100 hover:text-violet-600 transition-colors"
               >
                  <Edit size={20} />
               </button>
               <button className="p-3 bg-gray-50 rounded-xl text-gray-500 hover:bg-red-100 hover:text-red-600 transition-colors">
                  <Trash2 size={20} />
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
