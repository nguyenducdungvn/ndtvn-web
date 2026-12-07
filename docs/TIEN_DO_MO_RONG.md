# TIẾN ĐỘ VÀ KINH NGHIỆM – mở rộng nội dung (làm từng lượt)

Kế hoạch gốc: `docs/KE_HOACH_MO_RONG_NOI_DUNG.md` (anh Dũng duyệt 08/12/2026, giờ VN: "triển khai theo hướng hợp lý", không giới hạn ngân sách/thời gian, mỗi ngày một ít; khi anh bảo "làm tiếp" thì làm thêm đúng một lượt).

## Bảng lượt
| Lượt | Nội dung | Trạng thái |
|---|---|---|
| 0 | Khung: `/kien-thuc-nen/`, chia 7 nhóm ở `/phuong-phap/`, menu, trang chủ, dữ liệu `src/data/phuong-phap.ts` | Xong 08/12 |
| 1 | Bài mẫu "Điện" + minh hoạ `DienCoBan.astro` (3 thẻ) | Xong 08/12, QA đạt vòng 3 |
| 2 | 3 bài PP: PAUT, Phát xạ âm (AE), Nhiệt hồng ngoại (IRT) | Chưa làm |
| 3 | 2 bài PP: DR/CR, MFL + 3 bài nền: Từ, Sóng, Âm | Chưa làm |
| 4 | 4 bài nền: Nguyên tử, Tia X, Vật liệu, Mao dẫn | Chưa làm |
| 5 | Bổ sung 7 bài cũ: mục "Kiến thức nền cần biết" + nợ minh hoạ (UT trường gần/xa, MT bột từ, ET ống bobbin) | Chưa làm |

## Cách làm một lượt (đã chạy được)
1. Đọc file này, STYLE_GUIDE (mục 4 cho bài PP, 4b cho bài nền), CHUAN_MINH_HOA.
2. Xem mục lục trang tương ứng trên nde-ed.org bằng trình duyệt tích hợp trên máy anh (máy chủ không vào được) để đủ ý; ghi URL vào SOURCES.md.
3. Bài mới: chép khuôn (`phuong-phap/sieu-am-ut.mdx` hoặc `kien-thuc-nen/dien.mdx`), thêm `href`/`co: true` trong `src/data/phuong-phap.ts`.
4. Minh hoạ: chép khung 3 thẻ của `DienCoBan.astro` (thẻ, canvas, IntersectionObserver, `khung()`, `bac()` viết số kiểu Việt).
5. `npm run build`, chụp màn hình 1200 px và 380 px bằng Playwright (máy chủ `python3 -m http.server -d dist`), soi bằng mắt.
6. Agent kiểm tra (subagent Sonnet) chấm theo QA_CHECKLIST, tối đa 3 vòng; ghi QA_LOG, COST_LOG; PR vào main, anh duyệt gộp; cập nhật bản xem trước local.

## Kinh nghiệm rút ra
- Frontmatter MDX: title/description có ": " phải đặt trong ngoặc kép, nếu không build lỗi YAML.
- Lỗi QA hay gặp ở giọng Dân dã: đoạn 5 câu, câu có công thức vượt 20 chữ (tách công thức thành câu riêng), giọng này thiếu một ý nhỏ của giọng kia. Viết xong nên tự soát "mỗi gạch đầu dòng Chuẩn mực có ở Dân dã chưa".
- Canvas trên điện thoại 380 px: câu chú thích > ~40 ký tự phải ngắt hai dòng; khối chữ số liệu đặt ở nửa phải, hình ở nửa trái.
- `.minh-hoa label { display:block }` đè thuộc tính `hidden`; thêm `[hidden]{display:none!important}` trong style của minh hoạ.
- Sửa nhanh có thể sinh lỗi mới (thiếu ngoặc `if`): luôn chụp lại mọi bước sau khi sửa.
- Thanh trượt thang log cần `aria-valuetext`.
- Cập nhật bản xem trước local: `unzip -o` trên máy anh lỗi vì không được xoá file cũ; dùng python `zipfile` ghi đè từng file (open 'wb') thì chạy. Cần `device_request_folder_access` cho thư mục NDTvn-Web ở mỗi phiên mới.
