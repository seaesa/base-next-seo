import 'server-only';

import { cacheLife, cacheTag } from 'next/cache';
import { draftMode } from 'next/headers';

import type { Locale } from '@/i18n/locales';
import { env } from '@/lib/env';

import type { ContentSource, PostQuery } from './content-source';
import { mockSource } from './mock/mock-source';

/** Add an adapter here and to the `CMS_ADAPTER` enum in `lib/env.ts`. */
const SOURCES: Record<typeof env.CMS_ADAPTER, ContentSource> = { mock: mockSource };
const source = SOURCES[env.CMS_ADAPTER];

/** Every cached read carries this tag, so one webhook call can refresh the whole site. */
export const CONTENT_TAG = 'content';

/**
 * Cache a read until the CMS says otherwise (`/api/revalidate`): pages are static (SSG), and a
 * webhook regenerates them (ISR). Draft mode is read here; while it is on, cached scopes re-run.
 */
const cached = async (tags: string[]) => {
  cacheLife('max');
  cacheTag(CONTENT_TAG, ...tags);
  return (await draftMode()).isEnabled;
};

export async function getSite(locale: Locale) {
  'use cache';
  const isDraft = await cached(['site']);
  return source.site(locale, isDraft);
}

export async function getPosts(locale: Locale, query: PostQuery) {
  'use cache';
  const isDraft = await cached(['posts']);
  return source.posts(locale, query, isDraft);
}

export async function getPost(locale: Locale, slug: string) {
  'use cache';
  const isDraft = await cached(['posts', `post:${locale}:${slug}`]);
  return source.post(locale, slug, isDraft);
}

export async function getAuthor(locale: Locale, slug: string) {
  'use cache';
  const isDraft = await cached(['authors']);
  return source.author(locale, slug, isDraft);
}

export async function getCategory(locale: Locale, slug: string) {
  'use cache';
  const isDraft = await cached(['categories']);
  return source.category(locale, slug, isDraft);
}

export async function getPage(locale: Locale, slug: string) {
  'use cache';
  const isDraft = await cached(['pages', `page:${locale}:${slug}`]);
  return source.page(locale, slug, isDraft);
}

export async function getEverything(locale: Locale) {
  'use cache';
  await cached(['posts', 'pages', 'categories', 'authors']);
  return source.everything(locale);
}

export const POSTS_PER_PAGE = 10;
