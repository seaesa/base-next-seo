import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BlogList } from '@/components/blog/blog-list';
import { getPosts, getSite, POSTS_PER_PAGE } from '@/content/content';
import { currentLocale } from '@/i18n/current-locale';
import { fill, getDictionary } from '@/i18n/get-dictionary';
import { paths } from '@/lib/paths';
import { buildMetadata } from '@/seo/build-metadata';
import { everyLanguage } from '@/seo/languages';

const FIRST_PAGED = 2;

/** `/blog/page/1` is not a page: page one lives at `/blog`, so this route starts at 2. */
const pageOf = (raw: string): number => {
  const page = Number(raw);
  if (!Number.isInteger(page) || page < FIRST_PAGED || String(page) !== raw) notFound();
  return page;
};

export async function generateStaticParams() {
  const { total } = await getPosts(await currentLocale(), { page: 1, pageSize: POSTS_PER_PAGE });
  const pageCount = Math.ceil(total / POSTS_PER_PAGE);
  const pages = Array.from({ length: Math.max(0, pageCount - 1) }, (_, index) => ({
    page: String(index + FIRST_PAGED),
  }));
  // Cache Components needs one value to build the shell; an out-of-range page is a 404 anyway.
  return pages.length > 0 ? pages : [{ page: String(FIRST_PAGED) }];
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
    title: fill(t.blog.pageTitle, { page }),
    description: t.blog.description,
  });
}

async function PagedList({ params }: Pick<PageProps<'/[lang]/blog/page/[page]'>, 'params'>) {
  return <BlogList locale={await currentLocale()} page={pageOf((await params).page)} />;
}

export default function BlogPagedPage({ params }: PageProps<'/[lang]/blog/page/[page]'>) {
  return <PagedList params={params} />;
}
