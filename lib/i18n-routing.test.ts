import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SUPPORTED_LANGS,
  DEFAULT_LANG,
  isValidLanguage,
  getDirection,
  extractLangFromPathname,
  stripLanguagePrefix,
  localizePath,
  switchLanguagePath,
  isUnprefixedPublicPath,
} from './i18n-routing';
import {
  buildLocalizedMetadata,
  getRobotsConfig,
  getSitemapEntries,
  PUBLIC_STATIC_PATHS,
} from './seo';
import { courses } from '../data/courses';
import { historicalFigures } from '../data/figures';
import { products } from '../data/products';

test('SUPPORTED_LANGS and DEFAULT_LANG match expected locales', () => {
  assert.deepEqual([...SUPPORTED_LANGS], ['en', 'ar', 'fa', 'fr']);
  assert.equal(DEFAULT_LANG, 'en');
});

test('isValidLanguage validates supported locales only', () => {
  for (const lang of ['en', 'ar', 'fa', 'fr']) {
    assert.equal(isValidLanguage(lang), true);
  }
  for (const invalid of ['de', 'es', 'admin', 'login', 'api', '', null, undefined]) {
    assert.equal(isValidLanguage(invalid), false);
  }
});

test('getDirection returns rtl for Arabic and Persian, ltr otherwise', () => {
  assert.equal(getDirection('ar'), 'rtl');
  assert.equal(getDirection('fa'), 'rtl');
  assert.equal(getDirection('en'), 'ltr');
  assert.equal(getDirection('fr'), 'ltr');
});

test('extractLangFromPathname and stripLanguagePrefix handle prefixed and unprefixed paths', () => {
  assert.equal(extractLangFromPathname('/fa/play/memory'), 'fa');
  assert.equal(extractLangFromPathname('/ar'), 'ar');
  assert.equal(extractLangFromPathname('/play/memory'), null);
  assert.equal(extractLangFromPathname('/de/play'), null);

  assert.deepEqual(stripLanguagePrefix('/fa/play/memory'), {
    lang: 'fa',
    pathWithoutLang: '/play/memory',
  });
  assert.deepEqual(stripLanguagePrefix('/en'), {
    lang: 'en',
    pathWithoutLang: '/',
  });
  assert.deepEqual(stripLanguagePrefix('/academy/quran-reading'), {
    lang: null,
    pathWithoutLang: '/academy/quran-reading',
  });
});

test('localizePath and switchLanguagePath keep paths within target language', () => {
  assert.equal(localizePath('/', 'fa'), '/fa');
  assert.equal(localizePath('/play/memory', 'ar'), '/ar/play/memory');
  assert.equal(localizePath('/en/play/memory', 'fa'), '/fa/play/memory');
  assert.equal(switchLanguagePath('/fa/play/memory', 'fr'), '/fr/play/memory');
  assert.equal(switchLanguagePath('/en', 'ar'), '/ar');
});

test('isUnprefixedPublicPath matches only unprefixed public routes', () => {
  assert.equal(isUnprefixedPublicPath('/'), true);
  assert.equal(isUnprefixedPublicPath('/play'), true);
  assert.equal(isUnprefixedPublicPath('/play/memory'), true);
  assert.equal(isUnprefixedPublicPath('/academy/quran-reading'), true);
  assert.equal(isUnprefixedPublicPath('/support/help-center'), true);

  assert.equal(isUnprefixedPublicPath('/api/upload'), false);
  assert.equal(isUnprefixedPublicPath('/admin'), false);
  assert.equal(isUnprefixedPublicPath('/admin/courses'), false);
  assert.equal(isUnprefixedPublicPath('/login'), false);
  assert.equal(isUnprefixedPublicPath('/en/play'), false);
  assert.equal(isUnprefixedPublicPath('/de'), false);
  assert.equal(isUnprefixedPublicPath('/de/play'), false);
});

test('buildLocalizedMetadata generates canonical and all 4 language alternates', () => {
  const meta = buildLocalizedMetadata({
    lang: 'fa',
    pathWithoutLang: '/play/memory',
    title: 'تطبیق ذهن',
    description: 'اسرار باغ را باز کنید!',
  });

  assert.equal(meta.title, 'تطبیق ذهن');
  assert.equal(meta.description, 'اسرار باغ را باز کنید!');
  assert.equal(meta.alternates?.canonical, '/fa/play/memory');
  assert.deepEqual(meta.alternates?.languages, {
    en: '/en/play/memory',
    ar: '/ar/play/memory',
    fa: '/fa/play/memory',
    fr: '/fr/play/memory',
    'x-default': '/en/play/memory',
  });
});

test('getSitemapEntries includes all localized public static and dynamic URLs and excludes private routes', () => {
  const entries = getSitemapEntries();
  const urls = entries.map((entry) => entry.url);

  const expectedCount =
    (PUBLIC_STATIC_PATHS.length + courses.length + historicalFigures.length + products.length) *
    SUPPORTED_LANGS.length;
  assert.equal(entries.length, expectedCount);

  for (const lang of SUPPORTED_LANGS) {
    assert.ok(urls.includes(`/${lang}`));
    assert.ok(urls.includes(`/${lang}/play/memory`));
    assert.ok(urls.includes(`/${lang}/academy/${courses[0].id}`));
    assert.ok(urls.includes(`/${lang}/stars/${historicalFigures[0].id}`));
    assert.ok(urls.includes(`/${lang}/bazaar/${products[0].id}`));
  }

  for (const url of urls) {
    assert.equal(url.includes('/admin'), false);
    assert.equal(url.includes('/api'), false);
    assert.equal(url.includes('/login'), false);
  }
});

test('getRobotsConfig allows public crawling, disallows private routes, and sets sitemap', () => {
  const robots = getRobotsConfig();
  assert.deepEqual(robots, {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api', '/login'],
    },
    sitemap: '/sitemap.xml',
  });
});
