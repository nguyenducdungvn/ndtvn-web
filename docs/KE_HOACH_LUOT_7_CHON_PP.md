# Kế hoạch lượt 7 – Công cụ "Chọn phương pháp NDT" (ndtvn.com)
Vai: Agent chủ · 18/12/2026 · Trạng thái: chờ anh Dũng duyệt

## 1. Công cụ làm gì
Trang mới `/chon-phuong-phap/`. Người đọc trả lời 4 câu, công cụ xếp hạng 16 phương pháp đã có bài, mỗi gợi ý kèm 1–2 câu lý do và link sang bài.
1. **Vật liệu:** thép cacbon/hợp kim thấp (sắt từ) · thép không gỉ austenit, nhôm, đồng (dẫn điện, không sắt từ) · composite, nhựa · bê tông (chỉ ghi "ngoài phạm vi site", không gợi ý chi tiết).
2. **Khuyết tật cần tìm:** nứt · rỗ khí, xỉ, không ngấu (mối hàn) · ăn mòn, mỏng thành · tách lớp · rò rỉ.
3. **Vị trí:** hở bề mặt · gần bề mặt (≤ vài mm) · bên trong.
4. **Điều kiện:** chỉ tiếp cận một phía · bề mặt nóng · cần ảnh lưu hồ sơ · vật đang vận hành chịu tải (mỗi ý bật/tắt).

## 2. Cách chấm
- Bảng luật cứng viết tay trong `src/data/chon-phuong-phap.ts`: mỗi PP có "loại trừ" (ví dụ MT loại trừ vật liệu không sắt từ, PT loại trừ khuyết tật không hở bề mặt) và "phù hợp" theo từng ô.
- Kết quả chia 3 nhóm: **Phù hợp nhất** · **Dùng được, có hạn chế** · **Không phù hợp (vì sao)**. Không hiện điểm số giả chính xác.
- Mọi luật dựa trên nội dung 16 bài đã duyệt; không thêm số liệu mới. Agent kiểm tra đối chiếu từng luật với bài tương ứng.
- Dòng cảnh báo cố định: "Chỉ để tham khảo khi học. Chọn phương pháp thật phải theo tiêu chuẩn, quy phạm áp dụng và người có chứng chỉ phù hợp."

## 3. Giao diện
- Một trang, chạy hoàn toàn trên trình duyệt (không máy chủ, không lưu dữ liệu người dùng), nút lớn ≥ 44 px, dùng tốt ở 380 px; kết quả đổi ngay khi bấm, aria-live đọc tóm tắt.
- Hai giọng: phần lý do có bản Chuẩn mực và Dân dã theo nút chọn giọng có sẵn.
- 3 ví dụ bấm nhanh: "mối hàn ống thép, tìm nứt bên trong", "ống trao đổi nhiệt đồng thau, ăn mòn", "tấm composite, tách lớp".
- Link từ trang chủ, trang /phuong-phap/ và chân trang.

## 4. Quy trình
Agent chủ viết bảng luật → 1 Agent triển khai làm trang + giao diện → Agent kiểm tra chấm (luật đúng với bài, A3 hai giọng, 380 px, phím Tab, aria-live) tối đa 3 vòng → PR, anh duyệt gộp. Ước tính ~5 USD.

## 5. Câu hỏi (anh trả lời gộp, hoặc bấm "Duyệt theo đề xuất")
1. Tên trang: (a) "Chọn phương pháp NDT" – đề xuất; (b) "Nên dùng phương pháp nào?".
2. Bê tông: (a) ghi "ngoài phạm vi" – đề xuất; (b) bỏ hẳn lựa chọn này.
3. Có hiện nhóm "Không phù hợp (vì sao)": (a) có, vì giúp hiểu giới hạn từng PP – đề xuất; (b) chỉ hiện PP phù hợp.
4. Có thêm nút "Cần tư vấn thực tế" dẫn về trang /can-ndt-hoac-dao-tao/ (đã có): (a) có, đặt dưới kết quả – đề xuất; (b) không.
