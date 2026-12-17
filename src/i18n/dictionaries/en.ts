import type { Dictionary } from './vi';

export const en: Dictionary = {
  site: { skipToContent: 'Skip to content' },
  nav: { home: 'Home', blog: 'Articles', language: 'Language' },
  blog: {
    title: 'Articles',
    description:
      'All the latest articles on SEO, performance and building fast, easy-to-find websites.',
    readMore: 'Read more',
    by: 'Author',
    in: 'Category',
    published: 'Published',
    updated: 'Updated',
    empty: 'No articles yet.',
  },
  pagination: {
    label: 'Pagination',
    previous: 'Previous page',
    next: 'Next page',
    pageTitle: '{title} — page {page}',
  },
  breadcrumb: { label: 'Breadcrumb' },
  notFound: {
    title: 'Page not found',
    body: 'The page you are looking for does not exist.',
    back: 'Back home',
  },
};
