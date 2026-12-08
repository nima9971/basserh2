
'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Star, Sparkles } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}

export const MagicCursor: React.FC = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);
  const particleIdCounter = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Direct DOM update for instant performance (no React state lag)
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }

      // Check if hovering over interactive elements
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.closest('button') || 
        target.closest('a') || 
        target.closest('.cursor-pointer') ||
        target.tagName === 'BUTTON';
      
      setIsHovering(!!isInteractive);

      // Create sparkle particles
      if (Math.random() > 0.6) {
        const newParticle: Particle = {
          id: particleIdCounter.current++,
          x: e.clientX + (Math.random() - 0.5) * 20,
          y: e.clientY + (Math.random() - 0.5) * 20,
          size: Math.random() * 10 + 5,
          color: ['#10b981', '#fbbf24', '#f472b6', '#8b5cf6'][Math.floor(Math.random() * 4)]
        };
        setParticles(prev => [...prev.slice(-20), newParticle]);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    const cleanupInterval = setInterval(() => {
      setParticles(prev => prev.slice(1));
    }, 100);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(cleanupInterval);
    };
  }, []);

  return (
    <div className="magic-cursor-container fixed inset-0 pointer-events-none z-[10000]">
      {/* Sparkle Trail */}
      {particles.map(p => (
        <div
          key={p.id}
          className="sparkle-particle"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            color: p.color
          }}
        >
          <Sparkles size={p.size} fill="currentColor" />
        </div>
      ))}

      {/* Main Animated Cursor */}
      <div 
        ref={cursorRef}
        className="fixed pointer-events-none transition-transform duration-75 ease-out"
        style={{
          transform: `translate(-50%, -50%) scale(${isHovering ? 2.5 : 1})`,
        }}
      >
        <div className={`relative flex items-center justify-center transition-colors duration-300 ${isHovering ? 'text-emerald-500' : 'text-amber-500'}`}>
          <div className="absolute w-8 h-8 bg-current opacity-20 blur-md rounded-full animate-pulse" />
          <Star size={24} fill="currentColor" className={isHovering ? 'animate-spin-slow' : ''} />
          
          {/* Subtle Ring */}
          <div className={`absolute w-10 h-10 border-2 border-current rounded-full transition-all duration-500 ${isHovering ? 'opacity-100 scale-110' : 'opacity-0 scale-50'}`} />
        </div>
      </div>
    </div>
  );
};
