import { LOCALES, type Locale } from '@/i18n/locales';

/** hreflang paths for an entry: its own locale plus each translation the CMS links to it. */
export const languagesOf = (
  entry: { locale: Locale; slug: string; alternates: Partial<Record<Locale, string>> },
  pathOf: (locale: Locale, slug: string) => string,
): Partial<Record<Locale, string>> => {
  const languages: Partial<Record<Locale, string>> = {
    [entry.locale]: pathOf(entry.locale, entry.slug),
  };
  for (const locale of LOCALES) {
    const slug = entry.alternates[locale];
    if (slug) languages[locale] = pathOf(locale, slug);
  }
  return languages;
};

/** hreflang paths for a page that exists in every locale (home, blog index). */
export const everyLanguage = (
  pathOf: (locale: Locale) => string,
): Partial<Record<Locale, string>> =>
  Object.fromEntries(LOCALES.map((locale) => [locale, pathOf(locale)]));
