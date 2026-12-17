import { notFound } from 'next/navigation';

import { FIRST_NUMBERED_PAGE } from '@/lib/paths';

/** A `/page/N` segment: `1`, `02` or `x` are not pages (page one lives at the bare path), so 404. */
export const pageOf = (raw: string): number => {
  const page = Number(raw);
  if (!Number.isInteger(page) || page < FIRST_NUMBERED_PAGE || String(page) !== raw) notFound();
  return page;
};

export const pageCountOf = (total: number, pageSize: number): number =>
  Math.max(1, Math.ceil(total / pageSize));

/** The numbered pages (2…count) of a list, for generateStaticParams. */
export const numberedPages = (count: number): string[] =>
  Array.from({ length: Math.max(0, count - 1) }, (_, index) => String(index + FIRST_NUMBERED_PAGE));
