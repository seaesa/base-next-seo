import { notFound } from 'next/navigation';

import type { Locale } from '@/i18n/locales';
import { numberedPages, pageCountOf } from '@/lib/page-number';
import { paths } from '@/lib/paths';

import { getAuthor, getCategory, getEverything, getPosts, POSTS_PER_PAGE } from './content';
import type { PostQuery } from './content-source';
import type { Author, Category } from './schema';

/** A list of posts behind one entry: a category or an author. */
export type CollectionKind = 'category' | 'author';

export type Collection =
  | { kind: 'category'; entry: Category; heading: string; intro: string; query: CollectionQuery }
  | { kind: 'author'; entry: Author; heading: string; intro: string; query: CollectionQuery };

type CollectionQuery = Omit<PostQuery, 'page' | 'pageSize'>;

const queryOf = (kind: CollectionKind, slug: string): CollectionQuery =>
  kind === 'category' ? { categorySlug: slug } : { authorSlug: slug };

export const collectionPath = (kind: CollectionKind) => paths[kind];

/** The collection a route asks for, or a 404. */
export async function findCollection(
  kind: CollectionKind,
  locale: Locale,
  slug: string,
): Promise<Collection> {
  if (kind === 'category') {
    const entry = await getCategory(locale, slug);
    if (!entry) notFound();
    return {
      kind,
      entry,
      heading: entry.name,
      intro: entry.description,
      query: queryOf(kind, slug),
    };
  }
  const entry = await getAuthor(locale, slug);
  if (!entry) notFound();
  return { kind, entry, heading: entry.name, intro: entry.bio, query: queryOf(kind, slug) };
}

async function slugsOf(kind: CollectionKind, locale: Locale): Promise<string[]> {
  const { categories, authors } = await getEverything(locale);
  return (kind === 'category' ? categories : authors).map((entry) => entry.slug);
}

/** Static params of `/<kind>/[slug]`. */
export async function collectionParams(kind: CollectionKind, locale: Locale) {
  return (await slugsOf(kind, locale)).map((slug) => ({ slug }));
}

/** Static params of `/<kind>/[slug]/page/[page]`: every numbered page of every collection. */
export async function collectionPageParams(kind: CollectionKind, locale: Locale) {
  const slugs = await slugsOf(kind, locale);
  const params = await Promise.all(
    slugs.map(async (slug) => {
      const { total } = await getPosts(locale, { ...queryOf(kind, slug), page: 1, pageSize: 1 });
      return numberedPages(pageCountOf(total, POSTS_PER_PAGE)).map((page) => ({ slug, page }));
    }),
  );
  const pages = params.flat();
  // Cache Components needs one value to build the shell; an out-of-range page is a 404 anyway.
  return pages.length > 0 ? pages : [{ slug: slugs[0] ?? 'none', page: '2' }];
}
