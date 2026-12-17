export const LOCALES = ['vi', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

/** Served without a path prefix; every other locale lives under `/<locale>`. */
export const DEFAULT_LOCALE: Locale = 'vi';

/** Open Graph wants `language_TERRITORY`. */
export const OG_LOCALES: Record<Locale, string> = { vi: 'vi_VN', en: 'en_US' };

export const isLocale = (value: string): value is Locale =>
  LOCALES.some((locale) => locale === value);
