import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = { robots: { index: false } };

/** Any deeper unknown path gets the localised 404 from `[lang]/not-found.tsx`. */
export default function MissingPage() {
  notFound();
}
