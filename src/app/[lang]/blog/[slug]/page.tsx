import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Breadcrumb } from '@/components/content/breadcrumb';
import { Markdown } from '@/components/content/markdown';
import { PostDate } from '@/components/content/post-date';
import { PageShell } from '@/components/layout/page-shell';
import { getAuthor, getCategory, getEverything, getPost, getSite } from '@/content/content';
import { currentLocale } from '@/i18n/current-locale';
import { getDictionary } from '@/i18n/get-dictionary';
import { paths } from '@/lib/paths';
import { buildMetadata } from '@/seo/build-metadata';
import { JsonLd } from '@/seo/json-ld';
import { languagesOf } from '@/seo/languages';
import { articleLd } from '@/seo/structured-data';

type Props = PageProps<'/[lang]/blog/[slug]'>;

/** Prerender every post the CMS lists today; a post published later renders on first visit (ISR). */
export async function generateStaticParams() {
  const { posts } = await getEverything(await currentLocale());
  return posts.map((post) => ({ slug: post.slug }));
}

async function loadPost(params: Props['params']) {
  const locale = await currentLocale();
  const post = await getPost(locale, (await params).slug);
  if (!post) notFound();
  return { locale, post };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, post } = await loadPost(params);
  const [site, author] = await Promise.all([getSite(locale), getAuthor(locale, post.authorSlug)]);
  return buildMetadata({
    site,
    locale,
    path: paths.post(locale, post.slug),
    languages: languagesOf(post, paths.post),
    title: post.seo.title ?? post.title,
    description: post.seo.description ?? post.excerpt,
    image: post.seo.image ?? {
      url: paths.ogImage(locale, post.slug),
      alt: post.title,
      width: 1200,
      height: 630,
    },
    noIndex: post.seo.noIndex,
    article: {
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: author ? [author.name] : [],
      tags: post.tags,
    },
  });
}

async function PostView({ params }: Pick<Props, 'params'>) {
  const { locale, post } = await loadPost(params);
  const t = getDictionary(locale);
  const [site, author, category] = await Promise.all([
    getSite(locale),
    getAuthor(locale, post.authorSlug),
    getCategory(locale, post.categorySlug),
  ]);
  return (
    <PageShell languages={languagesOf(post, paths.post)}>
      <Breadcrumb
        label={t.breadcrumb.label}
        items={[
          { name: t.nav.home, path: paths.home(locale) },
          { name: t.blog.title, path: paths.blog(locale) },
          { name: post.title, path: paths.post(locale, post.slug) },
        ]}
      />
      <article className="mt-4 flex flex-col gap-4">
        <h1 className="text-3xl font-bold">{post.title}</h1>
        <p className="text-sm text-muted-foreground">
          <PostDate locale={locale} value={post.publishedAt} />
          {author ? (
            <>
              {' · '}
              <Link href={paths.author(locale, author.slug)} rel="author">
                {author.name}
              </Link>
            </>
          ) : null}
          {category ? (
            <>
              {' · '}
              <Link href={paths.category(locale, category.slug)}>{category.name}</Link>
            </>
          ) : null}
        </p>
        {post.cover ? (
          <Image
            src={post.cover.url}
            alt={post.cover.alt}
            width={post.cover.width}
            height={post.cover.height}
            sizes="(min-width: 768px) 768px, 100vw"
            loading="eager"
            fetchPriority="high"
          />
        ) : null}
        <Markdown source={post.body} />
      </article>
      {author ? <JsonLd data={articleLd(post, author, site)} /> : null}
    </PageShell>
  );
}

export default function PostPage({ params }: Props) {
  return <PostView params={params} />;
}
