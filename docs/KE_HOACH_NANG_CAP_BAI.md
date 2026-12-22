# Kế hoạch nâng cấp các bài đã đăng (lập 22/12/2026)

Yêu cầu: rà soát toàn bộ bài trên ndtvn.com, viết chi tiết hơn, thêm minh hoạ 2D/3D tương tác. Đã đọc 41 bài. Nhận xét từng bài, đoạn còn mỏng và minh hoạ nên thêm nằm ở `docs/ra-soat/2026-12-22-phuong-phap.md` và `docs/ra-soat/2026-12-22-cac-muc-khac.md`. Các lỗi liệt kê trong hai file đó đã sửa ở lượt 15, trừ mục ghi "để lại" bên dưới.

Cách làm chung: đặt minh hoạ ngay sau mục Nguyên lý (không dồn cuối bài); 3D dùng khung `Khung3D.astro` + `khung-3d.ts`; 2D dùng `ve-2d.ts`; mỗi bài thêm 2–4 câu ôn tập và nguồn.

| Lượt | Bài | Viết thêm | Minh hoạ mới |
|---|---|---|---|
| 15 (xong) | NDT là gì, VT, RT, PT, MT, LT | Xem TIEN_DO_MO_RONG.md | 4 cảnh 3D, 2 hình 2D |
| 16 | UT (mục lục + trang con A/B/C-scan, hiệu chuẩn, định cỡ), ET | UT: DAC/TCG, đọc quãng đường âm; ET: góc pha, vi sai/tuyệt đối, kiểm tra ống | 2D: A, B, C-scan dựng cùng lúc; 2D: đầu dò góc tính độ sâu |
| 17 | QSR, ECA, PEC | QSR: đường tán sắc, tần số cắt; ECA: phân loại kênh; PEC: đường tắt dần, footprint | 2D tán sắc SH; 3D mảng ôm chân mối hàn; 3D khuỷu ống bọc bảo ôn |
| 18 | NDT và chẩn đoán hình ảnh (tổng quan y tế), Chứng chỉ và lộ trình | Bổ sung y học hạt nhân, link 6 bài con; số giờ, kinh nghiệm theo ISO 9712:2021 (phải mở được nguồn) | 2D: cùng một vật, đổi cách nhìn; 2D: chọn phương pháp và cấp ra lộ trình |
| 19 | Pig đường ống, cốt thép, hố rỗng | Đánh giá dữ liệu, bản đồ half-cell | 3D pig và bản đồ trải phẳng; 3D lưới thép hai lớp; 2D dị thường trọng lực |
| 20 | MFL, IRT, AE, vi ba | B–H và mức từ hoá; IFOV theo khoảng cách; Kaiser/Felicity | 2D cho từng bài, 3D máy quét sàn bồn |
| 21 | DR/CR, CT, TOFD, PAUT | Chụp tiếp tuyến; ảnh giả CT; đọc ảnh; kế hoạch quét | 2D cho từng bài, 3D cắt khối vật đúc |
| 22 | Kiến thức nền, các bài y tế còn lại, Lịch sử | Theo báo cáo rà soát | Theo báo cáo rà soát |

## Để lại, cần đối chiếu nguồn trước khi sửa
- PEC: câu "khuyết tật nhỏ nhất khoảng 50 % chiều dày bảo ôn" chưa nói là kích thước nào (lượt 17).
- ECA: phân loại tuyệt đối và phát–thu (lượt 17).
- Tra cứu: ba chỗ còn chữ "cần kiểm chứng" ở bảng vật liệu và máy tính (độ từ thẩm Inconel 600, thép 304; hệ số 0,51).
