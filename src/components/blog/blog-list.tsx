import { notFound } from 'next/navigation';

import { Pagination } from '@/components/content/pagination';
import { PostCard } from '@/components/content/post-card';
import { PageShell } from '@/components/layout/page-shell';
import { getPosts, POSTS_PER_PAGE } from '@/content/content';
import { getDictionary } from '@/i18n/get-dictionary';
import type { Locale } from '@/i18n/locales';
import { paths } from '@/lib/paths';
import { everyLanguage } from '@/seo/languages';

/** One page of the blog index; a page past the end is a 404, never an empty 200. */
export async function BlogList({ locale, page }: { locale: Locale; page: number }) {
  const t = getDictionary(locale);
  const { items, total } = await getPosts(locale, { page, pageSize: POSTS_PER_PAGE });
  const pageCount = Math.max(1, Math.ceil(total / POSTS_PER_PAGE));
  if (page > pageCount) notFound();
  return (
    <PageShell languages={everyLanguage((other) => paths.blog(other, page))}>
      <h1 className="mb-8 text-3xl font-bold">{t.blog.title}</h1>
      {items.length === 0 ? <p>{t.blog.empty}</p> : null}
      <div className="flex flex-col gap-10">
        {items.map((post, index) => (
          <PostCard key={post.id} post={post} isPriority={index === 0} />
        ))}
      </div>
      <Pagination
        page={page}
        pageCount={pageCount}
        hrefOf={(next) => paths.blog(locale, next)}
        t={t.pagination}
      />
    </PageShell>
  );
}
