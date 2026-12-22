# Phù Thuỷ Hợp Kim · bản thiết kế

Trò chơi tiếng Việt dạy luyện thép: quặng → gang → thép → hợp kim → cán, kéo, rèn → tôi, ram → thử → giao hàng.
Người chơi: học sinh, sinh viên, người học nghề, người tò mò. Mục tiêu: sau 10 đơn, hiểu vì sao mỗi loại lò, nguyên tố và chế độ nhiệt luyện cho ra tính chất khác nhau.

## Tệp
- `js/mo-hinh.js` (`window.MH`): tính toán thuần, không đụng giao diện. `MH.tinh(me, sanPham)` trả mọi kết quả; `MH.cham(don, me, ndt)` chấm sao.
- `js/du-lieu.js` (`window.DL`): 10 đơn (`DON`), lỗi (`LOI`), khuyết tật, Sổ phép (`LO`, `NT`, `CONG_DOAN`, `PHA`), công thức ẩn (`AN`), cấp bậc (`CAP`).
- `tools/phu-thuy-hop-kim/kiem-tra.mjs`: kiểm tra mô hình và dữ liệu.
- Giao diện: `index.html`, `css/kieu.css`, `js/canh.js` (hoạt cảnh canvas), `js/am-thanh.js`, `js/giao-dien.js`.

## Cảm giác
Xưởng lò ban đêm: nền than đen ấm, ánh thép đỏ cam là nguồn sáng duy nhất, chữ sáng rõ. Màu kim loại nóng phải đúng theo nhiệt độ (đỏ sẫm ~700 °C, đỏ cam ~900 °C, vàng ~1.150 °C, trắng vàng trên 1.400 °C). "Phù thuỷ" là lời kể vui, máy móc vẫn đúng hình dạng thật.

## Luồng một đơn
Đơn hàng → 1 Nấu → 2 Tinh luyện → 3 Pha hợp kim → 4 Đúc và gia công → 5 Nhiệt luyện → 6 Thử và kiểm tra NDT → Kết quả.
- Mỗi trạm: hoạt cảnh lớn phản ứng tức thì theo thanh kéo, vài nút chọn, một lời nhắc ngắn. Lùi về trạm trước để sửa được bất cứ lúc nào.
- Bảng dự báo luôn thấy: từng tiêu chí của đơn, giá trị hiện tại và vạch yêu cầu. Ở mức Kỹ sư bảng dự báo chỉ hiện sau khi thử.
- Trạm không có gì để chọn (theo `don.mo`) thì bỏ qua.
- Thua cũng vui: hình hỏng, vì sao (`LOI`), cách sửa, nút quay lại đúng trạm.

## Quy tắc
- Tiếng Việt đủ dấu, NFC, "thuỷ, huỷ, hoá, khoẻ". Số thập phân dấu phẩy, nhóm nghìn dấu chấm.
- Không thư viện ngoài, không gọi mạng ngoài (trừ Cloudflare Analytics như hai trò chơi kia). Nhân vật và nhà máy hư cấu.
- 360 px trở lên, vùng chạm ≥ 44 px, dùng được bàn phím, tôn trọng prefers-reduced-motion, tương phản AA.
- Dòng bắt buộc: "Minh hoạ khái niệm, không phải mô hình tính toán kỹ thuật."
