import { describe, expect, it } from 'vitest';

import { mockSource } from '@/content/mock/mock-source';
import { paths } from '@/lib/paths';

import { buildMetadata } from './build-metadata';
import { languagesOf } from './languages';

describe('buildMetadata', () => {
  it('makes canonical, hreflang and x-default absolute from the entry translations', async () => {
    const site = await mockSource.site('en', false);
    const post = await mockSource.post('en', 'seo-with-nextjs', false);
    if (!post) throw new Error('fixture post missing');
    const metadata = buildMetadata({
      site,
      locale: 'en',
      path: paths.post('en', post.slug),
      languages: languagesOf(post, paths.post),
      title: post.title,
      description: post.excerpt,
    });
    expect(metadata.alternates?.canonical).toBe('https://example.com/en/blog/seo-with-nextjs');
    expect(metadata.alternates?.languages).toEqual({
      en: 'https://example.com/en/blog/seo-with-nextjs',
      vi: 'https://example.com/blog/toi-uu-seo-voi-nextjs',
      'x-default': 'https://example.com/blog/toi-uu-seo-voi-nextjs',
    });
    expect(metadata.robots).toEqual({ index: true, follow: true });
  });

  it('keeps a noindex page out of the index but lets crawlers follow its links', async () => {
    const site = await mockSource.site('vi', false);
    const metadata = buildMetadata({
      site,
      locale: 'vi',
      path: '/',
      languages: {},
      title: 't',
      description: 'd',
      noIndex: true,
    });
    expect(metadata.robots).toEqual({ index: false, follow: true });
    expect(metadata.alternates?.languages).toEqual({});
  });
});

describe('everyLanguage', () => {
  it('lists a page that exists in every locale', async () => {
    const { everyLanguage } = await import('./languages');
    expect(everyLanguage(paths.home)).toEqual({ vi: '/', en: '/en' });
  });
});
