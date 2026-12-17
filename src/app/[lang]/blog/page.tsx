import type { Metadata } from 'next';

import { PostList } from '@/components/blog/post-list';
import { getSite } from '@/content/content';
import { currentLocale } from '@/i18n/current-locale';
import { getDictionary } from '@/i18n/get-dictionary';
import { paths } from '@/lib/paths';
import { buildMetadata } from '@/seo/build-metadata';
import { everyLanguage } from '@/seo/languages';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await currentLocale();
  const t = getDictionary(locale);
  return buildMetadata({
    site: await getSite(locale),
    locale,
    path: paths.blog(locale),
    languages: everyLanguage((other) => paths.blog(other)),
    title: t.blog.title,
    description: t.blog.description,
  });
}

export default async function BlogPage() {
  const locale = await currentLocale();
  return (
    <PostList
      locale={locale}
      page={1}
      heading={getDictionary(locale).blog.title}
      query={{}}
      hrefOf={(page) => paths.blog(locale, page)}
      languages={everyLanguage((other) => paths.blog(other))}
    />
  );
}
