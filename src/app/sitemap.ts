import type { MetadataRoute } from 'next';
import { cacheLife, cacheTag } from 'next/cache';

import { CONTENT_TAG, getEverything } from '@/content/content';
import { LOCALES, type Locale } from '@/i18n/locales';
import { absoluteUrl } from '@/lib/absolute-url';
import { paths } from '@/lib/paths';
import { everyLanguage, languagesOf } from '@/seo/languages';

const absolute = (languages: Partial<Record<Locale, string>>) =>
  Object.fromEntries(Object.entries(languages).map(([lang, path]) => [lang, absoluteUrl(path)]));

const entry = (
  path: string,
  languages: Partial<Record<Locale, string>>,
  extra: Partial<MetadataRoute.Sitemap[number]> = {},
) => ({
  url: absoluteUrl(path),
  alternates: { languages: absolute(languages) },
  ...extra,
});

const indexable = <T extends { seo: { noIndex: boolean } }>(list: T[]) =>
  list.filter((item) => !item.seo.noIndex);

async function localeEntries(locale: Locale): Promise<MetadataRoute.Sitemap> {
  const { posts, pages, categories, authors } = await getEverything(locale);
  return [
    entry(paths.home(locale), everyLanguage(paths.home)),
    entry(
      paths.blog(locale),
      everyLanguage((other) => paths.blog(other)),
    ),
    ...indexable(posts).map((post) =>
      entry(paths.post(locale, post.slug), languagesOf(post, paths.post), {
        lastModified: post.updatedAt,
        images: post.cover ? [absoluteUrl(post.cover.url)] : [],
      }),
    ),
    ...indexable(pages).map((page) =>
      entry(paths.page(locale, page.slug), languagesOf(page, paths.page), {
        lastModified: page.updatedAt,
      }),
    ),
    ...indexable(categories).map((category) =>
      entry(paths.category(locale, category.slug), languagesOf(category, paths.category)),
    ),
    ...indexable(authors).map((author) =>
      entry(paths.author(locale, author.slug), languagesOf(author, paths.author)),
    ),
  ];
}

/** Every indexable URL in every locale, with hreflang alternates; refreshed by the content webhook. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  'use cache';
  cacheLife('max');
  cacheTag(CONTENT_TAG);
  return (await Promise.all(LOCALES.map(localeEntries))).flat();
}
