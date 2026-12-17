import type { Thing, WithContext } from 'schema-dts';

/**
 * Structured data for Google rich results. `<` is escaped so CMS text cannot close the script
 * tag (the escaping the Next JSON-LD guide recommends).
 */
export function JsonLd({ data }: { data: WithContext<Thing> | WithContext<Thing>[] }) {
  return (
    // oxlint-disable-next-line react/forbid-elements -- the one place JSON-LD is written; Next has no component for it
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replaceAll('<', String.raw`\u003c`) }}
    />
  );
}
