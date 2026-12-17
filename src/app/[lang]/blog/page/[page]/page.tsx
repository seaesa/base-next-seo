import type { Metadata } from 'next';

import { PostList } from '@/components/blog/post-list';
import { getPosts, getSite, POSTS_PER_PAGE } from '@/content/content';
import { currentLocale } from '@/i18n/current-locale';
import { fill, getDictionary } from '@/i18n/get-dictionary';
import { numberedPages, pageCountOf, pageOf } from '@/lib/page-number';
import { paths } from '@/lib/paths';
import { buildMetadata } from '@/seo/build-metadata';
import { everyLanguage } from '@/seo/languages';

export async function generateStaticParams() {
  const { total } = await getPosts(await currentLocale(), { page: 1, pageSize: 1 });
  const pages = numberedPages(pageCountOf(total, POSTS_PER_PAGE)).map((page) => ({ page }));
  // Cache Components needs one value to build the shell; an out-of-range page is a 404 anyway.
  return pages.length > 0 ? pages : [{ page: '2' }];
}

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/blog/page/[page]'>): Promise<Metadata> {
  const locale = await currentLocale();
  const page = pageOf((await params).page);
  const t = getDictionary(locale);
  return buildMetadata({
    site: await getSite(locale),
    locale,
    path: paths.blog(locale, page),
    languages: everyLanguage((other) => paths.blog(other, page)),
    title: fill(t.pagination.pageTitle, { title: t.blog.title, page }),
    description: t.blog.description,
  });
}

async function PagedList({ params }: Pick<PageProps<'/[lang]/blog/page/[page]'>, 'params'>) {
  const locale = await currentLocale();
  const page = pageOf((await params).page);
  return (
    <PostList
      locale={locale}
      page={page}
      heading={getDictionary(locale).blog.title}
      query={{}}
      hrefOf={(next) => paths.blog(locale, next)}
      languages={everyLanguage((other) => paths.blog(other, page))}
    />
  );
}

export default function BlogPagedPage({ params }: PageProps<'/[lang]/blog/page/[page]'>) {
  return <PagedList params={params} />;
}
