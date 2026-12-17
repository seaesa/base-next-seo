import Link from 'next/link';

import { currentLocale } from '@/i18n/current-locale';
import { getDictionary } from '@/i18n/get-dictionary';
import { paths } from '@/lib/paths';

export default async function NotFound() {
  const locale = await currentLocale();
  const t = getDictionary(locale).notFound;
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-4 p-4">
      <h1 className="text-3xl font-bold">{t.title}</h1>
      <p>{t.body}</p>
      <Link href={paths.home(locale)}>{t.back}</Link>
    </main>
  );
}
