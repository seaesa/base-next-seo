import type { Locale } from '@/i18n/locales';

import type { Author, Category, Page, Post, Site } from './schema';

export interface PostQuery {
  page: number;
  pageSize: number;
  categorySlug?: string;
  authorSlug?: string;
}

interface Paged<T> {
  items: T[];
  total: number;
}

/**
 * What a CMS adapter provides. Every method returns data already parsed by `./schema`, so a
 * page never sees a CMS-specific shape; switching CMS means writing one adapter.
 */
export interface ContentSource {
  site(locale: Locale, isDraft: boolean): Promise<Site>;
  posts(locale: Locale, query: PostQuery, isDraft: boolean): Promise<Paged<Post>>;
  post(locale: Locale, slug: string, isDraft: boolean): Promise<Post | null>;
  author(locale: Locale, slug: string, isDraft: boolean): Promise<Author | null>;
  category(locale: Locale, slug: string, isDraft: boolean): Promise<Category | null>;
  page(locale: Locale, slug: string, isDraft: boolean): Promise<Page | null>;
  /** Every published entry, for the sitemap and build-time params. */
  everything(
    locale: Locale,
  ): Promise<{ posts: Post[]; pages: Page[]; categories: Category[]; authors: Author[] }>;
}
