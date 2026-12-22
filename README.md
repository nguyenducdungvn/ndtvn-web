# ndtvn.com – NDTVN, Kiến thức NDT

Website tiếng Việt phổ biến kiến thức kiểm tra không phá huỷ (NDT), mỗi bài có hai giọng văn (Chuẩn mực, Dân dã) và minh hoạ tương tác.

## Chạy trên máy
```
npm ci
npm run dev      # xem thử tại http://localhost:4321
npm run build    # build + tạo chỉ mục tìm kiếm Pagefind vào dist/
```

## Cấu trúc
- `src/pages/phuong-phap/*.mdx` – bài viết (khuôn: `sieu-am-ut.mdx`)
- `src/layouts/BaiViet.astro` – khung bài: nút chuyển giọng, mục lục, hỏi đáp, gợi ý, nguồn, dữ liệu có cấu trúc
- `src/components/Giong.astro` – khối giọng văn `<Giong kieu="chuan-muc">` / `<Giong kieu="dan-da">`
- `src/components/interactive/` – minh hoạ tương tác (khuôn: `AScan.astro`)
- `public/tro-choi/invisible-flaw/` – game The Invisible Flaw (HTML/JS thuần, không build); kiểm tra bằng `node tools/invisible-flaw/check.cjs`, bàn giao ở `docs/invisible-flaw/HANDOFF.md`
- `public/tro-choi/phu-thuy-phan-kim/` – game Phù thủy Phân kim (HTML/JS thuần, cài được, chạy offline); sửa tệp nào cũng phải chạy lại `python3 tools/phu-thuy-phan-kim/build-sw.py`, bàn giao ở `docs/phu-thuy-phan-kim/HANDOFF.md`
- `public/tro-choi/phu-thuy-hop-kim/` – game Phù Thuỷ Hợp Kim (HTML/JS thuần); sửa mô hình hoặc dữ liệu thì chạy `node tools/phu-thuy-hop-kim/kiem-tra.mjs`, sửa giao diện thì chạy thêm `choi-thu.mjs`; bàn giao ở `docs/phu-thuy-hop-kim/`
- `data/partners.json` – đơn vị gợi ý (chỉ thông tin chính thức đã duyệt)
- `docs/` – kế hoạch, KPI, văn phong, checklist kiểm tra, nguồn, sổ chi phí, bàn giao

## Thêm bài mới
1. Chép `src/pages/phuong-phap/sieu-am-ut.mdx` thành file mới (tên không dấu, gạch ngang).
2. Sửa frontmatter (title, description, faq, nguon), viết hai khối giọng theo `docs/STYLE_GUIDE.md`.
3. Mở Pull Request vào nhánh `dev`; Agent kiểm tra chấm theo `docs/QA_CHECKLIST.md`.

## Phát hành
Cloudflare Pages: lệnh build `npm run build`, thư mục `dist`, Node 22. Nhánh `main` là bản chính thức.
