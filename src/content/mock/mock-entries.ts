const SEO_PUBLISHED = '2026-11-02T08:00:00+07:00';
const SEO_UPDATED = '2026-11-20T08:00:00+07:00';
const ISR_DATE = '2026-12-01T08:00:00+07:00';

// Sample content standing in for a CMS. Raw, unparsed values: the adapter runs them through the
// same schemas a real CMS response goes through.
const cover = (name: string, alt: string) => ({
  url: `/images/${name}.webp`,
  alt,
  width: 1600,
  height: 900,
});
const share = { url: '/images/default-share.png', alt: 'Base Next', width: 1200, height: 630 };
const logo = { url: '/images/logo.png', alt: 'Base Next', width: 512, height: 512 };
const avatar = { url: '/images/author.webp', alt: 'Nguyen An', width: 400, height: 400 };

export const MOCK_ENTRIES = {
  sites: [
    {
      locale: 'vi',
      name: 'Base Next',
      description:
        'Blog mẫu tối ưu SEO với Next.js: trang tĩnh, làm mới theo CMS, đa ngôn ngữ và dữ liệu có cấu trúc.',
      logo,
      defaultImage: share,
    },
    {
      locale: 'en',
      name: 'Base Next',
      description:
        'A sample SEO-first blog built with Next.js: static pages, CMS-driven refresh, two languages and structured data.',
      logo,
      defaultImage: share,
    },
  ],
  authors: [
    {
      id: 'author-an',
      locale: 'vi',
      slug: 'nguyen-an',
      alternates: { en: 'nguyen-an' },
      name: 'Nguyễn An',
      bio: 'Biên tập viên mảng công nghệ, viết về SEO, hiệu năng web và cách dựng trang tin tức.',
      avatar,
    },
    {
      id: 'author-an',
      locale: 'en',
      slug: 'nguyen-an',
      alternates: { vi: 'nguyen-an' },
      name: 'Nguyen An',
      bio: 'Technology editor writing about SEO, web performance and how to build news websites.',
      avatar,
    },
  ],
  categories: [
    {
      id: 'cat-guides',
      locale: 'vi',
      slug: 'huong-dan',
      alternates: { en: 'guides' },
      name: 'Hướng dẫn',
      description:
        'Hướng dẫn từng bước để dựng và tối ưu một trang web tin tức, blog hay trang giới thiệu.',
    },
    {
      id: 'cat-guides',
      locale: 'en',
      slug: 'guides',
      alternates: { vi: 'huong-dan' },
      name: 'Guides',
      description:
        'Step-by-step guides to building and tuning a news site, a blog or a company website.',
    },
  ],
  posts: [
    {
      id: 'post-seo',
      locale: 'vi',
      slug: 'toi-uu-seo-voi-nextjs',
      alternates: { en: 'seo-with-nextjs' },
      title: 'Tối ưu SEO với Next.js',
      excerpt:
        'Metadata, sitemap, hreflang và dữ liệu có cấu trúc: những gì mỗi trang cần để lên top Google.',
      body: '## Vì sao\n\nMỗi trang có một tiêu đề, mô tả và URL chuẩn.\n\n## Cách làm\n\nXem [bài về ISR](/blog/isr-va-cache).',
      cover: cover('cover-seo', 'Tối ưu SEO'),
      publishedAt: SEO_PUBLISHED,
      updatedAt: SEO_UPDATED,
      authorSlug: 'nguyen-an',
      categorySlug: 'huong-dan',
      tags: ['seo', 'nextjs'],
    },
    {
      id: 'post-seo',
      locale: 'en',
      slug: 'seo-with-nextjs',
      alternates: { vi: 'toi-uu-seo-voi-nextjs' },
      title: 'SEO with Next.js',
      excerpt:
        'Metadata, sitemaps, hreflang and structured data: what every page needs to rank on Google.',
      body: '## Why\n\nEvery page has a title, a description and a canonical URL.\n\n## How\n\nSee [the ISR article](/en/blog/isr-and-caching).',
      cover: cover('cover-seo', 'SEO with Next.js'),
      publishedAt: SEO_PUBLISHED,
      updatedAt: SEO_UPDATED,
      authorSlug: 'nguyen-an',
      categorySlug: 'guides',
      tags: ['seo', 'nextjs'],
    },
    {
      id: 'post-isr',
      locale: 'vi',
      slug: 'isr-va-cache',
      alternates: { en: 'isr-and-caching' },
      title: 'ISR và cache',
      excerpt:
        'Trang tĩnh được làm mới ngay khi CMS thay đổi, không phải build lại toàn bộ trang web.',
      body: '## Cache theo thẻ\n\nWebhook của CMS gọi `/api/revalidate`.',
      cover: cover('cover-isr', 'ISR và cache'),
      publishedAt: ISR_DATE,
      updatedAt: ISR_DATE,
      authorSlug: 'nguyen-an',
      categorySlug: 'huong-dan',
      tags: ['isr'],
    },
    {
      id: 'post-isr',
      locale: 'en',
      slug: 'isr-and-caching',
      alternates: { vi: 'isr-va-cache' },
      title: 'ISR and caching',
      excerpt:
        'Static pages refreshed the moment the CMS changes, without rebuilding the whole website.',
      body: '## Tag-based cache\n\nThe CMS webhook calls `/api/revalidate`.',
      cover: cover('cover-isr', 'ISR and caching'),
      publishedAt: ISR_DATE,
      updatedAt: ISR_DATE,
      authorSlug: 'nguyen-an',
      categorySlug: 'guides',
      tags: ['isr'],
    },
  ],
  pages: [
    {
      id: 'page-about',
      locale: 'vi',
      slug: 'gioi-thieu',
      alternates: { en: 'about' },
      title: 'Giới thiệu',
      seo: {
        description:
          'Giới thiệu Base Next: blog mẫu cho thấy cách dựng trang web tĩnh, đa ngôn ngữ, chuẩn SEO.',
      },
      body: 'Trang giới thiệu mẫu.',
      updatedAt: '2026-10-01T08:00:00+07:00',
    },
    {
      id: 'page-about',
      locale: 'en',
      slug: 'about',
      alternates: { vi: 'gioi-thieu' },
      title: 'About',
      seo: {
        description:
          'About Base Next: a sample blog showing how to build a static, multilingual, SEO-ready website.',
      },
      body: 'A sample about page.',
      updatedAt: '2026-10-01T08:00:00+07:00',
    },
  ],
};
