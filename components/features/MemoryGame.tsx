
import React, { useState, useEffect } from 'react';
import { Language, Translations } from '../../types';
import { Button } from '../ui/Button';
import { 
  Moon, Star, Cloud, Heart, Flower2, Sun, Leaf, Sparkles, 
  ArrowLeft, RotateCcw, Trophy, Brain 
} from 'lucide-react';

interface MemoryGameProps {
  lang: Language;
  t: Translations;
  onClose: () => void;
}

const CARD_ICONS = [
  { id: 1, Icon: Moon, color: 'text-violet-500' },
  { id: 2, Icon: Star, color: 'text-amber-500' },
  { id: 3, Icon: Cloud, color: 'text-sky-400' },
  { id: 4, Icon: Heart, color: 'text-pink-500' },
  { id: 5, Icon: Flower2, color: 'text-emerald-500' },
  { id: 6, Icon: Sun, color: 'text-orange-500' },
  { id: 7, Icon: Leaf, color: 'text-green-500' },
  { id: 8, Icon: Sparkles, color: 'text-yellow-400' },
];

export const MemoryGame: React.FC<MemoryGameProps> = ({ t, onClose }) => {
  const [cards, setCards] = useState<number[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [solved, setSolved] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    setIsInitializing(true);
    const shuffled = [...CARD_ICONS, ...CARD_ICONS]
      .map((item, index) => ({ ...item, tempId: index }))
      .sort(() => Math.random() - 0.5)
      .map(item => item.id);
    
    setCards(shuffled);
    setFlipped([]);
    setSolved([]);
    setMoves(0);
    setTimeout(() => setIsInitializing(false), 500);
  };

  const handleCardClick = (idx: number) => {
    if (flipped.length === 2 || flipped.includes(idx) || solved.includes(idx) || isInitializing) return;

    const newFlipped = [...flipped, idx];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        setSolved(prev => [...prev, ...newFlipped]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  const isFinished = solved.length === cards.length && cards.length > 0;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-in fade-in zoom-in duration-500">
      {/* Game Header */}
      <div className="bg-white/60 backdrop-blur-md rounded-[2.5rem] p-6 mb-10 border-b-4 border-pink-100 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-pink-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
            <Brain size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-black text-gray-800 tracking-tight">{t.games.memory}</h2>
            <p className="text-pink-600 font-bold text-sm">{t.games_ui.moves}: {moves}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={initializeGame} className="border-pink-200 text-pink-600">
            <RotateCcw size={18} />
            {t.games.tryAgain}
          </Button>
          <Button variant="secondary" size="sm" onClick={onClose}>
            <ArrowLeft size={18} />
            {t.common.back}
          </Button>
        </div>
      </div>

      {isFinished ? (
        <div className="bg-white rounded-[3rem] p-16 shadow-2xl text-center border-b-[12px] border-pink-500 animate-in bounce-in">
          <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
            <Trophy size={60} className="text-amber-500" />
          </div>
          <h2 className="text-4xl font-black text-pink-600 mb-4">{t.games.wellDone}</h2>
          <p className="text-gray-500 text-xl mb-12 font-medium italic">
            "{t.games_ui.memoryWin} <span className="text-pink-600 font-black">{moves}</span> {t.games_ui.moves}!"
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="pink" size="lg" onClick={initializeGame} className="min-w-[200px] shadow-xl shadow-pink-200">
              <RotateCcw size={24} />
              {t.games_ui.playAgain}
            </Button>
            <Button variant="outline" size="lg" onClick={onClose} className="min-w-[200px]">
              {t.common.back}
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-4 sm:gap-6 perspective-1000">
          {cards.map((id, idx) => {
            const isFlipped = flipped.includes(idx) || solved.includes(idx);
            const cardData = CARD_ICONS.find(c => c.id === id);
            
            return (
              <div
                key={idx}
                onClick={() => handleCardClick(idx)}
                className="aspect-square cursor-pointer transition-transform duration-500 preserve-3d relative"
                style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0)' }}
              >
                {/* Front (Hidden state) */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-pink-600 rounded-[1.5rem] border-b-8 border-pink-800 shadow-xl flex items-center justify-center backface-hidden group overflow-hidden">
                   <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_2px,transparent_1px)] bg-[size:20px_20px] group-hover:bg-[size:15px_15px] transition-all" />
                   <div className="text-white text-4xl font-black drop-shadow-lg group-hover:scale-110 transition-transform">?</div>
                </div>

                {/* Back (Visible state) */}
                <div className="absolute inset-0 bg-white rounded-[1.5rem] border-b-8 border-pink-100 shadow-xl flex items-center justify-center backface-hidden rotate-y-180 overflow-hidden">
                   {cardData && (
                     <cardData.Icon 
                       size={48} 
                       className={`${cardData.color} transition-all duration-700 ${solved.includes(idx) ? 'animate-bounce' : ''}`} 
                       fill={solved.includes(idx) ? 'currentColor' : 'none'}
                     />
                   )}
                   {solved.includes(idx) && (
                     <div className="absolute top-2 right-2 text-emerald-500 animate-pulse">
                        <Sparkles size={16} />
                     </div>
                   )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
