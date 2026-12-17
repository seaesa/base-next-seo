import { describe, expect, it } from 'vitest';

import { mockSource } from '@/content/mock/mock-source';

import { articleLd, breadcrumbLd, organizationLd, profileLd, websiteLd } from './structured-data';

describe('structured data', () => {
  it('describes a post as a BlogPosting with absolute URLs Google can fetch', async () => {
    const site = await mockSource.site('vi', false);
    const post = await mockSource.post('vi', 'toi-uu-seo-voi-nextjs', false);
    const author = await mockSource.author('vi', 'nguyen-an', false);
    if (!post || !author) throw new Error('fixture missing');
    const ld = articleLd(post, author, site);
    expect(ld).toMatchObject({
      '@type': 'BlogPosting',
      inLanguage: 'vi',
      mainEntityOfPage: 'https://example.com/blog/toi-uu-seo-voi-nextjs',
      author: { url: 'https://example.com/author/nguyen-an' },
    });
    expect(ld.image).toEqual(expect.stringMatching(/^https:\/\/example\.com\//));
    expect(websiteLd(site, 'en')).toMatchObject({
      '@type': 'WebSite',
      url: 'https://example.com/en',
    });
    expect(organizationLd(site, 'vi')).toMatchObject({
      '@type': 'Organization',
      url: 'https://example.com',
    });
  });

  it('describes an author page as a ProfilePage about the person', async () => {
    const author = await mockSource.author('vi', 'nguyen-an', false);
    if (!author) throw new Error('fixture missing');
    expect(profileLd(author)).toMatchObject({
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: author.name,
        url: 'https://example.com/author/nguyen-an',
      },
    });
  });

  it('numbers breadcrumb items from 1', () => {
    const ld = breadcrumbLd([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ]);
    expect(ld.itemListElement).toEqual([
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://example.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://example.com/blog' },
    ]);
  });
});
