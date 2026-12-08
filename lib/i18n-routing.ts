import { Language } from '../types';

export const SUPPORTED_LANGS = ['en', 'ar', 'fa', 'fr'] as const;
export const DEFAULT_LANG: Language = 'en';
export const LANG_COOKIE_NAME = 'basserh_lang';

const PUBLIC_ROUTE_PREFIXES = [
  '/about',
  '/academy',
  '/bazaar',
  '/library',
  '/play',
  '/soul',
  '/stars',
  '/support',
] as const;

export function isValidLanguage(value: string | undefined | null): value is Language {
  if (!value) return false;
  return (SUPPORTED_LANGS as readonly string[]).includes(value);
}

export function getDirection(lang: Language): 'rtl' | 'ltr' {
  return lang === 'ar' || lang === 'fa' ? 'rtl' : 'ltr';
}

export function extractLangFromPathname(pathname: string | null | undefined): Language | null {
  if (!pathname) return null;
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && isValidLanguage(segments[0])) {
    return segments[0];
  }
  return null;
}

export function stripLanguagePrefix(pathname: string): {
  lang: Language | null;
  pathWithoutLang: string;
} {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && isValidLanguage(segments[0])) {
    const rest = '/' + segments.slice(1).join('/');
    return {
      lang: segments[0],
      pathWithoutLang: rest === '/' ? '/' : rest,
    };
  }
  return {
    lang: null,
    pathWithoutLang: pathname || '/',
  };
}

export function localizePath(path: string, lang: Language): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  const { pathWithoutLang } = stripLanguagePrefix(normalized);
  if (pathWithoutLang === '/') {
    return `/${lang}`;
  }
  return `/${lang}${pathWithoutLang}`;
}

export function switchLanguagePath(pathname: string, targetLang: Language): string {
  const { pathWithoutLang } = stripLanguagePrefix(pathname || '/');
  return localizePath(pathWithoutLang, targetLang);
}

export function isUnprefixedPublicPath(pathname: string): boolean {
  if (!pathname || pathname === '/') {
    return true;
  }
  return PUBLIC_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
}
