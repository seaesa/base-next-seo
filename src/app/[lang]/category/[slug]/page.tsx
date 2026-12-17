import type { Metadata } from 'next';

import { CollectionView } from '@/components/blog/collection-view';
import { collectionParams, findCollection } from '@/content/collections';
import { currentLocale } from '@/i18n/current-locale';
import { collectionMetadata } from '@/seo/collection-metadata';

type Props = PageProps<'/[lang]/category/[slug]'>;

export async function generateStaticParams() {
  return collectionParams('category', await currentLocale());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = await findCollection('category', await currentLocale(), (await params).slug);
  return collectionMetadata(collection, 1);
}

export default function CategoryPage({ params }: Props) {
  return <CollectionView kind="category" params={params} />;
}
