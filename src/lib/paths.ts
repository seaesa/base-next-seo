import { DEFAULT_LOCALE, type Locale } from '@/i18n/locales';

/** The public path of a page: the default locale has no prefix. */
const localized = (locale: Locale, path: string): string => {
  if (locale === DEFAULT_LOCALE) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
};

/** Page one of a list has no number in its URL, so numbered pages start here. */
export const FIRST_NUMBERED_PAGE = 2;

const numbered = (path: string, page: number): string =>
  page < FIRST_NUMBERED_PAGE ? path : `${path}/page/${page}`;

/** Every internal link is built here (ast-grep `href-from-paths`), so a route moves in one place. */
export const paths = {
  home: (locale: Locale) => localized(locale, '/'),
  blog: (locale: Locale, page = 1) => localized(locale, numbered('/blog', page)),
  post: (locale: Locale, slug: string) => localized(locale, `/blog/${slug}`),
  category: (locale: Locale, slug: string, page = 1) =>
    localized(locale, numbered(`/category/${slug}`, page)),
  author: (locale: Locale, slug: string, page = 1) =>
    localized(locale, numbered(`/author/${slug}`, page)),
  page: (locale: Locale, slug: string) => localized(locale, `/${slug}`),
  feed: (locale: Locale) => localized(locale, '/feed.xml'),
  ogImage: (locale: Locale, slug: string) => `/og/${locale}/${slug}`,
};
