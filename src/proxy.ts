import { type NextRequest, NextResponse } from 'next/server';

import { DEFAULT_LOCALE, LOCALES } from '@/i18n/locales';

const PERMANENT = 308;
const prefixed = (path: string, locale: string) =>
  path === `/${locale}` || path.startsWith(`/${locale}/`);

/**
 * The default locale has no prefix: `/blog` is served by `/[lang=vi]/blog`, and `/vi/blog` is a
 * permanent redirect to `/blog`, so each page has exactly one URL. Other locales pass through.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (prefixed(pathname, DEFAULT_LOCALE)) {
    const bare = pathname.slice(DEFAULT_LOCALE.length + 1) || '/';
    return NextResponse.redirect(new URL(`${bare}${search}`, request.url), PERMANENT);
  }
  if (LOCALES.some((locale) => prefixed(pathname, locale))) return NextResponse.next();
  return NextResponse.rewrite(new URL(`/${DEFAULT_LOCALE}${pathname}${search}`, request.url));
}

export const config = {
  // Everything except Next internals, API routes, OG images, metadata files and public assets.
  matcher: [
    '/((?!_next|api|og|sitemap.xml|robots.txt|manifest.webmanifest|favicon.ico|images/).*)',
  ],
};
