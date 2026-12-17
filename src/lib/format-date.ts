import type { Locale } from '@/i18n/locales';

const FORMATS: Record<Locale, Intl.DateTimeFormat> = {
  vi: new Intl.DateTimeFormat('vi-VN', { dateStyle: 'long', timeZone: 'Asia/Ho_Chi_Minh' }),
  en: new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'Asia/Ho_Chi_Minh' }),
};

/** The one date formatter (ast-grep `format-through-core`); a fixed zone keeps SSG output stable. */
export const formatDate = (locale: Locale, iso: string): string =>
  FORMATS[locale].format(new Date(iso));
