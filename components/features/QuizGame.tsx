
import React, { useState } from 'react';
import { QuizQuestion, Language, Translations } from '../../types';
import { getQuizzesByTopicLevelAndPerson, quizPersons, QuizPerson } from '../../data/quizzes';
import { Button } from '../ui/Button';
import { Book, Sparkles, ArrowLeft, Trophy, Users, Heart, GraduationCap } from 'lucide-react';
import { Zaki, Ameena } from '../ui/Characters';

interface QuizGameProps {
  lang: Language;
  t: Translations;
  onClose: () => void;
}

type QuizState = 'selection' | 'person_selection' | 'level' | 'playing' | 'result';

export const QuizGame: React.FC<QuizGameProps> = ({ lang, t, onClose }) => {
  const [gameState, setGameState] = useState<QuizState>('selection');
  const [selectedTopic, setSelectedTopic] = useState<'Quran' | 'Prophets' | null>(null);
  const [selectedPersonId, setSelectedPersonId] = useState<string | undefined>(undefined);
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3 | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [activeQuizzes, setActiveQuizzes] = useState<QuizQuestion[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const startLevel = (level: 1 | 2 | 3) => {
    if (!selectedTopic) return;
    const questions = getQuizzesByTopicLevelAndPerson(selectedTopic, level, selectedPersonId);
    
    if (questions.length === 0) {
      alert("This journey is still being prepared by the angels! Try another Star.");
      return;
    }

    setActiveQuizzes(questions);
    setSelectedLevel(level);
    setCurrentIdx(0);
    setScore(0);
    setGameState('playing');
  };

  const handleAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(idx);
    const correct = idx === activeQuizzes[currentIdx].correctAnswerIndex;
    setIsCorrect(correct);
    if (correct) setScore(score + 10);

    setTimeout(() => {
      if (currentIdx < activeQuizzes.length - 1) {
        setCurrentIdx(currentIdx + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
      } else {
        setGameState('result');
      }
    }, 1500);
  };

  const reset = () => {
    setGameState('selection');
    setSelectedTopic(null);
    setSelectedPersonId(undefined);
    setSelectedLevel(null);
    setScore(0);
  };

  if (gameState === 'selection') {
    return (
      <div className="max-w-4xl mx-auto animate-in fade-in zoom-in duration-500 relative">
        <div className="absolute -top-10 start-0 hidden md:block">
          <Zaki className="w-24 h-24" action="peeking" />
        </div>
        <h2 className="text-4xl font-black text-gray-900 mb-12 text-center">{t.games.selectTopic}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <TopicCard 
            title={t.games.quranTopic}
            icon={<Book size={60} />}
            color="bg-emerald-500"
            onClick={() => { setSelectedTopic('Quran'); setGameState('level'); }}
          />
          <TopicCard 
            title={t.games.prophetsTopic}
            icon={<Users size={60} />}
            color="bg-violet-500"
            onClick={() => { setSelectedTopic('Prophets'); setGameState('person_selection'); }}
          />
        </div>
        <div className="mt-12 text-center">
          <Button variant="outline" onClick={onClose}>{t.common.back}</Button>
        </div>
      </div>
    );
  }

  if (gameState === 'person_selection') {
    return (
      <div className="max-w-6xl mx-auto animate-in slide-in-from-bottom-8 duration-700 relative">
        <div className="absolute top-0 end-0 hidden lg:block">
          <Ameena className="w-20 h-20" action="waving" />
        </div>
        <button onClick={() => setGameState('selection')} className="flex items-center gap-2 text-gray-400 font-bold mb-8 hover:text-gray-600 transition-colors">
          <ArrowLeft size={20} />
          {t.common.back}
        </button>
        <h2 className="text-5xl font-black text-gray-900 mb-12 text-center tracking-tight">{t.games.selectCharacter}</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {quizPersons.map((person) => (
            <div 
              key={person.id}
              onClick={() => { setSelectedPersonId(person.id); setGameState('level'); }}
              className="relative group cursor-pointer overflow-hidden rounded-[2.5rem] aspect-[3/4] shadow-2xl transition-all hover:-translate-y-3 hover:shadow-emerald-200/50"
            >
              <img src={person.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-1 opacity-70">
                  {person.category}
                </span>
                <h3 className="text-xl md:text-2xl font-black text-white leading-tight mb-2">
                  {person.name[lang]}
                </h3>
                <div className="h-1 w-0 group-hover:w-full bg-emerald-500 transition-all duration-500 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (gameState === 'level') {
    const person = quizPersons.find(p => p.id === selectedPersonId);
    return (
      <div className="max-w-2xl mx-auto text-center animate-in slide-in-from-bottom-4 duration-500 relative">
        <div className="absolute top-0 start-0 hidden md:block">
          <Zaki className="w-16 h-16" action="peeking" />
        </div>
        <button onClick={() => setGameState(selectedTopic === 'Quran' ? 'selection' : 'person_selection')} className="flex items-center gap-2 text-gray-400 font-bold mb-8 hover:text-gray-600 transition-colors mx-auto">
          <ArrowLeft size={20} />
          {t.common.back}
        </button>
        
        {person && (
          <div className="mb-10 flex flex-col items-center">
             <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl mb-4">
               <img src={person.image} className="w-full h-full object-cover" />
             </div>
             <h3 className="text-2xl font-black text-emerald-700">{person.name[lang]}</h3>
          </div>
        )}

        <h2 className="text-4xl font-black text-gray-900 mb-12">{t.games.selectLevel}</h2>
        <div className="flex flex-col gap-6">
          {[1, 2, 3].map((lvl) => (
            <button
              key={lvl}
              onClick={() => startLevel(lvl as 1 | 2 | 3)}
              className="bg-white p-8 rounded-[2rem] shadow-xl hover:shadow-2xl transition-all border-4 border-transparent hover:border-amber-400 group flex items-center justify-between"
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center font-black text-2xl group-hover:scale-110 transition-transform">
                  {lvl}
                </div>
                <div className="text-start">
                  <h3 className="text-2xl font-black text-gray-800">{t.games.level} {lvl}</h3>
                  <div className="flex gap-1">
                    {[...Array(lvl)].map((_, i) => <Sparkles key={i} size={16} fill="#fbbf24" className="text-amber-400" />)}
                  </div>
                </div>
              </div>
              <ArrowLeft className="text-amber-200 group-hover:text-amber-400 transition-colors rtl:rotate-180" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (gameState === 'result') {
    return (
      <div className="max-w-md mx-auto bg-white rounded-[3rem] p-12 shadow-2xl text-center border-b-[12px] border-emerald-500 animate-in fade-in zoom-in duration-300 relative">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2">
          <Ameena className="w-24 h-24" action="waving" />
        </div>
        <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-8">
          <Trophy size={60} className="text-amber-500" />
        </div>
        <h2 className="text-4xl font-black text-violet-800 mb-4">{t.games.wellDone}</h2>
        <p className="text-gray-500 text-xl mb-10">{t.games.score}: <span className="text-4xl font-black text-emerald-500">{score}</span></p>
        <div className="flex flex-col gap-4">
          <Button variant="primary" size="lg" onClick={reset}>
            {t.games.tryAgain}
          </Button>
          <Button variant="outline" size="lg" onClick={onClose}>
            {t.common.back}
          </Button>
        </div>
      </div>
    );
  }

  const currentQuestion = activeQuizzes[currentIdx];
  if (!currentQuestion) return null;

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-[3rem] p-10 shadow-2xl border-b-[12px] border-violet-500 animate-in fade-in duration-500 relative">
      <div className="flex justify-between items-center mb-10">
        <div className="flex items-center gap-3">
          <div className="bg-violet-100 text-violet-600 font-black px-5 py-2 rounded-full text-sm uppercase tracking-widest">
            {selectedTopic === 'Quran' ? t.games.quranTopic : (quizPersons.find(p => p.id === selectedPersonId)?.name[lang] || t.games.prophetsTopic)}
          </div>
          <div className="bg-amber-100 text-amber-700 font-black px-4 py-2 rounded-full text-xs">
            {t.games_ui.level} {selectedLevel}
          </div>
        </div>
        <span className="font-black text-gray-300 text-xl italic">
          {currentIdx + 1} / {activeQuizzes.length}
        </span>
      </div>

      <h2 className="text-3xl font-black text-gray-800 mb-12 text-center leading-relaxed">
        {currentQuestion.question[lang]}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {currentQuestion.options.map((option, idx) => {
          let bgColor = "bg-gray-50 hover:bg-violet-50 border-gray-100 hover:border-violet-200";
          if (selectedAnswer === idx) {
            bgColor = isCorrect ? "bg-emerald-500 text-white border-emerald-600" : "bg-pink-500 text-white border-pink-600";
          } else if (selectedAnswer !== null && idx === currentQuestion.correctAnswerIndex) {
            bgColor = "bg-emerald-500 text-white border-emerald-600 animate-pulse";
          }

          return (
            <button
              key={idx}
              onClick={() => handleAnswer(idx)}
              disabled={selectedAnswer !== null}
              className={`p-6 rounded-[1.5rem] border-b-8 font-black transition-all text-xl shadow-sm hover:shadow-md ${bgColor} transform active:scale-95`}
            >
              {option[lang]}
            </button>
          );
        })}
      </div>

      <div className="mt-12 h-4 bg-gray-100 rounded-full overflow-hidden shadow-inner">
        <div 
          className="h-full bg-gradient-to-r from-violet-400 to-violet-600 transition-all duration-1000 ease-out" 
          style={{ width: `${((currentIdx + 1) / activeQuizzes.length) * 100}%` }}
        />
      </div>
    </div>
  );
};

const TopicCard: React.FC<{ title: string; icon: React.ReactNode; color: string; onClick: () => void }> = ({ title, icon, color, onClick }) => (
  <div 
    onClick={onClick}
    className={`p-10 rounded-[3rem] text-white cursor-pointer hover:-translate-y-4 transition-all shadow-2xl flex flex-col items-center gap-8 group ${color}`}
  >
    <div className="w-28 h-28 bg-white/20 rounded-[2rem] flex items-center justify-center backdrop-blur-md group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-3xl font-black tracking-tight">{title}</h3>
    <div className="bg-white/20 px-6 py-2 rounded-full font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
      Start Adventure
    </div>
  </div>
);
