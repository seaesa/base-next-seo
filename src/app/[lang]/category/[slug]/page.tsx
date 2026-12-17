import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { PostCollection } from '@/components/blog/post-collection';
import { getCategory, getEverything, getSite } from '@/content/content';
import { currentLocale } from '@/i18n/current-locale';
import { paths } from '@/lib/paths';
import { buildMetadata } from '@/seo/build-metadata';
import { languagesOf } from '@/seo/languages';

type Props = PageProps<'/[lang]/category/[slug]'>;

export async function generateStaticParams() {
  const { categories } = await getEverything(await currentLocale());
  return categories.map((category) => ({ slug: category.slug }));
}

async function loadCategory(params: Props['params']) {
  const locale = await currentLocale();
  const category = await getCategory(locale, (await params).slug);
  if (!category) notFound();
  return { locale, category };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, category } = await loadCategory(params);
  return buildMetadata({
    site: await getSite(locale),
    locale,
    path: paths.category(locale, category.slug),
    languages: languagesOf(category, paths.category),
    title: category.seo.title ?? category.name,
    description: category.seo.description ?? (category.description || category.name),
    image: category.seo.image,
    noIndex: category.seo.noIndex,
  });
}

async function CategoryView({ params }: Pick<Props, 'params'>) {
  const { locale, category } = await loadCategory(params);
  return (
    <PostCollection
      locale={locale}
      heading={category.name}
      intro={category.description}
      query={{ categorySlug: category.slug }}
      languages={languagesOf(category, paths.category)}
    />
  );
}

export default function CategoryPage({ params }: Props) {
  return <CategoryView params={params} />;
}
