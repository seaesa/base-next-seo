import Link from 'next/link';

import { JsonLd } from '@/seo/json-ld';
import { breadcrumbLd } from '@/seo/structured-data';

/** Visible breadcrumb and its BreadcrumbList structured data, from one list so they never drift. */
export function Breadcrumb({
  label,
  items,
}: {
  label: string;
  items: { name: string; path: string }[];
}) {
  return (
    <nav aria-label={label} className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap gap-2">
        {items.map((item, index) => (
          <li key={item.path}>
            {index === items.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link href={item.path}>{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbLd(items)} />
    </nav>
  );
}
