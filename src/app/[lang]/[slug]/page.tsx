import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Markdown } from '@/components/content/markdown';
import { PageShell } from '@/components/layout/page-shell';
import { getEverything, getPage, getSite } from '@/content/content';
import { currentLocale } from '@/i18n/current-locale';
import { paths } from '@/lib/paths';
import { buildMetadata } from '@/seo/build-metadata';
import { languagesOf } from '@/seo/languages';

type Props = PageProps<'/[lang]/[slug]'>;

/** Pages the CMS owns (about, contact…), one level under the locale root. */
export async function generateStaticParams() {
  const { pages } = await getEverything(await currentLocale());
  return pages.map((page) => ({ slug: page.slug }));
}

async function loadPage(params: Props['params']) {
  const locale = await currentLocale();
  const page = await getPage(locale, (await params).slug);
  if (!page) notFound();
  return { locale, page };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, page } = await loadPage(params);
  return buildMetadata({
    site: await getSite(locale),
    locale,
    path: paths.page(locale, page.slug),
    languages: languagesOf(page, paths.page),
    title: page.seo.title ?? page.title,
    description: page.seo.description ?? page.title,
    image: page.seo.image,
    noIndex: page.seo.noIndex,
  });
}

async function PageView({ params }: Pick<Props, 'params'>) {
  const { page } = await loadPage(params);
  return (
    <PageShell languages={languagesOf(page, paths.page)}>
      <article className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">{page.title}</h1>
        <Markdown source={page.body} />
      </article>
    </PageShell>
  );
}

export default function CmsPage({ params }: Props) {
  return <PageView params={params} />;
}
