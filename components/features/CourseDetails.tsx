
import React from 'react';
import { Course, Language, Translations } from '../../types';
import { Button } from '../ui/Button';

interface CourseDetailsProps {
  course: Course;
  lang: Language;
  t: Translations;
  onBack: () => void;
}

export const CourseDetails: React.FC<CourseDetailsProps> = ({ course, lang, t, onBack }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-violet-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="relative h-64 md:h-80">
        <img src={course.thumbnail} alt={course.title[lang]} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
          <div className="text-white">
            <span className="bg-amber-400 text-amber-900 font-bold px-4 py-1 rounded-full text-sm mb-4 inline-block">
              {t.course_details.age} {course.ageGroup}
            </span>
            <h1 className="text-4xl font-black mb-2">{course.title[lang]}</h1>
            <p className="text-white/80 font-medium">{t.course_details.with} {course.instructor[lang]}</p>
          </div>
        </div>
        <button 
          onClick={onBack}
          className="absolute top-6 left-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all"
        >
          ←
        </button>
      </div>

      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-violet-800 mb-4">{t.courses.about}</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              {course.longDescription?.[lang] || course.description[lang]}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-violet-800 mb-6">{t.courses.curriculum}</h2>
            <div className="space-y-4">
              {course.syllabus.map((lesson, idx) => (
                <div key={lesson.id} className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 hover:border-violet-200 transition-all group">
                  <div className="w-10 h-10 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-bold text-gray-800 group-hover:text-violet-600 transition-colors">
                      {lesson.title[lang]}
                    </h3>
                    <span className="text-sm text-gray-500">{lesson.duration}</span>
                  </div>
                  <div className="text-gray-300 group-hover:text-violet-300">▶</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div>
          <div className="sticky top-8 space-y-6">
            <div className="bg-violet-50 rounded-3xl p-6 border border-violet-100">
              <h3 className="text-lg font-bold text-violet-800 mb-4 text-center">{t.course_details.ready}</h3>
              <Button variant="primary" className="w-full mb-3 shadow-lg shadow-emerald-200">
                {t.courses.enroll}
              </Button>
              <p className="text-xs text-center text-violet-400">{t.course_details.join}</p>
            </div>
            
            <div className="bg-amber-50 rounded-3xl p-6 border border-amber-100">
              <h4 className="font-bold text-amber-800 mb-2">{t.course_details.didYouKnow}</h4>
              <p className="text-sm text-amber-700 leading-relaxed italic">
                {t.course_details.didYouKnowText}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
