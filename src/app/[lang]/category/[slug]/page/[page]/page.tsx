import type { Metadata } from 'next';

import { CollectionView } from '@/components/blog/collection-view';
import { collectionPageParams, findCollection } from '@/content/collections';
import { currentLocale } from '@/i18n/current-locale';
import { pageOf } from '@/lib/page-number';
import { collectionMetadata } from '@/seo/collection-metadata';

type Props = PageProps<'/[lang]/category/[slug]/page/[page]'>;

export async function generateStaticParams() {
  return collectionPageParams('category', await currentLocale());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = await findCollection('category', await currentLocale(), (await params).slug);
  return collectionMetadata(collection, pageOf((await params).page));
}

export default function CategoryPagedPage({ params }: Props) {
  return <CollectionView kind="category" params={params} />;
}
