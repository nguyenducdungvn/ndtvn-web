# HƯỚNG DẪN VĂN PHONG VÀ TRÌNH BÀY ndtvn.com

Trạng thái: chờ duyệt. Agent triển khai đọc file này trước mỗi gói. Bài mẫu UT (sau khi anh duyệt) là khuôn chính thức.

## 1. Quy tắc chung cho cả hai giọng
1. Tiếng Việt đủ dấu, Unicode NFC, file UTF-8.
2. Cách viết thống nhất: **phá huỷ, khuyết tật, sức khoẻ, kiểm tra không phá huỷ**; "kỹ thuật", "kỹ thuật viên" (y dài).
3. Thuật ngữ lần đầu: tiếng Việt kèm tiếng Anh và viết tắt trong ngoặc, ví dụ *siêu âm (Ultrasonic Testing – UT)*. Từ lần hai dùng tên Việt hoặc viết tắt.
4. **Hai giọng cùng sự thật**: cùng số liệu, cùng đơn vị, cùng danh sách ưu/nhược điểm, cùng tiêu chuẩn. Chỉ khác cách diễn đạt.
5. Không bịa số liệu, tên tiêu chuẩn, thông tin đơn vị. Chưa chắc → ghi `<!-- cần kiểm chứng -->` và không đưa vào bản phát hành.
6. Không chép nguyên văn asnt.org, ndt.net, ndt-ed.org; tự diễn đạt lại; liệt kê ở mục "Nguồn tham khảo" cuối bài.
7. Đơn vị đo theo SI, dấu phẩy thập phân kiểu Việt (2,25 MHz), khoảng trắng giữa số và đơn vị (5 mm).
8. Ví dụ ứng dụng ưu tiên: dầu khí, nhiệt điện, cơ khí chế tạo.
9. Tên đơn vị (PHATECO, PNIC) chỉ xuất hiện trong khối gợi ý cuối bài và trang riêng, ghi rõ "ví dụ".

## 2. Giọng Chuẩn mực (mặc định, mức kỹ thuật viên cấp 1–2)
- Câu trung tính, chủ ngữ rõ; tránh "chúng ta", "bạn" trừ phần hướng dẫn.
- Dùng đại lượng và đơn vị chính xác (tần số MHz, vận tốc m/s, độ dày mm).
- Nêu tiêu chuẩn khi chắc chắn, ghi mã đầy đủ (ví dụ ISO 9712).
- Độ dài gợi ý: 700–1.200 từ mỗi bài phương pháp (không tính phần dùng chung).
- Ví dụ câu: "Đầu dò phát xung siêu âm vào vật liệu; khi gặp bề mặt có trở kháng âm khác biệt, một phần năng lượng phản xạ về đầu dò và hiển thị thành xung trên màn hình A-scan."

## 3. Giọng Dân dã
- Xưng "mình – bạn", câu ngắn (≤ 20 chữ), mỗi đoạn ≤ 4 câu.
- Mỗi khái niệm khó có một ví von đời thường, nhưng **ví von không được sai khoa học** (nếu ví von chỉ đúng một phần, nói rõ phần nào khác).
- Thuật ngữ vẫn giữ (kèm giải thích ngay sau), không né thuật ngữ.
- Độ dài gợi ý: 600–900 từ.
- Ví dụ câu: "Giống như bạn hét vào vách núi rồi nghe tiếng vọng. Máy siêu âm 'hét' một tiếng rất cao vào thép, rồi đo xem bao lâu tiếng vọng quay về."

## 4. Khuôn bài phương pháp (cả hai giọng theo cùng thứ tự)
1. Mở bài ngắn: phương pháp này giải quyết việc gì
2. Nguyên lý
3. Thiết bị
4. Quy trình cơ bản
5. Phát hiện được gì, không phát hiện được gì
6. Ưu điểm và nhược điểm (bảng)
7. Tiêu chuẩn tham chiếu (chỉ tên chắc chắn)
8. Ứng dụng (dầu khí, nhiệt điện, cơ khí…)
9. Minh hoạ tương tác (dùng chung cho hai giọng)
10. Hỏi đáp (3–5 câu, dùng cho dữ liệu FAQPage)
11. Bài liên quan · Khối "Cần NDT hoặc đào tạo?" · Nguồn tham khảo

Phần dùng chung (bảng ưu nhược, minh hoạ, FAQ, nguồn) đặt ngoài khối giọng để không lặp nội dung.

## 4b. Khuôn bài Kiến thức nền (/kien-thuc-nen/, mẫu: bài Điện, duyệt 07/12/2026)
1. Mở bài: vì sao người làm NDT cần kiến thức này, phương pháp nào dùng
2. Các khái niệm theo thứ tự từ dễ đến khó (mỗi khái niệm một mục H2, đủ các mục con như nde-ed.org có)
3. "<Chủ đề> trong các phương pháp NDT": mỗi phương pháp một gạch đầu dòng
4. Lưu ý an toàn nếu có
5. Phần chung ngoài khối giọng: bảng tóm tắt đại lượng (ký hiệu, đơn vị, công thức) → minh hoạ tương tác → hỏi đáp → bài liên quan → gợi ý → nguồn
Frontmatter: `nhom: Kiến thức nền`, `nhom_url: /kien-thuc-nen/`; bật `co: true` cho mục đó trong `src/data/phuong-phap.ts`. Title có dấu hai chấm phải đặt trong ngoặc kép (YAML). Title ≤ 60 ký tự, description ≤ 160.

## 5. Bài y tế
- Mở đầu và cuối bài có miễn trừ trách nhiệm: "Nội dung chỉ nhằm mục đích giáo dục, không thay thế chẩn đoán hay tư vấn của bác sĩ."
- So sánh nguyên lý với NDT công nghiệp; không đưa lời khuyên chẩn đoán, điều trị, liều bức xạ cụ thể cho cá nhân.

## 6. Giao diện
- Màu: xanh dương kỹ thuật `#1E4E8C` (chủ đạo), cam nhấn `#E8772E`, nền `#FFFFFF` / `#F5F7FA`, chữ `#1A1F2B`. Mọi cặp chữ–nền đạt tương phản WCAG AA (≥ 4,5:1); cam chỉ dùng cho nút và điểm nhấn, chữ trên nền cam dùng màu đậm.
- Font Be Vietnam Pro 400 và 600; cỡ chữ thân bài 17–18 px trên di động, dòng cao 1,7.
- Nút chuyển giọng: thanh gạt hai lựa chọn "Chuẩn mực | Dân dã" ở đầu bài, cố định khi cuộn trên di động.
- Mục lục bài tự sinh từ tiêu đề H2.

## 6a. Thương hiệu (duyệt 07/12/2026)
- Logo: biểu tượng xung vọng (A-scan) + chữ "NDT" xanh #1E4E8C, "VN" đỏ #C8102E, sao vàng #FFCD00 chồng giữa V và N. File ở `public/thuong-hieu/`; sinh lại bằng công cụ `tao-logo.py` (thư mục dự án `ndtvn/cong-cu/`). Đỏ và vàng chỉ dùng trong logo, không dùng cho giao diện.
- Khẩu hiệu: "Kiến thức NDT cho người Việt – dễ hiểu, đúng chuẩn."
- Tầm nhìn, sứ mệnh, giá trị: xem trang `/gioi-thieu/`. Khi chọn đề tài mới, ưu tiên bài phục vụ ít nhất một trong ba nhóm người đọc của sứ mệnh.

## 7. Minh hoạ tương tác
- Một tiêu đề, một câu mô tả, 1–3 thanh kéo tham số có nhãn và đơn vị, vùng hiển thị, chú thích.
- Dòng ghi chú bắt buộc: "Minh hoạ khái niệm, không phải mô hình tính toán kỹ thuật."
- 2D: SVG hoặc Canvas thuần, không thư viện; gói ≤ 15 KB nén. 3D: Three.js tải lười, gói riêng ≤ 200 KB nén.
- Chạm được trên điện thoại (vùng chạm ≥ 44 px), có `aria-label`, có ảnh tĩnh dự phòng, dừng chuyển động khi `prefers-reduced-motion`.

## 8. Tên file, URL, commit
- Tên file và URL: không dấu, chữ thường, gạch ngang (`sieu-am-ut.mdx`).
- Commit tiếng Việt có dấu, ngắn: `G02: thêm bài chụp ảnh bức xạ RT`.
