# KẾ HOẠCH MỞ RỘNG NỘI DUNG – ndtvn.com

Trạng thái: **chờ anh Dũng duyệt** · Vai: Agent chủ · Ngày: 07/12/2026
Yêu cầu gốc (anh Dũng, 07/12 23:57): viết bổ sung thêm; thêm trước một phương pháp NDT đại diện cho mỗi nhóm; thêm phần kiến thức nền tảng (điện, từ, cấu tạo nguyên tử…); chất lượng ít nhất ngang nde-ed.org. (Lịch âm/dương và bộ đếm lượt xem do luồng khác làm.)

## 1. nde-ed.org đang có gì (xem bằng trình duyệt ngày 07/12/2026)
- **Kỹ thuật NDE** (8 mục): Siêu âm, Hạt từ, Dòng xoáy, Vi ba – sóng milimét, Chụp ảnh bức xạ, Thẩm thấu, Phát xạ âm, Nhiệt (thermography).
- **Vật lý của NDE** (8 mục): Nguyên tử và nguyên tố · Điện · Từ · Sóng · Âm · Tia X · Vật liệu và quá trình · Mao dẫn.
- ndtvn hiện có 7 PP cơ bản (UT, RT, MT, PT, VT, ET, LT); **thiếu hẳn** Phát xạ âm, Nhiệt, Vi ba và toàn bộ phần Vật lý.

## 2. Đề xuất A – Nhóm phương pháp và PP đại diện thêm trước
Chia trang /phuong-phap/ theo nhóm nguyên lý vật lý (cách chia phổ biến trong tài liệu NDT, tham khảo nde-ed.org):

| Nhóm | Đã có | Thêm trước (đại diện) | Lý do chọn |
|---|---|---|---|
| Âm học – siêu âm | UT | **Siêu âm mảng pha (PAUT)** | Phổ biến nhất trong dầu khí, nhiệt điện; đã có minh hoạ 3D quạt quét |
| Phát xạ âm | — | **Phát xạ âm (AE)** | Nhóm nde-ed có, ndtvn chưa có; dùng cho bồn bể, bình áp lực |
| Bức xạ | RT | **Chụp ảnh bức xạ số (DR/CR)** | Xu hướng thay phim |
| Điện từ | MT, ET | **Rò từ thông (MFL)** | Đáy bồn, đường ống – sát ngành dầu khí |
| Nhiệt | — | **Nhiệt hồng ngoại (IRT)** | Nhóm nde-ed có; điện, nhiệt điện, composite |
| Quang học, bề mặt | VT, PT | (đủ, chưa thêm) | — |
| Rò rỉ | LT | (đủ, chưa thêm) | — |

→ **5 bài mới**, mỗi bài hai giọng + ít nhất 1 minh hoạ đạt `CHUAN_MINH_HOA.md` (kể chuyện từng bước + phần tự tay làm). Vi ba – sóng milimét để đợt sau (ít dùng ở VN).

## 3. Đề xuất B – Mục mới "Kiến thức nền" (/kien-thuc-nen/)
8 bài theo đúng 8 mục Vật lý của nde-ed, mỗi bài hai giọng, mức KTV cấp 1–2, có liên kết sang phương pháp dùng kiến thức đó:

| # | Bài | Minh hoạ tương tác dự kiến | Dùng cho PP |
|---|---|---|---|
| 1 | Nguyên tử và nguyên tố | Mô hình nguyên tử chọn nguyên tố (Z), đồng vị phóng xạ và chu kỳ bán rã (Ir-192, Co-60) | RT |
| 2 | Điện | Mạch định luật Ôm (kéo U, R → I); dòng xoay chiều, tần số | ET, MT |
| 3 | Từ | Nam châm và đường sức; vòng từ trễ B–H (kéo H) | MT, MFL, ET |
| 4 | Sóng | Sóng dọc/ngang hoạt hình; λ = v/f, kéo tần số thấy bước sóng đổi | UT, PAUT |
| 5 | Âm | Phản xạ, khúc xạ Snell, góc tới hạn tại mặt nước–thép (kéo góc tới) | UT, PAUT, AE |
| 6 | Tia X và bức xạ | Phổ điện từ; ống tia X kéo kV, mA thấy phổ đổi; nguyên tắc an toàn bức xạ | RT, DR/CR |
| 7 | Vật liệu và quá trình | Mạng tinh thể BCC/FCC 3D; đường cong ứng suất–biến dạng; khuyết tật sinh ra khi hàn, đúc, rèn, mỏi | Mọi PP |
| 8 | Mao dẫn | Ống mao dẫn, góc tiếp xúc, độ rộng khe → độ cao dâng | PT |

Số liệu (vận tốc âm, chu kỳ bán rã, hằng số) chỉ lấy từ nguồn ghi ở `SOURCES.md` hoặc thư viện E:\0_KhoKienThuc\Thu-vien-NDT; chưa chắc thì ghi "cần kiểm chứng" và không phát hành.

## 4. Đề xuất C – "Viết bổ sung thêm" cho bài cũ
Bổ sung 7 bài cơ bản (mỗi bài vài đoạn, sửa bằng phần thay đổi): mục "Kiến thức nền cần biết" liên kết sang mục B; nếu anh muốn, thêm phần nợ minh hoạ UT trường gần/xa – độ loe chùm tia, MT bột từ hoạt hình.

## 5. Cách làm, thứ tự và chi phí
Quy trình như cũ: Agent triển khai (Sonnet, 3 gói song song) → Agent kiểm tra (Sonnet) chấm ĐẠT/KHÔNG ĐẠT, tối đa 3 vòng → Agent chủ sửa lỗi nhỏ → PR vào main, anh duyệt gộp.

| Lượt | Gói | Ước tính |
|---|---|---|
| 0 | Khung: trang /kien-thuc-nen/, chia nhóm ở /phuong-phap/, menu, dữ liệu | ~2 USD |
| 1 | Bài mẫu Kiến thức nền "Điện" + minh hoạ mẫu (duyệt khuôn) | ~3 USD |
| 2 | 3 bài PP: PAUT, AE, IRT | ~7 USD |
| 3 | 2 bài PP: DR/CR, MFL + 3 bài nền: Từ, Sóng, Âm | ~9 USD |
| 4 | 4 bài nền: Nguyên tử, Tia X, Vật liệu, Mao dẫn | ~8 USD |
| 5 | Bổ sung bài cũ (mục C) | ~2 USD |

Tổng ≈ 31 USD. Đã dùng ≈ 42 USD (ước tính) → tổng ≈ 73 USD: **vượt mục tiêu 60, dưới trần 100**; qua mốc 50 USD (đã báo). Muốn giữ ≤ 60 thì làm lượt 0–2 trước, các lượt sau ở phiên khác.

## 6. Câu hỏi cần anh trả lời (gộp một lượt)
1. Nhóm và PP đại diện: (a) 5 PP như bảng mục 2 – đề xuất; (b) chỉ 2 nhóm chưa có (AE, IRT); (c) anh chọn khác.
2. Kiến thức nền: (a) đủ 8 bài như mục 3 – đề xuất; (b) 4 bài trước: Điện, Từ, Sóng–Âm, Nguyên tử–Tia X.
3. "Viết bổ sung thêm" là: (a) mục C – bổ sung bài cũ, đề xuất; (b) ý khác (anh ghi rõ).
4. Ngân sách: (a) làm hết, chấp nhận ≈ 73 USD – đề xuất; (b) giữ ≤ 60, làm lượt 0–2 rồi dừng.
5. Thư viện E:\0_KhoKienThuc\Thu-vien-NDT đã có tài liệu chưa? Nếu có, anh cho em quyền đọc ổ E: để đối chiếu số liệu.
