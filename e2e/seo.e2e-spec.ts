import { expect, type APIRequestContext, test } from '@playwright/test';

const TITLE_MAX = 70;
const DESCRIPTION_MIN = 50;
const DESCRIPTION_MAX = 160;

/** Every page URL the sitemap lists: the crawl Google does, done before it does. */
async function sitemapUrls(request: APIRequestContext): Promise<string[]> {
  const xml = await (await request.get('/sitemap.xml')).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url ?? '');
}

test('robots.txt points to the sitemap and the sitemap is not empty', async ({
  request,
  baseURL,
}) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${baseURL}/sitemap.xml`);
  expect((await sitemapUrls(request)).length).toBeGreaterThan(0);
});

test('every sitemap page is indexable, self-canonical, translated both ways and well described', async ({
  page,
  request,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  for (const url of await sitemapUrls(request)) {
    await test.step(url, async () => {
      const response = await page.goto(url);
      expect(response?.status(), 'status').toBe(200);
      const head = page.locator('head');

      await expect(page.locator('h1'), 'exactly one h1').toHaveCount(1);
      const title = await page.title();
      expect.soft(title.length, 'title length').toBeGreaterThan(0);
      expect.soft(title.length, 'title length').toBeLessThanOrEqual(TITLE_MAX);
      const description =
        (await head.locator('meta[name="description"]').getAttribute('content')) ?? '';
      expect.soft(description.length, 'description length').toBeGreaterThanOrEqual(DESCRIPTION_MIN);
      expect.soft(description.length, 'description length').toBeLessThanOrEqual(DESCRIPTION_MAX);

      await expect(head.locator('link[rel="canonical"]')).toHaveAttribute('href', url);
      await expect(head.locator('meta[name="robots"]')).toHaveAttribute('content', /^index/);
      await expect(head.locator('meta[property="og:image"]').first()).toHaveAttribute(
        'content',
        /^https?:\/\//,
      );
      const pageLang = String(await page.locator('html').getAttribute('lang'));
      expect(pageLang).toMatch(/^[a-z]{2}$/);

      // hreflang: lists this page, and each translation links back to it.
      const alternates = await head
        .locator('link[rel="alternate"][hreflang]')
        .evaluateAll((links) =>
          links.map((link) => [link.getAttribute('hreflang'), link.getAttribute('href')]),
        );
      expect(alternates.map(([, href]) => href)).toContain(url);
      for (const [lang, href] of alternates) {
        if (lang === 'x-default' || !href || href === url) continue;
        const twin = await (await request.get(href)).text();
        const back = [...twin.matchAll(/hreflang="([\w-]+)" href="([^"]+)"/gi)].map(
          ([, l, h]) => `${l} ${h}`,
        );
        expect(back, `${href} links back`).toContain(`${pageLang} ${url}`);
      }

      for (const json of await page
        .locator('script[type="application/ld+json"]')
        .allTextContents()) {
        expect(() => JSON.parse(json) as unknown, 'JSON-LD parses').not.toThrow();
      }
      await expect(page.locator('img:not([alt])'), 'every image has alt').toHaveCount(0);
    });
  }
  expect(errors, 'console errors').toEqual([]);
});

test('each page has one URL: /vi redirects permanently, unknown paths are real 404s', async ({
  request,
}) => {
  const redirect = await request.get('/vi/blog', { maxRedirects: 0 });
  expect(redirect.status()).toBe(308);
  expect(redirect.headers().location).toBe('/blog');
  for (const path of [
    '/blog/khong-co-bai-nay',
    '/en/blog/missing',
    '/category/missing',
    '/a/b/c',
    '/blog/page/1',
  ]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test('feeds and OG images are served with the right type', async ({ request }) => {
  for (const path of ['/feed.xml', '/en/feed.xml']) {
    const response = await request.get(path);
    expect(response.headers()['content-type']).toContain('application/rss+xml');
    expect(await response.text()).toContain('<item>');
  }
  const og = await request.get('/og/vi/toi-uu-seo-voi-nextjs');
  expect(og.headers()['content-type']).toBe('image/png');
});

test('the revalidate and draft endpoints refuse a wrong secret', async ({ request }) => {
  expect((await request.post('/api/revalidate')).status()).toBe(401);
  expect((await request.get('/api/draft?secret=wrong&path=/')).status()).toBe(401);
});
