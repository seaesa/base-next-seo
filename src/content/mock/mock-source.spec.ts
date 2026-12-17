import { describe, expect, it } from 'vitest';

import { LOCALES } from '@/i18n/locales';

import { mockSource } from './mock-source';

describe('mockSource', () => {
  it.each(LOCALES)('parses every %s entry and links each translation back', async (locale) => {
    const { posts, pages } = await mockSource.everything(locale);
    expect(posts.length).toBeGreaterThan(0);
    for (const entry of [...posts, ...pages]) {
      for (const [other, slug] of Object.entries(entry.alternates)) {
        const target = await mockSource.everything(other as typeof locale);
        const twin = [...target.posts, ...target.pages].find((item) => item.slug === slug);
        expect(twin?.alternates[locale]).toBe(entry.slug);
      }
    }
  });

  it('pages posts newest first and filters by category', async () => {
    const all = await mockSource.posts('vi', { page: 1, pageSize: 1 }, false);
    expect(all.total).toBe(2);
    expect(all.items[0]?.slug).toBe('isr-va-cache');
    const none = await mockSource.posts(
      'vi',
      { page: 1, pageSize: 10, categorySlug: 'khong-co' },
      false,
    );
    expect(none).toEqual({ items: [], total: 0 });
  });
});
