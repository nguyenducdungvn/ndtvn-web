# Nhật ký kiểm tra (Agent kiểm tra)

| Gói | Vòng | Kết quả | Số lỗi (NT/TB/Nhẹ) | Ghi chú |
|---|---|---|---|---|
| G01+M01 (bài mẫu UT + A-scan) | 1 | KHÔNG ĐẠT | 0/5/5 | Dân dã thiếu "sóng dọc/sóng ngang"; rỗ khí, xỉ xếp nhầm vào "phát hiện tốt"; câu Dân dã quá dài, ví von dưa hấu chưa chuẩn; minh hoạ đặt sai thứ tự khuôn; chữ cam trên nền sáng không đạt tương phản; một số lỗi nhẹ về trợ năng, CLS, thuật ngữ, description dài |
| G01+M01 | 2 | ĐẠT | 0/0/1 | Đã sửa 5 lỗi TB và phần lớn lỗi nhẹ. Còn: độ dài bài ngắn hơn gợi ý cũ → điều chỉnh STYLE_GUIDE (700–1.200 / 600–900 từ), chờ anh Dũng duyệt |
| G02+M02 (RT + suy giảm tia X) | 1 | ĐẠT | 0/2/4 | Đã sửa: mục An toàn bức xạ hạ xuống H3; nhãn chữ đổi #7A3A0C; thống nhất "tương phản tốt hơn" |
| G03+M03 (MT + từ thông rò) | 1 | ĐẠT | 0/1/5 | Đã sửa: đường sức tách đối xứng quanh vết nứt; aria-live |
| G04+M04 (PT + mao dẫn) | 1 | KHÔNG ĐẠT | 1/2/5 | Dân dã thiếu ý "rò rỉ xuyên thành"; "ba nhóm" nhưng liệt kê 4; khung nhìn từ trên tràn trên di động |
| G04+M04 | 2 | ĐẠT | 0/0/3 | Agent chủ sửa 3 lỗi chặn + nguồn ASTM; chụp lại di động 390 px ổn |
| Chung | — | — | — | Sửa cả 4 minh hoạ: bố cục dọc theo matchMedia(min-width: 560px) cho khớp CSS |
| G05 (VT) | 1 | ĐẠT | 0/0/3 | Sửa "cháy chân" → "cháy thủng (burn-through)", "rỉ" → "gỉ", rút description |
| G06+M05 (ET + dòng xoáy) | 1 | ĐẠT | 0/2/5 | Sửa: cuộn dây bị cắt khi nhấc đầu dò lớn; "composite sợi thuỷ tinh"; vòng dòng xoáy sát mặt ở tần số cao |
| G07+M06 (LT + bọt khí) | 1 | ĐẠT | 0/1/5 | Sửa: đồng hồ áp suất đè chữ trên di động; dừng hoạt ảnh khi hết áp; câu Dân dã |
| G08 (Tổng quan NDT) | 1 | ĐẠT có điều kiện | 0/2/1 | Sửa: ký tự lạ "XX", thiếu đoạn lịch sử ở bản Chuẩn mực; câu/đoạn Dân dã quá dài; thêm Nobel 1901 |
| M07+M08 (3D đầu dò góc, PAUT) | 1 | ĐẠT | 0/1/3 | Sửa: giới hạn khoảng cách đầu dò ≤ 85 mm; ảnh dự phòng; bỏ aria-live đọc dồn. Chunk three ≈ 185 KB gzip, tải động |
| G09 (NDT và y tế) | 1 | ĐẠT | 0/0/3 | Bổ sung tiếng Anh CT/MRI ở Dân dã; bỏ nhận định y khoa không nguồn |
| G10 (Nghề NDT) | 1 | KHÔNG ĐẠT | 0/1/3 | Diễn đạt sai ASNT NDT Level III / ACCP; câu dài; thêm TCVN 5868:2018 ≡ ISO 9712:2012 |
| G10 | 2 | ĐẠT | 0/0/0 | Agent chủ sửa theo danh sách |
| G11 (Thuật ngữ 65 mục + Hỏi đáp) | 1 | ĐẠT | 0/0/3 | Sửa ẩn chữ cái rỗng khi lọc; "Chờ thấm" khớp bài PT; "Giám định không phá huỷ (NDI)" thay "Thanh tra" |
| G12 (Trang PHATECO/PNIC) | 1 | ĐẠT | 0/0/3 | PHATECO lấy từ phateco.com, anh Dũng đã duyệt 07/12; PNIC chưa có nguồn nên không hiển thị chi tiết |
| G13 Lighthouse (mobile, máy chủ thử cục bộ) | — | ĐẠT | — | Trang chủ 100/100/100/100; bài UT 96/100/100/100 (LCP 2,0 s, CLS 0,075, TBT 0); thuật ngữ 98/100/100/100; tổng quan 99/100/100/100. Thêm public/_headers cache cho /_astro |
| M01, M07, M08 (vẽ lại đầu dò theo yêu cầu anh Dũng) | 1 | ĐẠT (Agent chủ kiểm qua ảnh chụp) | — | Đầu dò thẳng: đầu nối, vỏ, tinh thể, tấm bảo vệ, chất tiếp âm. Đầu dò góc: nêm nhựa, góc tới theo Snell đổi theo 45/60/70°, tinh thể trên mặt nghiêng, vỏ, đầu nối, vạch điểm ra tia, tia trong nêm. PAUT: 16 phần tử trên nêm 55°, cáp |
| T01 Lịch dương – âm + bộ đếm lượt xem + trang thống kê | 2 | ĐẠT | — | Vòng 1 KHÔNG ĐẠT (7 lỗi: đường dẫn `//` chèn link ngoài, chưa chặn Origin lạ, UPDATE ngoài batch, nút lịch < 44px, thiếu ghi quyền token, câu quyền riêng tư). Agent chủ sửa hết, thử lại Worker cục bộ: Origin lạ → 403, đường dẫn lạ → /khac/. Âm lịch đúng Tết 2023–2026, 01/01/2000 Mậu Ngọ |
| Lượt 0–1 (khung Kiến thức nền, chia nhóm PP, bài Điện + minh hoạ DienCoBan 3 thẻ) | 1 | KHÔNG ĐẠT | 0/3/10 | Nguồn chưa ghi SOURCES; nhãn trục I khi Imax=3; chữ canvas bị cắt ở 360 px; hai giọng lệch 7 ý nhỏ; nhôm 65→64 %IACS; thuật ngữ thiếu tiếng Anh; ngày, title dài |
| Lượt 0–1 | 2 | KHÔNG ĐẠT | 0/1/1 + 1 lỗi mới | Lỗi mới do sửa: dòng chữ bước 1 hiện ở mọi bước (thiếu ngoặc if); đoạn Dân dã 5 câu |
| Lượt 0–1 | 3 | ĐẠT (Agent chủ kiểm qua build + ảnh chụp 1200 px và 380 px) | 0/0/0 | Mục liên quan "Từ (sắp có)" giữ theo cách làm chung của dự án |
| Lượt 2 – PAUT + MangPha | 1 | KHÔNG ĐẠT | 0/4/4 | Đoạn Dân dã 5 và 7 câu; mở bài Dân dã thiếu ý ứng dụng; select < 44 px; nhãn A-scan đè |
| Lượt 2 – PAUT + MangPha | 2 | ĐẠT | 0/0/0 | |
| Lượt 2 – AE + PhatXaAm | 1 | KHÔNG ĐẠT | 0/3/4 | Câu Dân dã > 20 chữ; dải tần 20 kHz–2 MHz chưa ghi SOURCES (nguồn EN 13554); Dân dã thiếu biến dạng dẻo, cọ xát |
| Lượt 2 – AE + PhatXaAm | 2 | KHÔNG ĐẠT | 0/1/1 | Tách câu sinh 2 đoạn 5 câu; "hit" chưa giải nghĩa ở Dân dã |
| Lượt 2 – AE + PhatXaAm | 3 | ĐẠT | 0/0/0 | |
| Lượt 2 – IRT + NhietHongNgoai | 1 | ĐẠT | 0/2/5 | Agent chủ vẫn sửa: câu Dân dã dài; giải thích sai chiều ε ở thẻ 2; LWIR/MWIR tiếng Anh; nhãn d; aria-live đọc liên tục |
| Lượt 2 – IRT + NhietHongNgoai | 2 | KHÔNG ĐẠT | 0/1/1 | 2 đoạn Dân dã 5 câu; lý do khi sai số < 1 °C |
| Lượt 2 – IRT + NhietHongNgoai | 3 | ĐẠT | 0/0/0 | Cả 3 trang: 0 lỗi console, không tràn ngang 380 px, không link gãy, gói 2D 5,9–7,3 KB nén |
| Lượt 3 – DR/CR + BucXaSo | 1 | ĐẠT | 0/1/7 | Thẻ 3 mâu thuẫn "rỗ khí nhạt" mà "thấy dây IQI"; câu an toàn Dân dã |
| Lượt 3 – MFL + RoTuThong | 1 | KHÔNG ĐẠT | 1/1/5 | "Cảm biến phụ, ví dụ ET" chưa có nguồn (bỏ ví dụ); lời giải thích khoảng nhấc sai với mặt trên |
| Lượt 3 – Từ, Sóng, Âm (nền) | 1 | ĐẠT | 0/1/13 | Sóng: câu PAUT đặt sau ý phách (sai ý); các lời giải thích minh hoạ Từ, Âm; cacbon/carbon |
| Lượt 3 – cả 5 gói | 2 | ĐẠT | 0/0/2 | Agent chủ sửa thêm chữ "vài milimét" (MFL); 0 lỗi console, không tràn ngang 380 px |
| Lượt 4 – Nguyên tử + NguyenTu | 1 | KHÔNG ĐẠT | 1/0/5 | Co-60 1,17/1,33 MeV chỉ có nguồn thứ cấp (bỏ số) |
| Lượt 4 – Tia X + TiaXCoBan | 1 | KHÔNG ĐẠT | 1/0/6 | Vạch K vonfram 60–70 keV chưa có nguồn (bỏ số, dẫn bảng NIST) |
| Lượt 4 – Vật liệu + VatLieu | 1 | KHÔNG ĐẠT | 1/1/6 | Câu RT vết nứt sai chiều; chữ canvas bước 2 bị cắt ở 380 px. Phát hiện kèm: bài RT và DR/CR đã đăng có cùng lỗi sai chiều, Agent chủ đã sửa |
| Lượt 4 – Mao dẫn + MaoDan | 1 | ĐẠT | 0/1/4 | Cột chất lỏng vẽ thành hình nêm (beginPath trong khum()) |
| Lượt 4 – cả 4 gói + RT, DR/CR | 2 | ĐẠT | 0/1/3 | Đoạn Dân dã RT 6 câu (Agent chủ tách); còn nhẹ: nhãn h ở thẻ 3 Mao dẫn sát ống |
| Lượt 5 – gói A (7 bài cũ) + B1 TruongGanXa + B2 BotTu + B3 OngBobbin | 1 | ĐẠT | 0/0/8 | Agent chủ sửa: 3 mô tả ngoặc cho khớp bài nền; nhãn chồng/cắt ở 380 px (UT, MT); "Phun bột" cập nhật aria-live. Còn nhẹ, để sau: chữ "minh hoạ" trên hình thẻ 2 OngBobbin, mô tả kiểu cuộn dây khi ở đoạn ống lành |
| Lượt 6 – TOFD, ECA, CT + link chéo | 1 | ĐẠT | 0/1/6 | TB: nguồn ISO 15708 ghi "(trang iso.org)" dù chỉ thấy tên qua tìm kiếm → Agent chủ đổi nhãn "cần kiểm chứng", bỏ năm bản. Nhẹ đã sửa: nêu tên Waygate, nguồn 50 mm, ghi chú hướng dòng ECA, chú thích chỉ số tương quan CT, thống nhất tên TOFD |
| Lượt 7 – công cụ chọn PP | 1 | KHÔNG ĐẠT | 1/4/3 | description 168 ký tự; UT "nhôm, đồng làm được"; TOFD × không sắt từ thiếu luật; LT × ăn mòn quá chặt; RT/MT × tách lớp lý do mâu thuẫn |
| Lượt 7 – công cụ chọn PP | 2 | KHÔNG ĐẠT | 1/1/2 | PAUT × tách lớp "tốt" không có trong bài; lý do VT "sát bề mặt"; lý do RT/CT vận hành, một phía. Agent chủ sửa cả 3, kiểm lại ví dụ 3 và build: 0 lỗi |
| Lượt 8 – Siêu âm y tế, X-quang/CT y tế, MRI, trang /y-te/ | 1 | ĐẠT | 0/1/15 | TB: lời giải thích MRI TR ngắn/TE dài nói "triệt tiêu" mâu thuẫn số; đã sửa. Nhẹ đã sửa: thuật ngữ tiếng Anh HIFU, TR/TE, DR; John Reid; câu dài; ghi "minh hoạ" cho kV thẻ 2 X-quang |
| Lượt 9 – Nội soi, ảnh nhiệt, y học hạt nhân, trang /y-te/ | 1 | ĐẠT | 0/2/5 | TB: λmax da ghi 9,4–9,5 µm (đúng 9,3–9,5); thẻ 2 ảnh nhiệt gán "cơ thể người" cho mọi nhiệt độ LWIR. Nhẹ: độ rọi "0 %", câu kim loại bóng khi ε thật cao, câu trùng phùng PET. Agent chủ đã sửa hết |
| Lượt 10 – 3 bài ứng dụng + trang mục | 1 | ĐẠT | 0/1/9 | TB: bài pig thiếu mục "Thiết bị" → đổi tên mục. Nhẹ đã sửa: "phát hiện tốt nứt" viết tuyệt đối, năm SP0102, tên mục trong lời giải ôn tập, lời khuyên giảm tần số với sét ẩm, decimét/centimet, ngưỡng 75 mm C876 ghi cần kiểm chứng, chú thích số minh hoạ GPR |
| Lượt 10 – nút lên đầu trang, ôn tập, ảnh bìa, menu | 1 | KHÔNG ĐẠT | 0/2/6 | TB: SVG ảnh bìa role=img giấu link với trình đọc màn hình → role=group; menu thiếu đánh dấu mục đang chọn → aria-current + gạch chân cam. Nhẹ đã sửa: nhiễu câu 6 Điện và câu 6 UT, nhãn MRI ↔ từ trường, ngày cập nhật định dạng vi-VN, focus sang kết quả sau khi chọn. Còn lại (ghi nhận): đáp án đúng hay dài nhất ở một số bài; chấm tròn ảnh bìa nhỏ trên điện thoại (đã có danh sách thay thế) |
| Lượt 11 – PEC, QSR, nút về ảnh bìa | 1 | ĐẠT | 0/2/6 | TB: 2 câu ôn tập PEC có đáp án đúng dài gấp >1,5 lần (rút gọn); QSR mục Ứng dụng nêu ngành không nguồn (đổi thành CUPS + cần kiểm chứng). Nhẹ đã sửa: tên mục trong lời giải, nhãn canvas bị cắt 380 px, ISO 20669 cần kiểm chứng phạm vi, "Phát hiện tốt" → "Đo được", nhiễu câu 4 QSR, "Hình bên" → "Các thanh bên dưới" |
| Lượt 12 – Tra cứu, 6 máy tính | 1 | KHÔNG ĐẠT (bảng) / ĐẠT (máy tính, menu, link) | 0/1/9 | TB: độ dẫn điện chì 4,5 MS/m không khớp nguồn → bỏ hàng. Nhẹ đã sửa: câu suy đoán lệch nguồn bức xạ, chú thích giá trị giữa khoảng, nhãn "loại NL", câu Snell khi không có góc tới hạn 1, title bảng. Còn: hệ số 0,51 cần kiểm chứng; số rất lớn hiện dài |
| Lượt 13 – Vi ba, Lịch sử NDT | 1 | ĐẠT | 0/1/6 | TB: ý Hoke 1917 lệch giữa hai giọng → nói rõ từ trường, tiền thân hạt từ. Nhẹ đã sửa: nêu Evident là nguồn ghi 1945, "máy xách tay", câu VNA dài. Còn: nguồn PMC/DOAJ bị proxy chặn với Agent kiểm tra (Agent triển khai đã đọc) |
| Lượt 14 – Chuyên đề UT: đầu dò và chùm tia; tiếp xúc và nhúng | 1 | ĐẠT | 0/1/6 | TB: 7 câu Dân dã > 20 chữ, 1 đoạn 5 câu → đã tách. Nhẹ đã sửa: dải 0,5–10 MHz gán đúng Evident (không phải Olympus), "kim loại mỏng nhất" khớp hai giọng, bỏ chữ "nhanh" không có nguồn, thêm (couplant), (far field), ẩn nhãn 0,6N/0,8N khi chùm ngắn, bề rộng tiêu điểm "dưới 0,1 mm". Giữ: dải Mode 3 0,15–12,5 mm là dải chiều dày (Evident ghi rõ) |
| Lượt 15 – rà soát, sửa lỗi, nâng cấp 6 bài + 6 minh hoạ | 1 | KHÔNG ĐẠT | 1/4/9 | NT: bỏ nhãn "cần kiểm chứng" khi SOURCES chưa ghi nguồn đã mở (đã mở và ghi đủ). TB: ngưỡng hiện 7 phút lệch bài; thang độ nhạy xà phòng, heli; RT với nứt đứng quá lạc quan. Agent chủ đã sửa cả 14 |
| Lượt 15 | 2 | KHÔNG ĐẠT | 1/0/0 | Bóng số 1 và 7 rơi ngoài phim ở BayPhuongPhap3D. Agent chủ nâng nguồn, mở rộng phim, chụp lại hai cỡ màn hình: đạt |
| Phù Thuỷ Hợp Kim (trò chơi luyện thép) | 1 | KHÔNG ĐẠT | 17 lỗi | Gợi ý 6 đơn không đủ thắng; 304 ra mactenxit; "quên ram" vô lý; khuyết tật không cảnh báo; kẹt khi xoay màn hình; bản lưu hỏng. Đã sửa hết |
| Phù Thuỷ Hợp Kim | 2 | KHÔNG ĐẠT | 1/2/6 | Nặng: thép dao inox 13Cr, 440 bị xếp austenit ở Lò tự do; TB: silic ngược chiều, chữ đè ở 390 px. Đã sửa hết |
| Phù Thuỷ Hợp Kim | 3 | ĐẠT | 0/1/2 | Đường ram thép dao inox, quá nhiệt, ngưỡng carbon: Agent chủ đã sửa, kiểm bằng bộ thử 252/252 |
