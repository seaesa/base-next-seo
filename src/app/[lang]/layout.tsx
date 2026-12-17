import type { Metadata, Viewport } from 'next';

import { getSite } from '@/content/content';
import { currentLocale } from '@/i18n/current-locale';
import { LOCALES } from '@/i18n/locales';
import { env } from '@/lib/env';
import '@/styles/globals.css';

export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite(await currentLocale());
  return {
    metadataBase: new URL(env.SITE_URL),
    title: { default: site.name, template: `%s | ${site.name}` },
    description: site.description,
    applicationName: site.name,
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
};

export default async function RootLayout({ children }: LayoutProps<'/[lang]'>) {
  return (
    <html lang={await currentLocale()}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
