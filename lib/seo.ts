import type { Metadata, MetadataRoute } from 'next';
import { Language } from '../types';
import { SUPPORTED_LANGS, localizePath } from './i18n-routing';
import { courses } from '../data/courses';
import { historicalFigures } from '../data/figures';
import { products } from '../data/products';

/**
 * Configure NEXT_PUBLIC_SITE_URL in your environment (e.g. https://basserh.com)
 * so canonical, hreflang, sitemap, and robots URLs resolve to your production domain.
 */
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || '';
export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');

export function getMetadataBase(): URL | undefined {
  if (!SITE_URL) return undefined;
  try {
    return new URL(SITE_URL);
  } catch {
    return undefined;
  }
}

const metadataBase = getMetadataBase();

export const ROOT_METADATA: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: 'Basserh Academy - Kingdom of Wisdom',
  description:
    'A gamified Islamic educational platform for children featuring quizzes, memory games, daily duas, and courses with full multilingual support.',
};

function toUrl(path: string): string {
  return SITE_URL ? `${SITE_URL}${path}` : path;
}

const OG_LOCALE_MAP: Record<Language, string> = {
  en: 'en_US',
  ar: 'ar_SA',
  fa: 'fa_IR',
  fr: 'fr_FR',
};

export interface LocalizedMetadataInput {
  lang: Language;
  /** Route path without language prefix, e.g. '/', '/play/memory', '/academy/quran-reading' */
  pathWithoutLang: string;
  title: string;
  description: string;
}

export function buildLocalizedMetadata({
  lang,
  pathWithoutLang,
  title,
  description,
}: LocalizedMetadataInput): Metadata {
  const canonicalPath = localizePath(pathWithoutLang, lang);
  const languageAlternates: Record<string, string> = {};

  for (const locale of SUPPORTED_LANGS) {
    languageAlternates[locale] = toUrl(localizePath(pathWithoutLang, locale));
  }
  languageAlternates['x-default'] = toUrl(localizePath(pathWithoutLang, 'en'));

  return {
    title,
    description,
    alternates: {
      canonical: toUrl(canonicalPath),
      languages: languageAlternates,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: OG_LOCALE_MAP[lang],
      url: toUrl(canonicalPath),
    },
  };
}

export const BAZAAR_SUBTITLES: Record<Language, string> = {
  en: 'Visit the Crystal Bazaar to find prayer mats, storybooks, and hero capes with your wisdom orbs.',
  ar: 'زر بازار الكريستال للعثور على سجادات الصلاة والكتب القصصية وأوشحة الأبطال باستخدام كرات الحكمة.',
  fa: 'از بازار کریستال دیدن کنید و با گوی‌های نوری خود سجاده، کتاب داستان و شنل قهرمانی دریافت کنید.',
  fr: 'Visitez le Bazar de Cristal pour trouver des tapis de prière, des livres de contes et des capes de héros.',
};

export const PUBLIC_STATIC_PATHS = [
  '/',
  '/about',
  '/academy',
  '/bazaar',
  '/library',
  '/play',
  '/play/memory',
  '/play/pattern',
  '/play/quiz',
  '/soul',
  '/stars',
  '/support/help-center',
  '/support/parents-guide',
  '/support/safety-rules',
  '/support/terms-of-magic',
] as const;

export function getSitemapEntries(): MetadataRoute.Sitemap {
  const dynamicPaths: string[] = [
    ...courses.map((course) => `/academy/${course.id}`),
    ...historicalFigures.map((figure) => `/stars/${figure.id}`),
    ...products.map((product) => `/bazaar/${product.id}`),
  ];

  const allPaths = [...PUBLIC_STATIC_PATHS, ...dynamicPaths];
  const entries: MetadataRoute.Sitemap = [];

  for (const path of allPaths) {
    const isHome = path === '/';
    const isDynamic = dynamicPaths.includes(path);
    const priority = isHome ? 1.0 : isDynamic ? 0.7 : 0.8;
    const changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = isHome
      ? 'weekly'
      : 'monthly';

    for (const lang of SUPPORTED_LANGS) {
      entries.push({
        url: toUrl(localizePath(path, lang)),
        changeFrequency,
        priority,
      });
    }
  }

  return entries;
}

export function getRobotsConfig(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api', '/login'],
    },
    sitemap: toUrl('/sitemap.xml'),
  };
}

