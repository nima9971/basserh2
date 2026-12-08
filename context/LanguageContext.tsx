'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslation } from 'react-i18next';
import { Language, Translations } from '../types';
import { translations } from '../data/translations';
import {
  DEFAULT_LANG,
  LANG_COOKIE_NAME,
  extractLangFromPathname,
  getDirection,
  isValidLanguage,
} from '../lib/i18n-routing';
import '../lib/i18n'; // Initialize i18n

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function persistLanguageCookie(lang: Language) {
  if (typeof document !== 'undefined') {
    document.cookie = `${LANG_COOKIE_NAME}=${lang}; path=/; max-age=31536000; SameSite=Lax`;
  }
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n } = useTranslation();
  const pathname = usePathname();
  const urlLang = extractLangFromPathname(pathname);

  const [storedLang, setStoredLang] = useState<Language>(DEFAULT_LANG);

  // When on non-localized routes (e.g. /login, /admin), honor stored preference after mount
  useEffect(() => {
    if (!urlLang && i18n.language && isValidLanguage(i18n.language)) {
      setStoredLang(i18n.language);
    }
  }, [i18n.language, urlLang]);

  const activeLang: Language = urlLang ?? storedLang;

  // Keep i18next, cookie, document lang, and RTL/LTR direction in sync with activeLang
  useEffect(() => {
    const dir = getDirection(activeLang);
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.lang = activeLang;

    if (dir === 'rtl') {
      document.body.classList.add('rtl');
    } else {
      document.body.classList.remove('rtl');
    }

    if (i18n.language !== activeLang) {
      i18n.changeLanguage(activeLang);
    }

    if (urlLang) {
      persistLanguageCookie(urlLang);
    }
  }, [activeLang, urlLang, i18n]);

  const setLang = (newLang: Language) => {
    setStoredLang(newLang);
    persistLanguageCookie(newLang);
    i18n.changeLanguage(newLang);
  };

  const t = translations[activeLang] || translations[DEFAULT_LANG];

  return (
    <LanguageContext.Provider value={{ lang: activeLang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
