import { notFound } from 'next/navigation';

import { Pagination } from '@/components/content/pagination';
import { PostCard } from '@/components/content/post-card';
import { PageShell } from '@/components/layout/page-shell';
import { getPosts, POSTS_PER_PAGE } from '@/content/content';
import type { PostQuery } from '@/content/content-source';
import { getDictionary } from '@/i18n/get-dictionary';
import type { Locale } from '@/i18n/locales';
import { pageCountOf } from '@/lib/page-number';

/** One page of posts (the blog, a category, an author); a page past the end is a 404, never an empty 200. */
export async function PostList({
  locale,
  page,
  heading,
  intro,
  query,
  hrefOf,
  languages,
  children,
}: {
  locale: Locale;
  page: number;
  heading: string;
  intro?: string;
  query: Omit<PostQuery, 'page' | 'pageSize'>;
  hrefOf: (page: number) => string;
  languages: Partial<Record<Locale, string>>;
  children?: React.ReactNode;
}) {
  const t = getDictionary(locale);
  const { items, total } = await getPosts(locale, { ...query, page, pageSize: POSTS_PER_PAGE });
  const pageCount = pageCountOf(total, POSTS_PER_PAGE);
  if (page > pageCount) notFound();
  return (
    <PageShell languages={languages}>
      {children}
      <h1 className="mb-4 text-3xl font-bold">{heading}</h1>
      {intro ? <p className="mb-8">{intro}</p> : null}
      {items.length === 0 ? <p>{t.blog.empty}</p> : null}
      <div className="flex flex-col gap-10">
        {items.map((post, index) => (
          <PostCard key={post.id} post={post} isPriority={index === 0} />
        ))}
      </div>
      <Pagination page={page} pageCount={pageCount} hrefOf={hrefOf} t={t.pagination} />
    </PageShell>
  );
}
