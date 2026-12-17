import { DEFAULT_LOCALE, type Locale } from '@/i18n/locales';

/** The public path of a page: the default locale has no prefix. */
const localized = (locale: Locale, path: string): string => {
  if (locale === DEFAULT_LOCALE) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
};

const POSTS_PER_PAGE_START = 2;

/** Every internal link is built here (ast-grep `href-from-paths`), so a route moves in one place. */
export const paths = {
  home: (locale: Locale) => localized(locale, '/'),
  blog: (locale: Locale, page = 1) =>
    localized(locale, page < POSTS_PER_PAGE_START ? '/blog' : `/blog/page/${page}`),
  post: (locale: Locale, slug: string) => localized(locale, `/blog/${slug}`),
  category: (locale: Locale, slug: string) => localized(locale, `/category/${slug}`),
  author: (locale: Locale, slug: string) => localized(locale, `/author/${slug}`),
  page: (locale: Locale, slug: string) => localized(locale, `/${slug}`),
  feed: (locale: Locale) => localized(locale, '/feed.xml'),
  ogImage: (locale: Locale, slug: string) => `/og/${locale}/${slug}`,
};
