# BÀN GIAO DỰ ÁN ndtvn.com (NDTVN – Kiến thức NDT)

Cập nhật: 07/12/2026, khoảng 08:05 giờ Việt Nam · Agent chủ: Claude Opus 5.5 · Chủ dự án: Nguyễn Đức Dũng (đại diện Phateco)

## 1. Thông tin chính
- Kho mã: https://github.com/nguyenducdungvn/ndtvn-web — nhánh `main` (phát hành) ← `dev` ← `feature/<gói>`.
- Tên miền: ndtvn.com (Cloudflare, tài khoản kỹ thuật nddzungx@gmail.com). Lưu trữ dự kiến: Cloudflare Pages.
- Công nghệ: Astro 7 + MDX, Pagefind (tìm kiếm), Three.js (3D, tải động), font Be Vietnam Pro tự lưu. CI GitHub Actions: build + kiểm tra liên kết (lychee).
- Kế hoạch, KPI, văn phong, checklist: `docs/PLAN.md`, `docs/KPI.md`, `docs/STYLE_GUIDE.md`, `docs/QA_CHECKLIST.md`. Kết quả chấm: `docs/QA_LOG.md`. Nguồn đã tra: `docs/SOURCES.md`. Chi phí: `docs/COST_LOG.md`.

## 2. Việc đã làm
| Hạng mục | Kết quả |
|---|---|
| Giai đoạn 0 | 10 câu mục 12 (anh chọn hết phương án đề xuất), kế hoạch đã duyệt |
| Khung site | Trang chủ, danh mục phương pháp, nút chuyển giọng Chuẩn mực / Dân dã (nhớ lựa chọn), mục lục tự sinh, hỏi đáp, bài liên quan, khối gợi ý, nguồn, JSON-LD (Article, FAQPage, BreadcrumbList, WebSite, DefinedTermSet), sitemap, robots, 404, tìm kiếm |
| Bài (đủ hai giọng) | 7 phương pháp cơ bản (UT, RT, MT, PT, VT, ET, LT) + Tổng quan + NDT và y tế + Nghề NDT = 10 bài |
| Thuật ngữ, hỏi đáp | 65 thuật ngữ song ngữ có ô lọc; trang Hỏi đáp 11 câu |
| Minh hoạ | 7: 2D A-scan (UT), suy giảm tia X (RT), từ thông rò (MT), mao dẫn thẩm thấu (PT), dòng xoáy + mặt phẳng trở kháng (ET), bọt khí rò rỉ (LT); 3D đầu dò góc trên mối hàn, 3D PAUT quét quạt (cùng trong bài UT) |
| Trang gợi ý | PHATECO (thông tin từ phateco.com, chờ duyệt), PNIC (chưa có nguồn) |
| Lighthouse mobile (máy chủ cục bộ) | Trang chủ 100/100/100/100; UT 96/100/100/100; thuật ngữ 98; tổng quan 99 |
| Trạng thái nhánh | `main` có đợt 1–2; `dev` có thêm đợt 3 + G13, chờ gộp |

## 3. KPI so với mục tiêu
- Bài: đạt (10/10). Thuật ngữ: 65/40. Minh hoạ: 7/8 (6 2D: thiếu 1 — VT được duyệt dùng bảng thay minh hoạ; 3D: 2/2).
- QA đạt ngay vòng 1: 10/12 gói ≈ 83% (mục tiêu ≥ 60%). Vòng làm lại trung bình ≈ 1,2.
- Chi phí ước tính ≈ 28 USD (mục tiêu ≤ 60). Lưu ý: anh Dũng dặn chỉ dùng hạn mức sẵn có của phiên.

## 4. Vấn đề còn tồn tại
1. Chưa kết nối Cloudflare Pages và gắn ndtvn.com — cần anh làm (hướng dẫn mục 6).
2. Thông tin PHATECO chờ anh duyệt; câu minh bạch "chủ dự án hiện đại diện cho PHATECO" cần anh xác nhận cách diễn đạt. PNIC chưa có website chính thức.
3. `dev` (đợt 3) chưa gộp vào `main`.
4. Lighthouse CI chưa đưa vào GitHub Actions (đã chạy tay).
5. Thiếu 1 minh hoạ 2D so với KPI (có thể làm minh hoạ "chọn phương pháp" hoặc "đường sức gông từ 2 hướng").
6. Một số nguồn dùng trang tìm kiếm iso.org/trang chủ tổ chức thay cho trang chuẩn cụ thể (máy chủ không truy cập được nde-ed.org, asnt.org).
7. Chưa bật Cloudflare Web Analytics và Google Search Console (sau khi site chạy).

## 5. Gợi ý phát triển tiếp
1. Gộp `dev` → `main`, nối Cloudflare Pages, gắn tên miền, gửi sitemap lên Search Console.
2. Đợt nâng cao: PAUT, TOFD, DR/CR, CT công nghiệp, ECA, AE, IRT, MFL (dùng lại khuôn bài UT, minh hoạ 3D đã có).
3. Bài theo từ khoá tìm kiếm tiếng Việt (ví dụ "siêu âm mối hàn", "chứng chỉ NDT cấp 2").
4. Thêm ảnh OG cho chia sẻ mạng xã hội; thêm Lighthouse CI.

## 6. Hướng dẫn
### Chạy trên máy
```
npm ci
npm run dev     # http://localhost:4321
npm run build   # build + chỉ mục Pagefind vào dist/
```
### Thêm bài mới
Chép `src/pages/phuong-phap/sieu-am-ut.mdx`, sửa frontmatter, viết hai khối `<Giong>` theo STYLE_GUIDE; thêm vào `src/data/phuong-phap.ts` nếu là phương pháp; mở PR vào `dev`; chấm theo QA_CHECKLIST, ghi QA_LOG.
### Nối Cloudflare Pages (anh làm, ~5 phút)
Cloudflare (nddzungx@gmail.com) → Workers & Pages → Create → Pages → Connect to Git → `ndtvn-web` → nhánh `main`, preset Astro, build `npm run build`, output `dist`, biến `NODE_VERSION=22` → Save and Deploy → Custom domains → `ndtvn.com`.

## 7. Kinh nghiệm
- Làm bài mẫu + minh hoạ mẫu, chấm kỹ trước, rồi giao Agent triển khai (Sonnet) chạy song song 3 gói một lượt: nhanh và rẻ. Gom QA 3 gói vào một lượt kiểm tra.
- Agent chủ tự sửa lỗi nhỏ bằng thay chuỗi thay vì trả lại Agent triển khai: tiết kiệm nhiều token.
- Lỗi hay gặp: hai giọng lệch ý (một giọng có, giọng kia không), "N nhóm" đếm sai, câu Dân dã quá dài, chữ cam trên nền sáng, bố cục di động theo chiều rộng canvas thay vì matchMedia.
- MDX không nhận cú pháp `{#id}` ở tiêu đề; mục lục dựng bằng JS theo khối giọng đang hiện để tránh trùng.
- `import('three')` kéo cả thư viện (~185 KB gzip) nhưng là chunk riêng, chỉ tải khi cuộn tới.
- Máy chủ làm việc bị chặn nhiều trang NDT (nde-ed.org, asnt.org, ndt.net); WebFetch/WebSearch dùng được hạn chế.
