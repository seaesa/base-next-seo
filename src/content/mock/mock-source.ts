import type { Locale } from '@/i18n/locales';

import type { ContentSource } from '../content-source';
import { authorSchema, categorySchema, pageSchema, postSchema, siteSchema } from '../schema';

import { MOCK_ENTRIES } from './mock-entries';

const sites = siteSchema.array().parse(MOCK_ENTRIES.sites);
const authors = authorSchema.array().parse(MOCK_ENTRIES.authors);
const categories = categorySchema.array().parse(MOCK_ENTRIES.categories);
const pages = pageSchema.array().parse(MOCK_ENTRIES.pages);
const posts = postSchema
  .array()
  .parse(MOCK_ENTRIES.posts)
  .toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt));

const inLocale = <T extends { locale: Locale }>(list: T[], locale: Locale) =>
  list.filter((item) => item.locale === locale);
const bySlug = <T extends { locale: Locale; slug: string }>(
  list: T[],
  locale: Locale,
  slug: string,
) => list.find((item) => item.locale === locale && item.slug === slug) ?? null;

/** The mock has no drafts, so `isDraft` is ignored. */
export const mockSource: ContentSource = {
  site: async (locale) => {
    const site = sites.find((item) => item.locale === locale);
    if (!site) throw new Error(`No site settings for ${locale}`);
    return site;
  },
  posts: async (locale, { page, pageSize, categorySlug, authorSlug }) => {
    const matching = inLocale(posts, locale).filter(
      (post) =>
        (!categorySlug || post.categorySlug === categorySlug) &&
        (!authorSlug || post.authorSlug === authorSlug),
    );
    const start = (page - 1) * pageSize;
    return { items: matching.slice(start, start + pageSize), total: matching.length };
  },
  post: async (locale, slug) => bySlug(posts, locale, slug),
  author: async (locale, slug) => bySlug(authors, locale, slug),
  category: async (locale, slug) => bySlug(categories, locale, slug),
  page: async (locale, slug) => bySlug(pages, locale, slug),
  everything: async (locale) => ({
    posts: inLocale(posts, locale),
    pages: inLocale(pages, locale),
    categories: inLocale(categories, locale),
    authors: inLocale(authors, locale),
  }),
};
