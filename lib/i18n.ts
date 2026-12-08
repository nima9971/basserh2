
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { translations } from '../data/translations';

// We adapt the existing massive translation object into i18next resources
const resources = {
  en: { translation: translations.en },
  ar: { translation: translations.ar },
  fa: { translation: translations.fa },
  fr: { translation: translations.fr },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: ['en', 'ar', 'fa', 'fr'],
    interpolation: {
      escapeValue: false, // React already safes from XSS
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'basserh_lang', // Keep your existing key preference
    },
  });

export default i18n;
