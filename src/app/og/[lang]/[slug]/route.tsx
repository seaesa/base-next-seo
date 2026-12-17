import { cacheLife, cacheTag } from 'next/cache';
import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';

import { CONTENT_TAG, getPost, getSite } from '@/content/content';
import { isLocale, type Locale } from '@/i18n/locales';

const SIZE = { width: 1200, height: 630 };
const TITLE_PX = 64;
const SITE_PX = 32;
const PAD_PX = 80;

/**
 * The share image of a post that has no `seo.image`: its title on the site colours.
 * shortcut: the default Satori font (Vietnamese renders, one weight only), add `fonts` for brand type.
 */
async function render(lang: Locale, slug: string): Promise<ArrayBuffer | null> {
  'use cache';
  cacheLife('max');
  cacheTag(CONTENT_TAG);
  const [site, post] = await Promise.all([getSite(lang), getPost(lang, slug)]);
  if (!post) return null;
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: PAD_PX,
        // oxlint-disable-next-line repo/no-raw-color -- ImageResponse renders outside the page CSS, so tokens cannot reach it
        background: '#0f172a',
        // oxlint-disable-next-line repo/no-raw-color -- same as above
        color: '#f8fafc',
      }}
    >
      <div style={{ fontSize: TITLE_PX }}>{post.title}</div>
      <div style={{ fontSize: SITE_PX }}>{site.name}</div>
    </div>,
    SIZE,
  ).arrayBuffer();
}

export async function GET(_request: Request, { params }: RouteContext<'/og/[lang]/[slug]'>) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const png = await render(lang, slug);
  if (!png) notFound();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
}
