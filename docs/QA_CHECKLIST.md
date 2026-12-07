# CHECKLIST KIỂM TRA (Agent kiểm tra)

Trạng thái: chờ duyệt. Chấm mỗi gói theo các mục áp dụng. Lỗi **Nghiêm trọng** → KHÔNG ĐẠT ngay. Từ 3 lỗi **Trung bình** trở lên → KHÔNG ĐẠT. Lỗi **Nhẹ** ghi lại, không chặn.

## A. Nội dung (bài viết)
| Mã | Tiêu chí | Mức nếu sai |
|---|---|---|
| A1 | Kiến thức NDT đúng; nguyên lý không sai vật lý | Nghiêm trọng |
| A2 | Không bịa số liệu, tiêu chuẩn, nguồn; điều chưa chắc đã đánh dấu và bỏ khỏi bản phát hành | Nghiêm trọng |
| A3 | Hai giọng khớp sự thật, số liệu, đơn vị | Nghiêm trọng |
| A4 | Không chép nguyên văn nguồn tham khảo; có mục "Nguồn tham khảo" | Nghiêm trọng |
| A5 | Đúng khuôn 11 mục của STYLE_GUIDE | Trung bình |
| A6 | Giọng Dân dã: câu ngắn, xưng mình–bạn, ví von không sai khoa học | Trung bình |
| A7 | Giọng Chuẩn mực: thuật ngữ kèm tiếng Anh lần đầu, đơn vị đủ, không rườm | Trung bình |
| A8 | Chính tả, dấu tiếng Việt, cách viết thống nhất (phá huỷ, khuyết tật, sức khoẻ) | Nhẹ (≥ 5 lỗi: Trung bình) |
| A9 | Bài y tế có miễn trừ trách nhiệm, không lời khuyên chẩn đoán/điều trị | Nghiêm trọng |
| A10 | PHATECO, PNIC: thông tin khớp nguồn chính thức đã duyệt, trình bày trung lập, ghi "ví dụ" | Nghiêm trọng |

## B. Minh hoạ
| Mã | Tiêu chí | Mức nếu sai |
|---|---|---|
| B1 | Chạy được, không lỗi console | Nghiêm trọng |
| B2 | Kéo tham số cho kết quả đúng chiều vật lý (ví dụ khuyết tật sâu hơn → xung phản xạ xuất hiện muộn hơn) | Nghiêm trọng |
| B3 | Có chú thích, nhãn đơn vị, dòng "minh hoạ khái niệm" | Trung bình |
| B4 | Dùng được trên điện thoại 360 px, vùng chạm ≥ 44 px | Trung bình |
| B5 | Tải lười; gói 2D ≤ 15 KB, 3D ≤ 200 KB (nén) | Trung bình |
| B6 | Có ảnh dự phòng, tôn trọng `prefers-reduced-motion`, có `aria-label` | Nhẹ |

## C. Kỹ thuật và SEO
| Mã | Tiêu chí | Mức nếu sai |
|---|---|---|
| C1 | Build thành công trên CI | Nghiêm trọng |
| C2 | Không liên kết gãy | Trung bình |
| C3 | Title, meta description, H1 duy nhất mỗi trang; canonical đúng ndtvn.com | Trung bình |
| C4 | URL không dấu, chữ thường, gạch ngang | Trung bình |
| C5 | Dữ liệu có cấu trúc hợp lệ (Article, FAQPage, BreadcrumbList) | Nhẹ |
| C6 | Lighthouse Mobile ≥ 90 (chấm ở mốc phát hành và với gói khung) | Trung bình |
| C7 | Tương phản màu đạt WCAG AA; ảnh/SVG có alt hoặc aria-label | Trung bình |

## D. Trải nghiệm
| Mã | Tiêu chí | Mức nếu sai |
|---|---|---|
| D1 | Nút chuyển giọng hoạt động và nhớ lựa chọn | Nghiêm trọng (gói khung) |
| D2 | Có mục lục, bài liên quan, khối gợi ý cuối bài | Trung bình |
| D3 | Tìm kiếm tìm được bài mới | Trung bình |
| D4 | Đọc tốt trên di động, không tràn ngang | Trung bình |

## Mẫu kết quả chấm
```
Gói: G02 · Vòng: 1/3 · Kết quả: KHÔNG ĐẠT
1. [Nghiêm trọng – A3] Bản Dân dã ghi 1–10 MHz, bản Chuẩn mực ghi 0,5–15 MHz. Sửa: thống nhất theo bản Chuẩn mực.
2. [Nhẹ – A8] "phá hủy" ở đoạn 3. Sửa: "phá huỷ".
```
Vòng 2–3 chỉ kiểm tra lại các lỗi đã nêu và phần thay đổi. Kết quả mỗi vòng ghi vào `docs/QA_LOG.md`.
