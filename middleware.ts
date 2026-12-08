import { NextRequest, NextResponse } from 'next/server';
import {
  DEFAULT_LANG,
  LANG_COOKIE_NAME,
  extractLangFromPathname,
  isUnprefixedPublicPath,
  isValidLanguage,
  localizePath,
} from './lib/i18n-routing';

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Never intercept Next.js internals, API routes, static assets, admin, or login
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/Assets') ||
    pathname.startsWith('/uploads') ||
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/login' ||
    pathname.startsWith('/login/') ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Already prefixed with a valid language code -> proceed
  const existingLang = extractLangFromPathname(pathname);
  if (existingLang) {
    return NextResponse.next();
  }

  // Only redirect known unprefixed public pages; let unknown/unsupported prefixes fall through to 404
  if (isUnprefixedPublicPath(pathname)) {
    const cookieLang = request.cookies.get(LANG_COOKIE_NAME)?.value;
    const targetLang = isValidLanguage(cookieLang) ? cookieLang : DEFAULT_LANG;
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = localizePath(pathname, targetLang);
    redirectUrl.search = search;
    return NextResponse.redirect(redirectUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api|Assets|uploads).*)'],
};
