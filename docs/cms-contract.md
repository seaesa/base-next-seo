# Hợp đồng giữa headless CMS và website

Tài liệu này là chuẩn để một headless CMS (Strapi, Payload, hoặc CMS tự build) cấp nội dung cho
**nhiều website** dựng từ base-next. Website chỉ biết hợp đồng này qua một adapter trong
`src/content/<cms>/`, nên đổi CMS không đổi trang.

## 1. Không có một chuẩn chung, nên ghép các chuẩn mở

Ngành headless CMS không có giao thức chung: Contentful, Strapi, Sanity, Payload đều có API riêng.
Hợp đồng ở đây ghép các chuẩn mở để bên nào cũng đọc được:

| Việc                           | Chuẩn                                                                               |
| ------------------------------ | ----------------------------------------------------------------------------------- |
| Mô tả API, sinh client và test | OpenAPI 3.1 (schema là JSON Schema 2020-12)                                         |
| Kiểu truyền                    | REST qua HTTPS, JSON UTF-8. Không dùng GraphQL: GET thuần dễ cache ở CDN            |
| Ngôn ngữ                       | BCP 47 (`vi`, `en`, `en-US`)                                                        |
| Ngày giờ                       | RFC 3339 có múi giờ (`2026-12-01T08:00:00+07:00`)                                   |
| Xác thực                       | Bearer token (RFC 6750) trong header `Authorization`                                |
| Lỗi                            | Problem Details (RFC 9457), `Content-Type: application/problem+json`                |
| Cache HTTP                     | `ETag`, `Last-Modified`, `Cache-Control` (RFC 9110, 9111)                           |
| Webhook                        | Gửi POST, có chữ ký hoặc token, gửi lại khi lỗi; tham khảo Standard Webhooks        |
| Dữ liệu có cấu trúc, SEO       | website tự sinh JSON-LD (schema.org) từ dữ liệu CMS; CMS không gửi HTML hay JSON-LD |

## 2. Nhiều website trên một CMS

- **Site (tenant)** là gốc của mọi dữ liệu: `id`, tên, các domain, danh sách locale, locale mặc
  định, cấu hình URL (mục 6), các webhook. Mọi entry thuộc đúng một site.
- Slug là duy nhất theo bộ `(site, loại, locale, slug)`. Hai site có thể cùng có `/blog/gioi-thieu`.
- Mỗi website là **một lần deploy base-next riêng**, cấu hình bằng env: `CMS_URL`, `CMS_SITE_ID`,
  `CMS_TOKEN`, `CMS_PREVIEW_TOKEN`, `SITE_URL`, `DRAFT_SECRET`, `REVALIDATE_SECRET`. Không gộp nhiều
  site vào một deploy: cache, sitemap, secret và lỗi của site này không được chạm site kia.
- Token chỉ thuộc một site. CMS từ chối (404, không phải 403, để không lộ site khác tồn tại) mọi
  request đọc site khác.
- Ba loại token, cấp riêng cho từng site:
  - `delivery`: chỉ đọc bản đã xuất bản;
  - `preview`: đọc cả bản nháp, chỉ dùng phía server khi bật draft mode;
  - `management`: ghi, chỉ cho trang quản trị và công cụ nhập liệu, không bao giờ nằm trong website.

## 3. Delivery API (phiên bản `v1`)

Mọi đường dẫn nằm dưới `/v1/sites/{siteId}`. Website chỉ gọi từ server (không cần CORS).

| Method và đường dẫn                                    | Trả về                                                                                                           |
| ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| `GET /settings?locale=`                                | `Site`: tên, mô tả, logo, ảnh chia sẻ mặc định, mạng xã hội                                                      |
| `GET /posts?locale=&page=&pageSize=&category=&author=` | `{ items: Post[], total }`, mới nhất trước                                                                       |
| `GET /posts/{slug}?locale=`                            | `Post`, hoặc 404                                                                                                 |
| `GET /pages/{slug}?locale=`                            | `Page`, hoặc 404                                                                                                 |
| `GET /categories/{slug}?locale=`                       | `Category`, hoặc 404                                                                                             |
| `GET /authors/{slug}?locale=`                          | `Author`, hoặc 404                                                                                               |
| `GET /entries?locale=&cursor=`                         | mọi entry đã xuất bản, rút gọn (loại, slug, `updatedAt`, `alternates`, `noIndex`, ảnh), phân trang bằng `cursor` |
| `GET /redirects?cursor=`                               | `{ from, to, status: 301 \| 308 }[]` của site                                                                    |

Quy tắc:

- `pageSize` tối đa 100; vượt quá thì trả 400. Danh sách có `total` để website tính số trang.
- Với token `preview`, cùng các đường dẫn trả bản nháp mới nhất; không có tham số `preview=true`
  (quyền nằm ở token, không nằm ở URL).
- Mọi response có `ETag`. Request có `If-None-Match` trùng thì trả 304.
- Lỗi luôn là Problem Details: `{ type, title, status, detail, instance }`. Lỗi kiểm tra dữ liệu
  thêm `errors: [{ pointer, detail }]`.
- Thêm trường mới là thay đổi tương thích. Đổi tên, xoá hay đổi kiểu một trường là thay đổi phá vỡ:
  mở `/v2` và giữ `/v1` ít nhất 6 tháng, kèm header `Deprecation` và `Sunset`.
- File `openapi.json` của CMS được commit và là nguồn sự thật; adapter có test chạy trên dữ liệu mẫu
  lấy từ đó.

## 4. Mô hình dữ liệu

Khớp `src/content/schema.ts`; adapter parse bằng zod nên dữ liệu sai sẽ làm build hỏng thay vì ra
trang lỗi.

Mọi entry có:

| Trường                     | Ý nghĩa                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------- |
| `id`                       | id ổn định của entry, **giống nhau ở mọi bản dịch** (nhóm bản dịch)                   |
| `locale`                   | BCP 47                                                                                |
| `slug`                     | `a-z0-9` và `-`, không dấu, duy nhất theo `(site, loại, locale)`                      |
| `alternates`               | `{ [locale]: slug }` của các bản dịch đã xuất bản; sinh hreflang và nút đổi ngôn ngữ  |
| `status`                   | `draft` \| `published` \| `scheduled` \| `archived`; Delivery API chỉ trả `published` |
| `publishedAt`, `updatedAt` | RFC 3339; `updatedAt` đổi khi nội dung hiển thị đổi (dùng cho sitemap)                |
| `seo`                      | `{ title?, description?, image?, noIndex, canonical? }`                               |

- Bài viết thêm: `title`, `excerpt`, `body`, `cover?`, `authorSlug`, `categorySlug`, `tags[]`.
- Trang thêm: `title`, `body`. Chuyên mục: `name`, `description`. Tác giả: `name`, `bio`, `avatar?`,
  `sameAs[]` (hồ sơ mạng xã hội, dùng cho E-E-A-T).
- **Ảnh**: `{ url (tuyệt đối), alt, width, height }`, cả bốn bắt buộc. Thiếu kích thước sẽ làm nhảy
  bố cục (CLS); thiếu alt là lỗi truy cập và SEO. Host ảnh phải có trong `IMAGE_HOSTS`.
- **Nội dung**: Markdown (CommonMark + GFM), không có HTML thô; website tự render và chặn script.
  Nếu sau này cần khối phức tạp (gallery, nhúng video), dùng mảng block có `type` rõ ràng, không
  dùng HTML.
- CMS kiểm khi xuất bản: title ≤ 70 ký tự, description 50–160, ảnh có alt, slug hợp lệ và không
  trùng. Đây cũng là những gì bài test SEO của website kiểm.

## 5. Đổi slug và xoá bài

- Đổi slug của entry đã xuất bản thì CMS **tự tạo redirect 301** từ đường dẫn cũ sang mới, và
  không cho slug cũ bị entry khác dùng lại trong 12 tháng. Mất redirect là mất thứ hạng đã có.
- Gỡ xuất bản hoặc xoá thì trang trả 404 (hoặc 410 nếu CMS đánh dấu "gone"), và entry rời khỏi
  `/entries`, sitemap.

## 6. Đường dẫn công khai

CMS cần dựng URL để làm nút "Xem trước" và để gửi webhook đúng tag. Mỗi site khai báo:

```json
{
  "defaultLocale": "vi",
  "prefixDefaultLocale": false,
  "routes": {
    "post": "/blog/{slug}",
    "page": "/{slug}",
    "category": "/category/{slug}",
    "author": "/author/{slug}"
  }
}
```

Website dùng đúng mẫu này trong `src/lib/paths.ts`. Đổi một mẫu thì phải đổi cả hai bên.

## 7. Webhook làm mới trang (ISR)

Khi một entry được xuất bản, cập nhật, gỡ, xoá hoặc đổi slug, CMS gửi tới **từng** webhook của site:

```http
POST {SITE_URL}/api/revalidate
Authorization: Bearer {REVALIDATE_SECRET}
Content-Type: application/json

{ "tags": ["post:vi:toi-uu-seo", "post:vi:slug-cu", "posts"] }
```

Tag website đang dùng (`src/content/content.ts`):

| Thay đổi                              | Tag phải gửi                                                   |
| ------------------------------------- | -------------------------------------------------------------- |
| Bài viết                              | `post:{locale}:{slug}` (cả slug cũ nếu đổi), `posts`           |
| Trang                                 | `page:{locale}:{slug}` (cả slug cũ), `pages`                   |
| Chuyên mục, tác giả                   | `categories` hoặc `authors`, và `posts` (thẻ bài hiển thị tên) |
| Cài đặt site, redirect, hoặc không rõ | `content` (làm mới toàn site)                                  |

- Mỗi request tối đa 50 tag. Website trả 200 rồi dựng lại trang ở nền; người đọc không gặp trang chậm.
- Gửi lại khi không nhận 2xx: sau 1 phút, 5 phút, 30 phút, 2 giờ, rồi báo lỗi trong CMS. Gửi lại
  nhiều lần là an toàn (làm mới hai lần không hại gì).
- Lịch xuất bản (`scheduled`): CMS tự gửi webhook đúng lúc bài chuyển sang `published`.
- Secret là riêng từng site; xoay vòng bằng cách cho website nhận cả secret cũ và mới trong lúc đổi.

## 8. Xem trước bản nháp

Nút "Xem trước" trong CMS mở:

```
{SITE_URL}/api/draft?secret={DRAFT_SECRET}&path={đường dẫn của entry theo mục 6}
```

Website bật draft mode rồi chuyển tới `path`; adapter dùng `CMS_PREVIEW_TOKEN` cho mọi lần đọc trong
phiên đó. `path` phải là đường dẫn nội bộ bắt đầu bằng `/` (website chặn `//host`).

## 9. Việc base-next còn phải làm khi nối CMS thật

Thiết kế hiện tại mở rộng được (một adapter là đủ), nhưng còn các việc sau:

1. Thêm `CMS_URL`, `CMS_SITE_ID`, `CMS_TOKEN`, `CMS_PREVIEW_TOKEN` vào `src/lib/env.ts` và
   `.env.example`; thêm giá trị adapter vào `CMS_ADAPTER`.
2. Viết `src/content/<cms>/` gọi Delivery API, parse bằng `content/schema.ts`, kèm spec chạy trên dữ
   liệu mẫu.
3. Redirect: thêm `redirect(from)` vào `ContentSource`; trang chi tiết và `[...missing]` tra
   redirect trước khi gọi `notFound()` và dùng `permanentRedirect`.
4. `everything()` hiện lấy hết một lần; với site lớn (hơn vài nghìn bài) đổi sang đọc `/entries`
   theo `cursor` và chia sitemap bằng `generateSitemaps`.
5. Locale đang khai báo cứng trong `src/i18n/locales.ts`. Mỗi deploy đặt đúng danh sách locale của
   site đó; build nên kiểm danh sách này khớp `settings.locales` của CMS.
