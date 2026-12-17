import type { Metadata } from 'next';

import { PostCard } from '@/components/content/post-card';
import { PageShell } from '@/components/layout/page-shell';
import { getPosts, getSite, POSTS_PER_PAGE } from '@/content/content';
import { currentLocale } from '@/i18n/current-locale';
import { paths } from '@/lib/paths';
import { buildMetadata } from '@/seo/build-metadata';
import { JsonLd } from '@/seo/json-ld';
import { everyLanguage } from '@/seo/languages';
import { organizationLd, websiteLd } from '@/seo/structured-data';

const languages = everyLanguage(paths.home);

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale();
  const site = await getSite(locale);
  return {
    ...buildMetadata({
      site,
      locale,
      path: paths.home(locale),
      languages,
      title: site.name,
      description: site.description,
    }),
    title: { absolute: site.name },
  };
}

export default async function HomePage() {
  const locale = await currentLocale();
  const [site, latest] = await Promise.all([
    getSite(locale),
    getPosts(locale, { page: 1, pageSize: POSTS_PER_PAGE }),
  ]);
  return (
    <PageShell languages={languages}>
      <JsonLd data={[websiteLd(site, locale), organizationLd(site, locale)]} />
      <h1 className="mb-6 text-3xl font-bold">{site.name}</h1>
      <p className="mb-8">{site.description}</p>
      <div className="flex flex-col gap-10">
        {latest.items.map((post, index) => (
          <PostCard key={post.id} post={post} isPriority={index === 0} />
        ))}
      </div>
    </PageShell>
  );
}
