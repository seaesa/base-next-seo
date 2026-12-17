import { Feed } from 'feed';
import { cacheLife, cacheTag } from 'next/cache';
import { notFound } from 'next/navigation';

import { CONTENT_TAG, getEverything, getSite } from '@/content/content';
import { isLocale, type Locale } from '@/i18n/locales';
import { absoluteUrl } from '@/lib/absolute-url';
import { paths } from '@/lib/paths';

const FEED_SIZE = 50;

/** RSS 2.0 per locale (`/feed.xml`, `/en/feed.xml`), linked from every page's `<head>`. */
async function rss(lang: Locale): Promise<string> {
  'use cache';
  cacheLife('max');
  cacheTag(CONTENT_TAG);
  const [site, { posts }] = await Promise.all([getSite(lang), getEverything(lang)]);
  const home = absoluteUrl(paths.home(lang));
  const feed = new Feed({
    title: site.name,
    description: site.description,
    id: home,
    link: home,
    language: lang,
    image: absoluteUrl(site.logo.url),
    copyright: site.name,
    feedLinks: { rss: absoluteUrl(paths.feed(lang)) },
  });
  for (const post of posts.filter((item) => !item.seo.noIndex).slice(0, FEED_SIZE)) {
    const url = absoluteUrl(paths.post(lang, post.slug));
    feed.addItem({
      title: post.title,
      id: url,
      link: url,
      description: post.excerpt,
      date: new Date(post.publishedAt),
    });
  }
  return feed.rss2();
}

export async function GET(_request: Request, { params }: RouteContext<'/[lang]/feed.xml'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return new Response(await rss(lang), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
