# BÀN GIAO · Phù thủy Phân kim (v2.1.3, 22/12/2026)

## Trạng thái
- 22/12/2026: chuyển từ phankim.hlvsuckhoe.com sang https://ndtvn.com/tro-choi/phu-thuy-phan-kim/ theo yêu cầu của anh Dũng. Nội dung trò chơi giữ nguyên v2.1.2.
- Địa chỉ cũ (repo `phu-thuy-phan-kim`) chỉ còn trang chuyển hướng, gửi kèm tiến trình chơi qua `#luu=`; `core/nhan_tien_trinh.js` nhận lại và lọc dữ liệu. Mã cũ còn trong lịch sử git của repo đó.
- Giữ tệp CNAME của repo cũ và bản ghi DNS `phankim`, nếu không người chơi cũ mất đường sang địa chỉ mới.

## Cấu trúc
- `public/tro-choi/phu-thuy-phan-kim/`: `index.html`, `app.config.js` (cấu hình, bộ nạp gói), `core/` (engine, 3D, giao diện), `packs/phan-kim/` (nhiệm vụ, lý thuyết, bàn tính, ảnh, PDF Bí kíp), `packs/ma-dien/` (gói mẫu, mở bằng `?pack=ma-dien`), `vendor/`, `sw.js` (chạy offline).
- `tools/phu-thuy-phan-kim/build-sw.py`: tạo lại `sw.js`. Chạy mỗi khi thêm, xoá hoặc sửa tệp của trò chơi. Tăng `version` trong `app.config.js` trước khi chạy.
- `tools/phu-thuy-phan-kim/build_pdf.py <thư mục ảnh> <tệp ra> <logo>`: dựng lại PDF Bí kíp (cần reportlab).

## Quy tắc
- `sw.js` chỉ được xoá bộ nhớ đệm có tên bắt đầu bằng `hocvien-`, vì dùng chung tên miền với các trang khác của ndtvn.com.
- Tiến trình lưu ở localStorage khóa `hocvien-phan-kim-v2`. Đổi khóa thì sửa cả `core/nhan_tien_trinh.js`.
- Mã: MIT (`LICENSE` trong thư mục trò chơi). Ảnh trong `packs/*/img/` thuộc chủ sở hữu, không theo MIT.
