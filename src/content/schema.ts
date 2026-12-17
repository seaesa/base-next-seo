import { z } from 'zod';

import { LOCALES } from '@/i18n/locales';

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const localeSchema = z.enum(LOCALES);

/** The same entry's slug in each other locale; drives hreflang and the language switcher. */
const alternates = z.partialRecord(localeSchema, slug);

const imageSchema = z.object({
  url: z.string().min(1),
  alt: z.string().min(1),
  width: z.int().positive(),
  height: z.int().positive(),
});

const seoSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  image: imageSchema.optional(),
  noIndex: z.boolean().default(false),
});

const entry = {
  id: z.string().min(1),
  locale: localeSchema,
  slug,
  alternates,
  seo: seoSchema.prefault({}),
};

export const authorSchema = z.object({
  ...entry,
  name: z.string().min(1),
  bio: z.string().default(''),
  avatar: imageSchema.optional(),
  sameAs: z.array(z.url()).default([]),
});

export const categorySchema = z.object({
  ...entry,
  name: z.string().min(1),
  description: z.string().default(''),
});

export const postSchema = z.object({
  ...entry,
  title: z.string().min(1),
  excerpt: z.string().min(1),
  /** Markdown; rendered without raw HTML. */
  body: z.string(),
  cover: imageSchema.optional(),
  publishedAt: z.iso.datetime({ offset: true }),
  updatedAt: z.iso.datetime({ offset: true }),
  authorSlug: slug,
  categorySlug: slug,
  tags: z.array(z.string()).default([]),
});

export const pageSchema = z.object({
  ...entry,
  title: z.string().min(1),
  body: z.string(),
  updatedAt: z.iso.datetime({ offset: true }),
});

export const siteSchema = z.object({
  locale: localeSchema,
  name: z.string().min(1),
  description: z.string().min(1),
  logo: imageSchema,
  defaultImage: imageSchema,
  twitter: z.string().startsWith('@').optional(),
  sameAs: z.array(z.url()).default([]),
});

export type Image = z.output<typeof imageSchema>;
export type Author = z.output<typeof authorSchema>;
export type Category = z.output<typeof categorySchema>;
export type Post = z.output<typeof postSchema>;
export type Page = z.output<typeof pageSchema>;
export type Site = z.output<typeof siteSchema>;
