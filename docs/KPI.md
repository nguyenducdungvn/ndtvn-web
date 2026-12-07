# KPI dự án ndtvn.com (MVP trong 24 giờ)

Trạng thái: chờ duyệt · Cách đo ghi ở cột cuối.

| # | KPI | Mục tiêu | Cách đo |
|---|---|---|---|
| 1 | Bài hoàn chỉnh, đủ hai giọng | 7 bài phương pháp cơ bản + 1 tổng quan + 1 y tế + 1 nghề NDT | Số bài ĐẠT QA đã gộp vào `dev` |
| 2 | Thuật ngữ A–Z song ngữ | ≥ 40 mục | Đếm mục trong `data/thuat-ngu.json` |
| 3 | Minh hoạ tương tác | ≥ 8 (≥ 6 2D, ≥ 2 3D) | Số minh hoạ ĐẠT QA |
| 4 | Đạt QA ngay vòng 1 | ≥ 60% số gói | `docs/QA_LOG.md` |
| 5 | Số vòng làm lại trung bình | ≤ 1,5 vòng/gói | `docs/QA_LOG.md` |
| 6 | Lighthouse Mobile | ≥ 90 cho Performance, SEO, Accessibility, Best Practices | Lighthouse CI trên trang chủ, bài UT, trang thuật ngữ |
| 7 | Chỉ số tốc độ | LCP < 2,5 s; CLS < 0,1; JS trang bài (không tính minh hoạ) < 50 KB | Lighthouse CI |
| 8 | Liên kết gãy | 0 | Bước kiểm tra liên kết trong CI |
| 9 | Chi phí token | Mục tiêu ≤ 60 USD, trần 100 USD | `docs/COST_LOG.md` |
| 10 | Thời gian | Phát hành ndtvn.com trước 06:11 ngày 08/12/2026 | Thời điểm site chạy trên tên miền |

## Sau MVP (theo dõi, không tính vào 24 giờ)
- Số trang được Google lập chỉ mục (Search Console).
- Lượt xem, trang được xem nhiều (Cloudflare Web Analytics).
- Số lượt bấm khối "Cần NDT hoặc đào tạo?".
