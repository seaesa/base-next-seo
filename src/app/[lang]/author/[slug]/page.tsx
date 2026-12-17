import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PostCollection } from '@/components/blog/post-collection';
import { getAuthor, getEverything, getSite } from '@/content/content';
import { currentLocale } from '@/i18n/current-locale';
import { paths } from '@/lib/paths';
import { buildMetadata } from '@/seo/build-metadata';
import { languagesOf } from '@/seo/languages';

type Props = PageProps<'/[lang]/author/[slug]'>;

export async function generateStaticParams() {
  const { authors } = await getEverything(await currentLocale());
  return authors.map((author) => ({ slug: author.slug }));
}

async function loadAuthor(params: Props['params']) {
  const locale = await currentLocale();
  const author = await getAuthor(locale, (await params).slug);
  if (!author) notFound();
  return { locale, author };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, author } = await loadAuthor(params);
  return buildMetadata({
    site: await getSite(locale),
    locale,
    path: paths.author(locale, author.slug),
    languages: languagesOf(author, paths.author),
    title: author.seo.title ?? author.name,
    description: author.seo.description ?? (author.bio || author.name),
    image: author.seo.image,
    noIndex: author.seo.noIndex,
  });
}

async function AuthorView({ params }: Pick<Props, 'params'>) {
  const { locale, author } = await loadAuthor(params);
  return (
    <PostCollection
      locale={locale}
      heading={author.name}
      intro={author.bio}
      query={{ authorSlug: author.slug }}
      languages={languagesOf(author, paths.author)}
    />
  );
}

export default function AuthorPage({ params }: Props) {
  return <AuthorView params={params} />;
}
