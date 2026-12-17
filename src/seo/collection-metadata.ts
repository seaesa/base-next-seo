import type { Metadata } from 'next';

import { type Collection, collectionPath } from '@/content/collections';
import { getSite } from '@/content/content';
import { fill, getDictionary } from '@/i18n/get-dictionary';
import type { Locale } from '@/i18n/locales';

import { buildMetadata } from './build-metadata';
import { languagesOf } from './languages';

/** Metadata of one page of a category or author list; numbered pages say their number. */
export async function collectionMetadata(collection: Collection, page: number): Promise<Metadata> {
  const { entry, heading, intro } = collection;
  const pathOf = (locale: Locale, slug: string) =>
    collectionPath(collection.kind)(locale, slug, page);
  const title = entry.seo.title ?? heading;
  return buildMetadata({
    site: await getSite(entry.locale),
    locale: entry.locale,
    path: pathOf(entry.locale, entry.slug),
    languages: languagesOf(entry, pathOf),
    title:
      page > 1 ? fill(getDictionary(entry.locale).pagination.pageTitle, { title, page }) : title,
    description: entry.seo.description ?? (intro || heading),
    image: entry.seo.image,
    noIndex: entry.seo.noIndex,
  });
}
