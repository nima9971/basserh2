'use client';

import React, { useMemo, useRef, useState, useLayoutEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '../../context/LanguageContext';
import { Language, Translations } from '../../types';
import {
  SUPPORTED_LANGS,
  extractLangFromPathname,
  localizePath,
  switchLanguagePath,
} from '../../lib/i18n-routing';
import { 
  Home, 
  GraduationCap, 
  BookOpen, 
  Gamepad2, 
  Heart, 
  Sparkles,
  UserCircle
} from 'lucide-react';

interface NavbarProps {
  lang?: Language;
  setLang?: (lang: Language) => void;
  t?: Translations;
  currentView?: string;
  setView?: (view: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  setLang: customSetLang,
  currentView,
}) => {
  const { lang, setLang: contextSetLang, t } = useLanguage();
  const setLangToUse = customSetLang || contextSetLang;
  
  const pathname = usePathname() || '/';
  const router = useRouter();
  const isLocalizedRoute = extractLangFromPathname(pathname) !== null;
  
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const navRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const navItems = useMemo(() => [
    { id: 'home', path: localizePath('/', lang), label: t.nav.home, icon: Home, color: 'text-sky-500' },
    { id: 'stars', path: localizePath('/stars', lang), label: t.nav.stars, icon: Sparkles, color: 'text-amber-500' },
    { id: 'courses', path: localizePath('/academy', lang), label: t.nav.courses, icon: GraduationCap, color: 'text-emerald-500' },
    { id: 'stories', path: localizePath('/library', lang), label: t.nav.stories, icon: BookOpen, color: 'text-violet-500' },
    { id: 'games', path: localizePath('/play', lang), label: t.nav.games, icon: Gamepad2, color: 'text-indigo-500' },
    { id: 'duas', path: localizePath('/soul', lang), label: t.nav.duas, icon: Heart, color: 'text-rose-500' },
  ], [t, lang]);

  const activeIndex = useMemo(() => {
    if (currentView) {
       const viewMap: Record<string, string> = {
         'courses': 'courses', 'course-detail': 'courses',
         'stars': 'stars', 'figure-detail': 'stars',
         'stories': 'stories',
         'shop': 'shop', 'product-detail': 'shop',
         'games': 'games', 'game-quiz': 'games', 'game-memory': 'games', 'game-pattern': 'games',
         'duas': 'duas',
         'home': 'home'
       };
       const mappedId = viewMap[currentView] || currentView;
       return navItems.findIndex(item => item.id === mappedId);
    }

    return navItems.findIndex(item => {
      if (item.id === 'home') return pathname === `/${lang}` || pathname === `/${lang}/`;
      return pathname === item.path || pathname.startsWith(`${item.path}/`);
    });
  }, [pathname, navItems, currentView, lang]);

  useLayoutEffect(() => {
    const updateIndicator = () => {
      if (activeIndex !== -1 && navRefs.current[activeIndex]) {
        const element = navRefs.current[activeIndex];
        if (element) {
          setIndicatorStyle({
            left: element.offsetLeft,
            width: element.offsetWidth,
            opacity: 1
          });
        }
      } else {
        setIndicatorStyle(prev => ({ ...prev, opacity: 0 }));
      }
    };

    updateIndicator();
    const timer = setTimeout(updateIndicator, 50);
    window.addEventListener('resize', updateIndicator);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [activeIndex, lang]);

  const handleLanguageSelect = (targetLang: Language) => {
    setLangToUse(targetLang);
    if (isLocalizedRoute && targetLang !== lang) {
      const search = typeof window !== 'undefined' ? window.location.search : '';
      router.push(`${switchLanguagePath(pathname, targetLang)}${search}`);
    }
  };

  return (
    <>
      <div className="fixed top-0 inset-x-0 z-[100] px-4 py-4 pointer-events-none md:px-8 md:py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link 
            href={localizePath('/', lang)}
            className="flex items-center gap-3 cursor-pointer group pointer-events-auto bg-white/95 backdrop-blur-xl px-4 py-2 rounded-2xl border-2 border-white shadow-xl md:px-5 md:py-3"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform md:w-10 md:h-10">
              <Sparkles className="w-5 h-5 fill-current md:w-6 md:h-6" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-black text-gray-900 md:text-lg">
                Basserh
              </span>
              <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest md:text-[10px]">Academy</span>
            </div>
          </Link>

          <div className="flex items-center gap-2 pointer-events-auto md:gap-3">
            <div className="bg-white/95 backdrop-blur-xl p-1 rounded-2xl border-2 border-white shadow-xl flex items-center gap-0.5">
              {SUPPORTED_LANGS.map((l) => (
                <button
                  key={l}
                  onClick={() => handleLanguageSelect(l)}
                  className={`px-2 py-1 rounded-xl text-[10px] font-black uppercase transition-all md:px-3 md:py-1.5 ${
                    lang === l ? 'bg-emerald-500 shadow-lg text-white' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            <Link 
              href="/login"
              className={`w-10 h-10 md:w-12 md:h-12 bg-white/95 backdrop-blur-xl rounded-2xl border-2 border-white shadow-xl flex items-center justify-center transition-all ${
                (pathname === '/login') ? 'text-emerald-600 ring-4 ring-emerald-100' : 'text-gray-500 hover:text-emerald-600'
              }`}
            >
              <UserCircle size={24} />
            </Link>
          </div>
        </div>
      </div>

      <div className="fixed bottom-[20px] inset-x-0 z-[9999] px-4 flex justify-center pointer-events-none pb-[env(safe-area-inset-bottom)]">
        <nav className="magic-dock pointer-events-auto relative flex w-full max-w-[650px] items-center justify-between gap-1 rounded-[2.8rem] border-t-2 border-white/80 p-2 shadow-[0_25px_60px_rgba(0,0,0,0.2)] md:gap-2 md:rounded-[3.5rem] md:p-3">
          <div
            className="absolute top-2 z-0 h-[calc(100%-16px)] rounded-[2.2rem] border border-gray-100/50 bg-white shadow-[0_10px_25px_rgba(0,0,0,0.06)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] md:top-3 md:h-[calc(100%-24px)] md:rounded-[2.8rem]"
            style={{
              width: `${indicatorStyle.width}px`,
              left: `${indicatorStyle.left}px`,
              opacity: indicatorStyle.opacity,
            }}
          />

          {navItems.map((item, idx) => {
            const isActive = activeIndex === idx;

            return (
              <Link
                key={item.id}
                href={item.path}
                ref={(el) => {
                  navRefs.current[idx] = el;
                }}
                className={`
                  dock-item group relative z-10 flex min-w-0 flex-1 flex-col items-center justify-center py-3 transition-all duration-500
                  md:px-3 md:py-4
                  ${isActive ? "active" : ""}
                `}
              >
                <div
                  className={`
                    dock-icon flex items-center justify-center transition-all duration-500
                    ${isActive ? item.color : "text-gray-400 group-hover:text-gray-600"}
                  `}
                >
                  <item.icon
                    className={`h-6 w-6 transition-transform duration-500 md:h-7 md:w-7 ${
                      isActive
                        ? "scale-110 drop-shadow-md"
                        : "group-hover:scale-110"
                    }`}
                    strokeWidth={isActive ? 3 : 2}
                  />
                </div>

                <span
                  className={`
                    mt-1 whitespace-nowrap px-1 text-[9px] font-black uppercase tracking-tight transition-all duration-500
                    md:px-0 md:text-[11px]
                    ${
                      isActive
                        ? "block translate-y-0 text-gray-900 opacity-100"
                        : "hidden translate-y-1 text-gray-400 opacity-0 group-hover:text-gray-600 md:block md:translate-y-0 md:opacity-100"
                    }
                  `}
                >
                  {item.label}
                </span>

                {isActive && (
                  <div
                    className={`absolute -bottom-1.5 h-1.5 w-1.5 animate-pulse rounded-full ${item.color.replace(
                      "text-",
                      "bg-"
                    )} md:hidden`}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
};
