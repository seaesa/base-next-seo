import Link from 'next/link';

import type { Dictionary } from '@/i18n/dictionaries/vi';

/** Crawlable previous/next links (plain hrefs, no JS), which is how Google walks paged lists. */
export function Pagination({
  page,
  pageCount,
  hrefOf,
  t,
}: {
  page: number;
  pageCount: number;
  hrefOf: (page: number) => string;
  t: Dictionary['pagination'];
}) {
  if (pageCount < 2) return null;
  return (
    <nav aria-label={t.label} className="flex justify-between py-6">
      {page > 1 ? (
        <Link href={hrefOf(page - 1)} rel="prev">
          {t.previous}
        </Link>
      ) : (
        <span />
      )}
      {page < pageCount ? (
        <Link href={hrefOf(page + 1)} rel="next">
          {t.next}
        </Link>
      ) : null}
    </nav>
  );
}
