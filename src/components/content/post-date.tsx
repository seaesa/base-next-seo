import type { Locale } from '@/i18n/locales';
import { formatDate } from '@/lib/format-date';

/** A machine-readable `<time>`: Google reads `datetime`, readers see the local format. */
export function PostDate({ locale, value }: { locale: Locale; value: string }) {
  return (
    <time dateTime={value} className="text-sm text-muted-foreground">
      {formatDate(locale, value)}
    </time>
  );
}
