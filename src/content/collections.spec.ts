import { describe, expect, it, vi } from 'vitest';

import { collectionMetadata } from '@/seo/collection-metadata';

import { collectionPageParams, collectionParams, findCollection } from './collections';
import { mockSource } from './mock/mock-source';

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('not found');
  },
}));

// The cached getters wrap the adapter in 'use cache'; plain Node reads the mock directly.
vi.mock('./content', () => ({
  POSTS_PER_PAGE: 1,
  getSite: (locale: 'vi' | 'en') => mockSource.site(locale, false),
  getPosts: (locale: 'vi' | 'en', query: Parameters<typeof mockSource.posts>[1]) =>
    mockSource.posts(locale, query, false),
  getAuthor: (locale: 'vi' | 'en', slug: string) => mockSource.author(locale, slug, false),
  getCategory: (locale: 'vi' | 'en', slug: string) => mockSource.category(locale, slug, false),
  getEverything: (locale: 'vi' | 'en') => mockSource.everything(locale),
}));

describe('collections', () => {
  it('finds a category and an author, and 404s an unknown slug', async () => {
    await expect(findCollection('category', 'vi', 'huong-dan')).resolves.toMatchObject({
      kind: 'category',
      query: { categorySlug: 'huong-dan' },
    });
    await expect(findCollection('author', 'vi', 'nguyen-an')).resolves.toMatchObject({
      kind: 'author',
      query: { authorSlug: 'nguyen-an' },
    });
    await expect(findCollection('author', 'vi', 'nobody')).rejects.toThrow('not found');
  });

  it('lists page one and every numbered page', async () => {
    expect(await collectionParams('category', 'vi')).toEqual([{ slug: 'huong-dan' }]);
    // One post per page here, so the two mock posts make page 2.
    expect(await collectionPageParams('author', 'vi')).toEqual([{ slug: 'nguyen-an', page: '2' }]);
  });

  it('numbers the title and canonical of a numbered page', async () => {
    const collection = await findCollection('category', 'en', 'guides');
    const first = await collectionMetadata(collection, 1);
    const second = await collectionMetadata(collection, 2);
    expect(first.alternates?.canonical).toBe('https://example.com/en/category/guides');
    expect(second.alternates?.canonical).toBe('https://example.com/en/category/guides/page/2');
    expect(second.title).toMatch(/— page 2$/);
  });
});
