import Link from 'next/link';
import type { ReactNode } from 'react';

import { getSite } from '@/content/content';
import { currentLocale } from '@/i18n/current-locale';
import { getDictionary } from '@/i18n/get-dictionary';
import { LOCALES, type Locale } from '@/i18n/locales';
import { paths } from '@/lib/paths';

/** Header, main landmark and footer around a page. `languages` are this page in other locales. */
export async function PageShell({
  languages,
  children,
}: {
  languages: Partial<Record<Locale, string>>;
  children: ReactNode;
}) {
  const locale = await currentLocale();
  const [site, t] = [await getSite(locale), getDictionary(locale)];
  return (
    <>
      <Link href="#main" className="sr-only focus:not-sr-only">
        {t.site.skipToContent}
      </Link>
      <header className="mx-auto flex max-w-3xl items-center justify-between gap-4 p-4">
        <Link href={paths.home(locale)} className="font-semibold">
          {site.name}
        </Link>
        <nav aria-label={t.nav.language} className="flex gap-3 text-sm">
          <Link href={paths.blog(locale)}>{t.nav.blog}</Link>
          {LOCALES.filter((other) => other !== locale).map((other) => (
            <Link
              key={other}
              href={languages[other] ?? paths.home(other)}
              hrefLang={other}
              lang={other}
            >
              {other.toUpperCase()}
            </Link>
          ))}
        </nav>
      </header>
      <main id="main" className="mx-auto max-w-3xl p-4">
        {children}
      </main>
      <footer className="mx-auto max-w-3xl p-4 text-sm text-muted-foreground">
        <Link href={paths.feed(locale)}>RSS</Link>
      </footer>
    </>
  );
}
