# BÀN GIAO · Phù Thuỷ Hợp Kim (22/12/2026)

## 1. Trạng thái
- Trò chơi luyện thép, đủ 10 đơn hàng + Lò tự do + Sổ phép + 10 câu hỏi "vì sao" + Thợ cả mách nước từng bước.
- Mã: `public/tro-choi/phu-thuy-hop-kim/` (HTML/JS thuần, không build, không thư viện). Địa chỉ khi phát hành: `/tro-choi/phu-thuy-hop-kim/`.
- QA: vòng 1 không đạt (17 lỗi), vòng 2 không đạt (9 lỗi), vòng 3 đạt. Ba góp ý cuối của vòng 3 (đường ram thép dao inox) đã sửa, mới kiểm bằng bộ thử.
- Bộ thử: `node tools/phu-thuy-hop-kim/kiem-tra.mjs` (252/252, thêm `--xem` để in bảng mẻ mẫu); `node tools/phu-thuy-hop-kim/choi-thu.mjs --rong=390 --anh` (chơi trọn 10 đơn bằng trình duyệt, ảnh ở /tmp/anh; đã đạt ở 1366, 390, 360 px).

## 2. Kiến trúc
- `js/mo-hinh.js` (`MH`): mô hình thuần, không đụng giao diện. `MH.tinh(me, sanPham)`, `MH.cham(don, me, ndt)`, `MH.thoCa(...)`.
- `js/du-lieu.js` (`DL`): 10 đơn, lỗi, khuyết tật, nguyên tố, Sổ phép, câu hỏi, lời Thợ cả. Sửa lời văn ở đây.
- `js/ve.js`, `js/canh.js`: vẽ canvas. `js/giao-dien.js`: màn chơi, lưu tiến trình. `js/am-thanh.js`: WebAudio.
- Thiết kế và lý do: `THIET_KE.md`. Nguồn công thức: `docs/SOURCES.md`. Chỗ ghi `[QT]` trong mã là quy tắc định tính, không có nguồn số.
- Ba sao = đủ tiêu chí + trong ngân sách + soi NDT đúng + không còn lỗi quy trình.

## 3. Còn tồn tại
- Hệ số Ac1/Ac3 ghi theo trí nhớ, cần kiểm chứng (đã đánh dấu ở SOURCES).
- Đường ram thép dao không gỉ (13Cr, 440) là định tính.
- Chưa thử trên điện thoại thật, Safari, Firefox; âm thanh chưa ai nghe bằng tai; chưa thử trình đọc màn hình.

## 4. Gợi ý phát triển
1. Nhờ 2–3 người không chuyên chơi thử, ghi chỗ họ kẹt; xem đơn 9 và 10 có quá khó không.
2. Lò cao 3D xoay được trong Sổ phép (đã để lại theo kế hoạch).
3. Đơn hàng mới: ray tàu, thép kết cấu cầu, vỏ tàu; thêm bước hàn và ảnh hưởng nhiệt.
4. Link hai chiều với bài Vật liệu và các bài phương pháp NDT.

## 5. Kinh nghiệm
- `package.json` là `type: module`: bộ thử nạp mô hình qua `globalThis`, không dùng `module.exports`.
- Mỗi lần đổi mô hình phải chạy cả hai bộ thử: đổi một hệ số có thể làm gợi ý của đơn khác không còn đủ thắng.
- Phép thử "chỉ nghe Thợ cả" bắt được lỗi mà thử bằng công thức mẫu bỏ sót.
- Kiểm tra vòng đầu nên cho thử mẻ cực đoan ở Lò tự do sớm; lỗi xếp loại inox chỉ lộ ở đó.
