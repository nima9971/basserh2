
import React from 'react';
import { Sparkles, Star } from 'lucide-react';

export const Zaki: React.FC<{ className?: string; action?: 'reading' | 'waving' | 'peeking' }> = ({ className = '', action = 'reading' }) => {
  return (
    <div className={`relative ${className} select-none`}>
      {/* Zaki Character SVG Construction */}
      <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-xl">
        {/* Face */}
        <circle cx="50" cy="50" r="35" fill="#FFD1BA" />
        {/* Kufi/Cap */}
        <path d="M20 35 Q50 5 80 35 L80 40 Q50 35 20 40 Z" fill="#10B981" />
        {/* Eyes with blink animation */}
        <g className="animate-blink">
          <circle cx="35" cy="50" r="4" fill="#333" />
          <circle cx="65" cy="50" r="4" fill="#333" />
        </g>
        {/* Smile */}
        <path d="M40 65 Q50 75 60 65" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
        {/* Body/Shirt */}
        <path d="M20 85 Q50 120 80 85 L85 110 L15 110 Z" fill="#10B981" />
        
        {/* Action Specifics */}
        {action === 'reading' && (
          <g transform="translate(25, 80) rotate(-10)">
            <rect width="50" height="35" rx="4" fill="white" stroke="#ddd" />
            <line x1="10" y1="10" x2="40" y2="10" stroke="#eee" strokeWidth="2" />
            <line x1="10" y1="18" x2="40" y2="18" stroke="#eee" strokeWidth="2" />
          </g>
        )}
        
        {action === 'waving' && (
          <g className="animate-wave origin-bottom">
             <path d="M80 85 Q95 70 90 55" fill="none" stroke="#FFD1BA" strokeWidth="8" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
};

export const Ameena: React.FC<{ className?: string; action?: 'waving' | 'holding' }> = ({ className = '', action = 'waving' }) => {
  return (
    <div className={`relative ${className} select-none`}>
      <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-xl">
        {/* Face */}
        <circle cx="50" cy="50" r="35" fill="#FFE4D6" />
        {/* Hijab/Scarf */}
        <path d="M15 50 Q15 5 50 5 Q85 5 85 50 L85 110 Q50 120 15 110 Z" fill="#F472B6" />
        <circle cx="50" cy="50" r="32" fill="#FFE4D6" />
        {/* Eyes with blink */}
        <g className="animate-blink">
          <circle cx="38" cy="50" r="4" fill="#333" />
          <circle cx="62" cy="50" r="4" fill="#333" />
          {/* Lashes */}
          <path d="M34 45 L38 42 M62 42 L66 45" stroke="#333" strokeWidth="1" />
        </g>
        {/* Smile */}
        <path d="M42 68 Q50 75 58 68" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
        {/* Shirt */}
        <path d="M25 90 Q50 120 75 90 L80 115 L20 115 Z" fill="#F472B6" />
        
        {action === 'waving' && (
          <g className="animate-wave origin-bottom">
             <path d="M15 90 Q0 70 5 55" fill="none" stroke="#FFE4D6" strokeWidth="8" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
};

export const Nour: React.FC = () => {
  return (
    <div className="animate-fly-across fixed top-1/4 pointer-events-none z-[50]">
      <div className="relative group">
        <div className="absolute inset-0 bg-amber-400 blur-xl opacity-40 animate-pulse rounded-full" />
        <div className="relative bg-amber-100 p-2 rounded-full border-2 border-amber-400 shadow-lg flex items-center gap-2">
           <Star size={16} fill="#fbbf24" className="text-amber-500 animate-spin-slow" />
           <span className="text-[10px] font-black text-amber-700 uppercase pr-2">Nour Guide</span>
        </div>
      </div>
    </div>
  );
};
