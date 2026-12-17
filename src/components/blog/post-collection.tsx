import { PostCard } from '@/components/content/post-card';
import { PageShell } from '@/components/layout/page-shell';
import { getPosts } from '@/content/content';
import type { PostQuery } from '@/content/content-source';
import type { Locale } from '@/i18n/locales';

/** Every post of a category or an author under its heading. */
export async function PostCollection({
  locale,
  heading,
  intro,
  query,
  languages,
}: {
  locale: Locale;
  heading: string;
  intro: string;
  query: Omit<PostQuery, 'page' | 'pageSize'>;
  languages: Partial<Record<Locale, string>>;
}) {
  // shortcut: one page of up to 100 posts, add Pagination here when a collection grows past that.
  const { items } = await getPosts(locale, { ...query, page: 1, pageSize: 100 });
  return (
    <PageShell languages={languages}>
      <h1 className="mb-4 text-3xl font-bold">{heading}</h1>
      {intro ? <p className="mb-8">{intro}</p> : null}
      <div className="flex flex-col gap-10">
        {items.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </PageShell>
  );
}
