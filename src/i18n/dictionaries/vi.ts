export const vi = {
  site: { skipToContent: 'Chuyển tới nội dung' },
  nav: { home: 'Trang chủ', blog: 'Bài viết', language: 'Ngôn ngữ' },
  blog: {
    title: 'Bài viết',
    description:
      'Tất cả bài viết mới nhất về SEO, hiệu năng và cách dựng trang web nhanh, dễ tìm thấy.',
    readMore: 'Đọc tiếp',
    by: 'Tác giả',
    in: 'Chuyên mục',
    published: 'Đăng ngày',
    updated: 'Cập nhật',
    empty: 'Chưa có bài viết.',
  },
  pagination: {
    label: 'Phân trang',
    previous: 'Trang trước',
    next: 'Trang sau',
    pageTitle: '{title} — trang {page}',
  },
  breadcrumb: { label: 'Đường dẫn' },
  notFound: {
    title: 'Không tìm thấy trang',
    body: 'Trang bạn tìm không tồn tại.',
    back: 'Về trang chủ',
  },
};

/** The shape every locale must match (`vi` is the source). */
export type Dictionary = typeof vi;
