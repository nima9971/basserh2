
import React, { useState, useEffect, useCallback } from 'react';
import { Language, Translations } from '../../types';
import { Button } from '../ui/Button';
import { Star, ArrowLeft, RotateCcw, Play, Sparkles, Heart } from 'lucide-react';

interface PatternGameProps {
  lang: Language;
  t: Translations;
  onClose: () => void;
}

const COLORS = [
  { id: 1, bg: 'bg-emerald-400', active: 'bg-emerald-200', border: 'border-emerald-600', shadow: 'shadow-emerald-200' },
  { id: 2, bg: 'bg-amber-400', active: 'bg-amber-200', border: 'border-amber-600', shadow: 'shadow-amber-200' },
  { id: 3, bg: 'bg-pink-400', active: 'bg-pink-200', border: 'border-pink-600', shadow: 'shadow-pink-200' },
  { id: 4, bg: 'bg-violet-400', active: 'bg-violet-200', border: 'border-violet-600', shadow: 'shadow-violet-200' },
];

export const PatternGame: React.FC<PatternGameProps> = ({ t, onClose }) => {
  const [sequence, setSequence] = useState<number[]>([]);
  const [userSequence, setUserSequence] = useState<number[]>([]);
  const [activeColor, setActiveColor] = useState<number | null>(null);
  const [isShowingSequence, setIsShowingSequence] = useState(false);
  const [gameState, setGameState] = useState<'start' | 'playing' | 'gameover' | 'nextlevel'>('start');
  const [score, setScore] = useState(0);

  const playSequence = useCallback(async (seq: number[]) => {
    setIsShowingSequence(true);
    for (const colorId of seq) {
      await new Promise(resolve => setTimeout(resolve, 400));
      setActiveColor(colorId);
      await new Promise(resolve => setTimeout(resolve, 600));
      setActiveColor(null);
    }
    setIsShowingSequence(false);
    setGameState('playing');
  }, []);

  const nextLevel = () => {
    const nextSeq = [...sequence, Math.floor(Math.random() * 4) + 1];
    setSequence(nextSeq);
    setUserSequence([]);
    setGameState('nextlevel');
    setTimeout(() => playSequence(nextSeq), 1000);
  };

  const startGame = () => {
    const startSeq = [Math.floor(Math.random() * 4) + 1];
    setSequence(startSeq);
    setUserSequence([]);
    setScore(0);
    setGameState('nextlevel');
    setTimeout(() => playSequence(startSeq), 500);
  };

  const handleColorClick = (id: number) => {
    if (isShowingSequence || gameState !== 'playing') return;

    setActiveColor(id);
    setTimeout(() => setActiveColor(null), 200);

    const newUserSeq = [...userSequence, id];
    setUserSequence(newUserSeq);

    // Check if the click matches the sequence
    const currentStep = newUserSeq.length - 1;
    if (id !== sequence[currentStep]) {
      setGameState('gameover');
      return;
    }

    // Check if level completed
    if (newUserSeq.length === sequence.length) {
      setScore(score + 10 * sequence.length);
      setTimeout(nextLevel, 800);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 animate-in fade-in zoom-in duration-500">
      <div className="bg-white/60 backdrop-blur-md rounded-[2.5rem] p-6 mb-10 border-b-4 border-amber-100 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
            <Sparkles size={28} fill="currentColor" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-gray-800 tracking-tight">{t.games_ui.nourTitle}</h2>
            <p className="text-amber-600 font-bold text-sm">{t.games_ui.score}: {score}</p>
          </div>
        </div>
        <Button variant="secondary" size="sm" onClick={onClose}>
          <ArrowLeft size={18} />
          {t.common.back}
        </Button>
      </div>

      <div className="relative aspect-square max-w-md mx-auto bg-white/40 backdrop-blur-sm rounded-[3rem] p-8 border-4 border-white shadow-2xl flex items-center justify-center">
        
        {/* Game State Overlays */}
        {gameState === 'start' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-8 bg-white/80 backdrop-blur-md rounded-[2.8rem] text-center">
            <Heart size={64} className="text-pink-500 mb-6 animate-bounce" fill="currentColor" />
            <h3 className="text-3xl font-black text-gray-800 mb-4 tracking-tighter">{t.games_ui.nourIntro}</h3>
            <p className="text-gray-500 font-medium mb-10 leading-relaxed">{t.games_ui.nourIntroDesc}</p>
            <Button variant="primary" size="lg" onClick={startGame} className="min-w-[200px] shadow-xl shadow-emerald-200">
              <Play size={24} />
              {t.games.playNow}
            </Button>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-8 bg-white/90 backdrop-blur-md rounded-[2.8rem] text-center">
            <div className="text-6xl mb-6">💫</div>
            <h3 className="text-3xl font-black text-pink-600 mb-2">{t.games_ui.oops}</h3>
            <p className="text-gray-500 font-medium mb-10">{t.games_ui.gameOver} <span className="text-amber-500 font-black">{score}</span></p>
            <div className="flex flex-col gap-3 w-full max-w-[250px]">
               <Button variant="amber" size="lg" onClick={startGame}>
                 <RotateCcw size={20} />
                 {t.games_ui.tryAgain}
               </Button>
               <Button variant="outline" size="lg" onClick={onClose}>
                 {t.common.back}
               </Button>
            </div>
          </div>
        )}

        {/* The Game Board */}
        <div className="grid grid-cols-2 gap-6 w-full h-full relative">
          {COLORS.map((c) => (
            <button
              key={c.id}
              onClick={() => handleColorClick(c.id)}
              disabled={isShowingSequence || gameState !== 'playing'}
              className={`
                relative rounded-[2rem] border-b-8 transition-all duration-200 transform
                ${c.bg} ${c.border} ${c.shadow}
                ${activeColor === c.id ? `${c.active} scale-105 shadow-2xl brightness-125` : 'hover:scale-[1.02]'}
                ${isShowingSequence ? 'cursor-default' : 'active:scale-95'}
              `}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                 <Star size={64} fill="currentColor" className="text-white" />
              </div>
            </button>
          ))}
          
          {/* Central Nour Indicator */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full shadow-2xl border-8 border-amber-50 flex items-center justify-center z-10">
             <div className={`transition-all duration-300 ${isShowingSequence ? 'animate-pulse scale-110 text-amber-500' : 'text-gray-200'}`}>
                <Sparkles size={40} fill="currentColor" />
             </div>
          </div>
        </div>
      </div>
      
      <div className="mt-12 text-center text-gray-500 font-bold italic">
         {isShowingSequence ? t.games_ui.watch : gameState === 'playing' ? t.games_ui.yourTurn : ""}
      </div>
    </div>
  );
};
