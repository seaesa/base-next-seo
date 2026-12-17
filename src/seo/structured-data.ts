import 'server-only';

import type {
  Article,
  BreadcrumbList,
  Organization,
  Person,
  ProfilePage,
  WebSite,
  WithContext,
} from 'schema-dts';

import type { Author, Post, Site } from '@/content/schema';
import type { Locale } from '@/i18n/locales';
import { absoluteUrl } from '@/lib/absolute-url';
import { paths } from '@/lib/paths';

const SCHEMA_ORG = 'https://schema.org';

export const websiteLd = (site: Site, locale: Locale): WithContext<WebSite> => ({
  '@context': SCHEMA_ORG,
  '@type': 'WebSite',
  name: site.name,
  description: site.description,
  url: absoluteUrl(paths.home(locale)),
  inLanguage: locale,
});

export const organizationLd = (site: Site, locale: Locale): WithContext<Organization> => ({
  '@context': SCHEMA_ORG,
  '@type': 'Organization',
  name: site.name,
  url: absoluteUrl(paths.home(locale)),
  logo: absoluteUrl(site.logo.url),
  sameAs: site.sameAs,
});

const personOf = (author: Author, locale: Locale): Exclude<Person, string> => ({
  '@type': 'Person',
  name: author.name,
  url: absoluteUrl(paths.author(locale, author.slug)),
  sameAs: author.sameAs,
});

/** An author page: Google reads the person behind the articles from `mainEntity`. */
export const profileLd = (author: Author): WithContext<ProfilePage> => ({
  '@context': SCHEMA_ORG,
  '@type': 'ProfilePage',
  mainEntity: {
    ...personOf(author, author.locale),
    ...(author.bio ? { description: author.bio } : {}),
    ...(author.avatar ? { image: absoluteUrl(author.avatar.url) } : {}),
  },
});

export const articleLd = (post: Post, author: Author, site: Site): WithContext<Article> => ({
  '@context': SCHEMA_ORG,
  '@type': 'BlogPosting',
  headline: post.title,
  description: post.excerpt,
  image: absoluteUrl((post.cover ?? site.defaultImage).url),
  datePublished: post.publishedAt,
  dateModified: post.updatedAt,
  inLanguage: post.locale,
  mainEntityOfPage: absoluteUrl(paths.post(post.locale, post.slug)),
  author: personOf(author, post.locale),
  publisher: { '@type': 'Organization', name: site.name, logo: absoluteUrl(site.logo.url) },
  keywords: post.tags.join(', '),
});

export const breadcrumbLd = (
  items: { name: string; path: string }[],
): WithContext<BreadcrumbList> => ({
  '@context': SCHEMA_ORG,
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});
