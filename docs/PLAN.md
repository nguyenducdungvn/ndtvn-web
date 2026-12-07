# KẾ HOẠCH DỰ ÁN ndtvn.com

Trạng thái: **chờ anh Dũng duyệt** · Lập bởi: Agent chủ · Ngày: 07/12/2026
Khởi động: 06:11 ngày 07/12/2026 (giờ Việt Nam) · Hạn 24 giờ: 06:11 ngày 08/12/2026

## 1. Đã chốt ở Giai đoạn 0

| # | Hạng mục | Quyết định |
|---|---|---|
| 1 | Thương hiệu | Tên hiển thị "NDTVN – Kiến thức NDT"; màu xanh dương kỹ thuật + cam nhấn; Phateco chỉ nêu ở ghi chú minh bạch chân trang |
| 2 | PHATECO, PNIC | Agent chủ lấy thông tin từ website chính thức, anh Dũng duyệt trước khi đăng; chưa thêm đơn vị khác |
| 3 | Giọng văn | Mặc định **Chuẩn mực**; một URL mỗi bài, chuyển giọng bằng nút, nhớ lựa chọn (localStorage) |
| 4 | Ưu tiên | 7 phương pháp cơ bản theo thứ tự UT → RT → MT → PT → VT → ET → LT; ví dụ ứng dụng ưu tiên dầu khí, nhiệt điện, cơ khí chế tạo |
| 5 | Lưu trữ | Cloudflare Pages nối kho `nguyenducdungvn/ndtvn-web`, tên miền ndtvn.com |
| 6 | Ngôn ngữ | Chỉ tiếng Việt |
| 7 | Tiện ích | Cloudflare Web Analytics (không cookie) + Google Search Console; không quảng cáo, không bản tin, không bình luận |
| 8 | Hình ảnh | Chỉ minh hoạ tự vẽ (SVG, Canvas, Three.js) |
| 9 | Độ sâu Chuẩn mực | Mức kỹ thuật viên cấp 1–2 |
| 10 | Ngân sách | Mục tiêu ≤ 60 USD, trần 100 USD, báo ở mốc 50 USD và 80 USD |

## 2. Kiến trúc kỹ thuật

- **Astro** (site tĩnh) + nội dung **MDX** trong `src/content/`; mỗi bài một file chứa hai khối `<Giong kieu="chuan-muc">` và `<Giong kieu="dan-da">`.
- Hai giọng: cả hai khối nằm trong HTML (Google đọc được bản Chuẩn mực, khối Dân dã ẩn bằng thuộc tính `hidden` cho tới khi người đọc bấm nút). Một thẻ canonical duy nhất.
- Minh hoạ: component Astro "đảo" (island), chỉ tải JS khi cuộn tới (`client:visible`); 2D bằng SVG/Canvas thuần, 3D bằng Three.js tải lười; có ảnh tĩnh dự phòng và tôn trọng `prefers-reduced-motion`.
- Tìm kiếm: **Pagefind** (chạy sau khi build, không cần máy chủ).
- Font **Be Vietnam Pro** tự lưu (chỉ 2 độ đậm, bộ ký tự Latin + tiếng Việt), `<html lang="vi">`.
- SEO: sitemap, robots.txt, dữ liệu có cấu trúc Article + FAQPage + BreadcrumbList, thẻ OG, canonical `https://ndtvn.com/...`.
- Biểu mẫu liên hệ: nút `mailto:` tới địa chỉ chính thức của đơn vị (không thu thập dữ liệu).

### Sơ đồ URL (không dấu, chữ thường, gạch ngang)
```
/                         Trang chủ
/tong-quan/ndt-la-gi/     Tổng quan NDT
/phuong-phap/sieu-am-ut/  ... (7 bài cơ bản: chup-anh-buc-xa-rt, hat-tu-mt, tham-thau-pt,
                          kiem-tra-bang-mat-vt, dong-xoay-et, ro-ri-lt)
/y-te/ndt-va-chan-doan-hinh-anh/
/nghe-ndt/chung-chi-va-lo-trinh/
/thuat-ngu/               Thuật ngữ A–Z (≥ 40 mục, song ngữ)
/hoi-dap/                 FAQ chung
/can-ndt-hoac-dao-tao/    Gợi ý PHATECO, PNIC
/tim-kiem/
```

### Quản lý GitHub
- Nhánh `main` (Cloudflare Pages phát hành) ← `dev` ← `feature/<goi>`.
- Mỗi gói việc = 1 Issue + 1 Pull Request vào `dev`; GitHub Actions: build, kiểm tra liên kết, Lighthouse CI.
- Gộp `dev` → `main` ở các mốc phát hành (mẫu duyệt xong, MVP xong) sau khi anh đồng ý.

## 3. Danh sách gói việc

| Gói | Nội dung | Đợt |
|---|---|---|
| G00 | Khung site: Astro, bố cục, menu, nút chuyển giọng, Pagefind, SEO, CI, Cloudflare Pages | 1 |
| G01 | **Bài mẫu UT** (hai giọng) | 1 – mẫu |
| M01 | **Minh hoạ mẫu A-scan UT** (2D: kéo độ sâu khuyết tật, tần số, thấy xung phản xạ dịch chuyển) | 1 – mẫu |
| G02–G07 | Bài RT, MT, PT, VT, ET, LT | 2 |
| M02–M06 | 2D: suy giảm tia X (RT), từ thông rò (MT), mao dẫn thẩm thấu (PT), dòng xoáy (ET), bọt khí rò rỉ (LT) | 2 |
| M07–M08 | 3D: đầu dò trên mối hàn (UT góc), chùm tia PAUT quét | 2 |
| G08 | Tổng quan NDT | 2 |
| G09 | NDT và chẩn đoán hình ảnh y tế (kèm miễn trừ trách nhiệm) | 3 |
| G10 | Nghề NDT: chứng chỉ, cấp độ, lộ trình | 3 |
| G11 | Thuật ngữ A–Z ≥ 40 mục + Hỏi đáp | 3 |
| G12 | Trang "Cần NDT hoặc đào tạo?" + `data/partners.json` (anh duyệt thông tin) | 3 |
| G13 | Rà soát tổng thể SEO, tốc độ, liên kết; phát hành | 4 |
| Đợt sau | Phương pháp nâng cao (PAUT, TOFD, DR/CR, CT…), đặc biệt, bài theo từ khoá | sau MVP |

## 4. Lịch 24 giờ (giờ Việt Nam)

| Khung giờ | Việc | Điểm duyệt |
|---|---|---|
| 07/12 06:11–08:00 | Giai đoạn 0, bộ tài liệu này | **Duyệt kế hoạch** |
| sau duyệt, ~3 giờ | G00 + G01 + M01, chạy thử trên Cloudflare Pages | **Duyệt phong cách** |
| ~8 giờ tiếp | Đợt 2: G02–G08, M02–M08 (Triển khai ↔ Kiểm tra) | — |
| ~4 giờ tiếp | Đợt 3: G09–G12 | **Duyệt thông tin PHATECO/PNIC** |
| ~3 giờ cuối | G13, phát hành ndtvn.com, HANDOVER.md | **Đồng ý phát hành** |

Thời gian chờ anh duyệt tính vào 24 giờ; nếu chờ lâu, Agent chủ sẽ cắt bớt đợt 3 sang sau MVP và báo anh.

## 5. Cách vận hành ba agent

- **Agent chủ** (Claude Opus): giao gói, theo dõi giờ, chi phí, quyết định cắt phạm vi.
- **Agent triển khai** (Claude Sonnet): viết bài theo khuôn bài mẫu, code minh hoạ theo khuôn minh hoạ mẫu; sửa bằng phần thay đổi.
- **Agent kiểm tra** (Claude Haiku; nâng Sonnet khi cần thẩm định kỹ thuật): chấm theo `QA_CHECKLIST.md`, trả ĐẠT / KHÔNG ĐẠT + lỗi đánh số. Tối đa 3 vòng/gói, quá thì Agent chủ quyết định hoặc hỏi anh.
- Kết quả chấm mỗi gói ghi vào `docs/QA_LOG.md`.

## 6. Việc anh Dũng cần làm (khi Agent chủ báo)

1. Đăng nhập Cloudflare (nddzungx@gmail.com) → Workers & Pages → kết nối kho `ndtvn-web` theo hướng dẫn Agent chủ gửi (khoảng 5 phút), rồi gắn tên miền ndtvn.com.
2. Duyệt thông tin PHATECO, PNIC; gửi link website PNIC nếu có.
3. Bật Google Search Console cho ndtvn.com (tài khoản do anh chọn) khi site đã chạy.

## 7. Rủi ro và cách xử lý

| Rủi ro | Xử lý |
|---|---|
| Sai số liệu, tên tiêu chuẩn | Chỉ nêu tiêu chuẩn chắc chắn (ISO 9712, ASNT SNT-TC-1A…); điều chưa chắc ghi "cần kiểm chứng" và không phát hành |
| Vượt ngân sách | Báo ở 50 và 80 USD; ở 80 USD chỉ làm phần MVP còn lại |
| Minh hoạ 3D nặng | Tải lười, giới hạn gói JS, có ảnh dự phòng; nếu không đạt Lighthouse thì giảm xuống 2D |
| Chờ duyệt lâu | Làm tiếp phần không phụ thuộc duyệt; cắt đợt 3 nếu cần |
