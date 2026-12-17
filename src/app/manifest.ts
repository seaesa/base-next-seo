import type { MetadataRoute } from 'next';

import { getSite } from '@/content/content';
import { DEFAULT_LOCALE } from '@/i18n/locales';

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const site = await getSite(DEFAULT_LOCALE);
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: '/',
    display: 'standalone',
    icons: [
      { src: site.logo.url, sizes: `${site.logo.width}x${site.logo.height}`, type: 'image/png' },
    ],
  };
}
