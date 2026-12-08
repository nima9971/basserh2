
import React, { useState } from 'react';
import { Story, Language, Translations } from '../../types';
import { stories } from '../../data/stories';
import { Button } from '../ui/Button';
import { Ameena } from '../ui/Characters';

interface StoriesListProps {
  lang: Language;
  t: Translations;
}

export const StoriesList: React.FC<StoriesListProps> = ({ lang, t }) => {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  if (selectedStory) {
    return (
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-emerald-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="h-64 md:h-96 relative">
          <img src={selectedStory.image} alt={selectedStory.title[lang]} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
          <button 
            onClick={() => setSelectedStory(null)}
            className="absolute top-6 left-6 w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/40 transition-all"
          >
            ←
          </button>
        </div>
        <div className="p-10 -mt-20 relative z-10">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-black text-emerald-800 mb-4">{selectedStory.title[lang]}</h1>
            <div className="flex items-center justify-center gap-2 text-emerald-600 font-medium italic">
              <span>{t.stories_ui.by} {selectedStory.author[lang]}</span>
            </div>
          </div>
          <div className="prose prose-lg max-w-none text-gray-700 leading-loose text-xl text-center font-medium">
            {selectedStory.content[lang]}
          </div>
          <div className="mt-12 flex justify-center">
            <Button variant="outline" onClick={() => setSelectedStory(null)}>
              {t.common.back}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto relative">
      <div className="absolute top-0 end-0 hidden lg:block -translate-y-10 animate-float">
        <Ameena className="w-24 h-24" action="waving" />
      </div>
      <div className="text-center mb-16 relative z-10">
        <h2 className="text-5xl font-black text-emerald-700 mb-4">{t.stories.title}</h2>
        <p className="text-xl text-emerald-600/70 max-w-2xl mx-auto">{t.stories.subtitle}</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
        {stories.map(story => (
          <div 
            key={story.id} 
            onClick={() => setSelectedStory(story)}
            className="bg-white rounded-3xl overflow-hidden shadow-xl border-2 border-emerald-50 hover:border-emerald-200 transition-all group flex flex-col sm:flex-row cursor-pointer hover:-translate-y-1"
          >
            <div className="sm:w-1/3 h-48 sm:h-auto overflow-hidden">
              <img src={story.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className="sm:w-2/3 p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-emerald-800 mb-3">{story.title[lang]}</h3>
                <p className="text-gray-500 line-clamp-3">{story.preview[lang]}</p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-emerald-500 text-sm font-bold italic">{story.author[lang]}</span>
                <Button variant="glass" size="sm" className="pointer-events-none">
                  {t.stories.readNow}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
