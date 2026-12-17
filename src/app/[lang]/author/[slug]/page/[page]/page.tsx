import type { Metadata } from 'next';

import { CollectionView } from '@/components/blog/collection-view';
import { collectionPageParams, findCollection } from '@/content/collections';
import { currentLocale } from '@/i18n/current-locale';
import { pageOf } from '@/lib/page-number';
import { collectionMetadata } from '@/seo/collection-metadata';

type Props = PageProps<'/[lang]/author/[slug]/page/[page]'>;

export async function generateStaticParams() {
  return collectionPageParams('author', await currentLocale());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = await findCollection('author', await currentLocale(), (await params).slug);
  return collectionMetadata(collection, pageOf((await params).page));
}

export default function AuthorPagedPage({ params }: Props) {
  return <CollectionView kind="author" params={params} />;
}
