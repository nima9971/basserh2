import React from 'react';
import { LanguageProvider } from '../../context/LanguageContext';
import { MagicCursor } from '../ui/MagicCursor';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <MagicCursor />
      <Navbar />
      <main className="flex-grow pb-28 md:pb-36 pt-24 min-h-[calc(100vh-400px)]">
        {children}
      </main>
      <Footer />
    </LanguageProvider>
  );
}
