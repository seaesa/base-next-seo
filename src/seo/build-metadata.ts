import 'server-only';

import type { Metadata } from 'next';

import type { Image, Site } from '@/content/schema';
import { DEFAULT_LOCALE, type Locale, OG_LOCALES } from '@/i18n/locales';
import { absoluteUrl } from '@/lib/absolute-url';
import { paths } from '@/lib/paths';

export interface PageSeo {
  site: Site;
  locale: Locale;
  /** This page's public path (from `paths`). */
  path: string;
  /** The same page in each locale, including this one; becomes hreflang. */
  languages: Partial<Record<Locale, string>>;
  title: string;
  description: string;
  image?: Image;
  noIndex?: boolean;
  article?: { publishedTime: string; modifiedTime: string; authors: string[]; tags: string[] };
}

/**
 * The one way a page builds its metadata: absolute canonical, hreflang with x-default, Open Graph
 * and Twitter cards. `repo` lint requires every page to export `generateMetadata`.
 */
export function buildMetadata(seo: PageSeo): Metadata {
  const { site, locale, path, title, description, article } = seo;
  const image = seo.image ?? site.defaultImage;
  const images = [
    { url: absoluteUrl(image.url), width: image.width, height: image.height, alt: image.alt },
  ];
  const languages = Object.fromEntries(
    Object.entries(seo.languages).map(([lang, href]) => [lang, absoluteUrl(href)]),
  );
  const fallback = seo.languages[DEFAULT_LOCALE];
  if (fallback) languages['x-default'] = absoluteUrl(fallback);

  return {
    title,
    description,
    alternates: {
      canonical: absoluteUrl(path),
      languages,
      types: { 'application/rss+xml': absoluteUrl(paths.feed(locale)) },
    },
    robots: seo.noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: absoluteUrl(path),
      siteName: site.name,
      locale: OG_LOCALES[locale],
      alternateLocale: Object.keys(seo.languages)
        .filter((lang): lang is Locale => lang !== locale && lang in OG_LOCALES)
        .map((lang) => OG_LOCALES[lang]),
      images,
      ...(article ? { type: 'article', ...article } : { type: 'website' }),
    },
    twitter: { card: 'summary_large_image', title, description, images, site: site.twitter },
  };
}
