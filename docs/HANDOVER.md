# BÀN GIAO DỰ ÁN ndtvn.com (Kiến thức NDT)

Cập nhật: 07/12/2026. Chủ dự án: Nguyễn Đức Dũng (đại diện Phateco).

## Thông tin chính
- **Tên miền: ndtvn.com (đã mua)**. Tên ban đầu dự kiến KienthucNDTvn.com không còn dùng.
- Mục tiêu: website phổ biến kiến thức NDT, hai giọng văn (Dân dã, Chuẩn mực), minh hoạ 2D/3D, bố cục dễ tra cứu, tải nhanh.
- Người xem: khách hàng tìm Google, người biết sơ NDT, người tìm việc NDT.
- Gợi ý khi người xem quan tâm: công ty NDT (ví dụ PHATECO), đơn vị đào tạo (ví dụ PHATECO, PNIC).
- Giới hạn: 24 giờ, ngân sách token tiết kiệm nhất, trần 100 USD. Mã nguồn quản lý trên GitHub.
- Cơ chế 3 agent: Chủ (hỏi, lập kế hoạch, KPI), Triển khai, Kiểm tra (không đạt thì làm lại, tối đa 3 vòng/gói).

## Việc đã làm
1. Viết đầu bài đầy đủ: `docs/DAU_BAI_NDTvn.md` (phạm vi, hai giọng văn, minh hoạ, agent, KPI, ngân sách, câu hỏi làm rõ).
2. Làm trang chủ demo (bản phác thảo giao diện, chưa có chức năng): https://claude.ai/artifact/S6vP3HyCG9L3nHYJ21P4MQ
3. Tạo khung thư mục dự án (zip) và hướng dẫn tạo dự án Claude + kho GitHub: `HUONG_DAN_TAO_DU_AN.md`.
4. Cập nhật tên miền sang ndtvn.com trong toàn bộ tài liệu.

## Vấn đề còn tồn tại
- Chưa trả lời 10 câu làm rõ ở mục 12 của đầu bài, chưa duyệt `docs/PLAN.md`.
- Tên hiển thị thương hiệu trên trang demo vẫn là "KienthucNDTvn": cần chốt đổi thành "NDTVN" hay giữ "Kiến thức NDT".
- `data/partners.json` còn `[điền]`: thiếu thông tin chính thức PHATECO, PNIC.
- Chưa tạo kho GitHub; chưa chọn nơi lưu trữ website (Cloudflare Pages, GitHub Pages, Netlify); chưa trỏ DNS ndtvn.com.
- Trang demo chưa có nút chuyển giọng văn hoạt động, tìm kiếm, minh hoạ thật.
- Chưa tra cứu asnt.org, ndt.net, ndt-ed.org; nội dung mới dựa kiến thức sẵn có.

## Gợi ý phát triển tiếp theo
1. Chủ dự án trả lời câu hỏi mục 12 và duyệt kế hoạch.
2. Chốt tên thương hiệu hiển thị; tạo kho GitHub (nhánh main/dev); chọn nơi lưu trữ và trỏ DNS ndtvn.com.
3. Làm 1 bài mẫu + 1 minh hoạ mẫu (UT) để duyệt phong cách, rồi sản xuất hàng loạt theo gói nhỏ.
4. Cấu hình SEO cho tên miền mới: sitemap, Google Search Console, thẻ canonical dùng ndtvn.com.

## Kinh nghiệm rút ra
- Làm bài mẫu + khuôn dùng lại trước khi viết hàng loạt để tiết kiệm token.
- Tên miền ngắn dễ nhớ; giữ tên thương hiệu hiển thị tách khỏi tên miền để đổi linh hoạt.
- Mọi file văn bản lưu UTF-8; dùng font hỗ trợ tiếng Việt (Be Vietnam Pro) và `lang="vi"`.

## Cập nhật phiên 07/12/2026 (Agent chủ, Claude Opus 5.5)
- Đã đọc đầu bài; kho GitHub nguyenducdungvn/ndtvn-web đã có, phiên Claude có quyền push.
- Tên miền ndtvn.com trên Cloudflare (tài khoản nddzungx@gmail.com); đề xuất lưu trữ bằng Cloudflare Pages.
- Đã gửi 10 câu hỏi mục 12 dạng trắc nghiệm (có phương án đề xuất ★). Đang chờ anh Dũng trả lời.
- Bước tiếp: lập PLAN/KPI/STYLE_GUIDE/QA_CHECKLIST trình duyệt, rồi chuyển khung thư mục NDTvn/ lên repo.
- 07/12 ~07:10: anh Dũng chọn hết phương án ★. Đã lập docs/PLAN.md, KPI.md, STYLE_GUIDE.md, QA_CHECKLIST.md, chờ duyệt.

- 07/12 ~07:25: kế hoạch đã duyệt. Đã đẩy lên GitHub (main + dev): khung Astro, nút chuyển giọng, Pagefind, SEO, CI (build + kiểm tra liên kết, đều xanh), bài mẫu UT, minh hoạ A-scan. QA vòng 1 KHÔNG ĐẠT (5 lỗi TB), đã sửa, vòng 2 ĐẠT. Đang chờ anh duyệt phong cách và kết nối Cloudflare Pages.
- Còn tồn: chưa kết nối Cloudflare Pages/tên miền; trang PHATECO/PNIC còn khung; Lighthouse CI chưa thêm; menu "Tổng quan", "Thuật ngữ" đang ẩn vì chưa có trang.
- Kinh nghiệm: cú pháp {#id} ở tiêu đề không dùng được trong MDX; mục lục dựng bằng JS theo khối giọng đang hiện để tránh trùng tiêu đề.
