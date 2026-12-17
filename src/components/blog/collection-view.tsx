import { PostList } from '@/components/blog/post-list';
import { type CollectionKind, collectionPath, findCollection } from '@/content/collections';
import { currentLocale } from '@/i18n/current-locale';
import type { Locale } from '@/i18n/locales';
import { pageOf } from '@/lib/page-number';
import { JsonLd } from '@/seo/json-ld';
import { languagesOf } from '@/seo/languages';
import { profileLd } from '@/seo/structured-data';

/** A category or author page, page one or a numbered page. */
export async function CollectionView({
  kind,
  params,
}: {
  kind: CollectionKind;
  params: Promise<{ slug: string; page?: string }>;
}) {
  const { slug, page: raw } = await params;
  const locale = await currentLocale();
  const collection = await findCollection(kind, locale, slug);
  const page = raw === undefined ? 1 : pageOf(raw);
  const pathOf = collectionPath(kind);
  return (
    <PostList
      locale={locale}
      page={page}
      heading={collection.heading}
      intro={collection.intro}
      query={collection.query}
      hrefOf={(next) => pathOf(locale, collection.entry.slug, next)}
      languages={languagesOf(collection.entry, (other: Locale, otherSlug: string) =>
        pathOf(other, otherSlug, page),
      )}
    >
      {collection.kind === 'author' ? <JsonLd data={profileLd(collection.entry)} /> : null}
    </PostList>
  );
}
