# ĐẦU BÀI DỰ ÁN: ndtvn.com (Kiến thức NDT)

> Website phổ biến kiến thức Kiểm tra không phá huỷ (NDT) bằng **hai giọng văn**: *Dân dã* và *Chuẩn mực*.
> Cách dùng: đưa toàn bộ file này cho Claude (khuyến nghị Claude Code) làm "Agent chủ". Agent chủ phải hoàn thành **Giai đoạn 0 (hỏi người dùng + trình kế hoạch)** và được người dùng duyệt TRƯỚC khi triển khai.

---

## 1. Mục tiêu & ràng buộc

| Hạng mục | Yêu cầu |
|---|---|
| Mục tiêu | Website tiếng Việt giúp người tìm kiếm trên Google hiểu NDT; mỗi bài có 2 giọng văn; nhiều minh hoạ tương tác 2D/3D |
| Thời gian | Tối đa **24 giờ** (kể cả chờ người dùng duyệt) |
| Ngân sách token | **Tiết kiệm tối đa, trần cứng 100 USD**; cảnh báo ở 50% và 80% |
| Mã nguồn | Đẩy lên **GitHub**, quản lý bằng branch + Pull Request + Issues |
| Nội dung | Viết bằng Claude từ kiến thức phổ quát về NDT, đối chiếu thêm asnt.org, ndt.net, ndt-ed.org |
| Hiệu năng | Tải nhanh: Lighthouse Mobile ≥ 90 (Performance, SEO, Accessibility) |

## 2. Đối tượng người xem

1. Khách hàng/người dùng quan tâm NDT, tìm thông tin qua Google.
2. Người đã biết chút ít NDT, muốn đào sâu.
3. Người muốn tìm việc/học nghề NDT.

## 3. Phạm vi nội dung (sơ đồ trang)

1. **Tổng quan NDT**: NDT là gì, ý nghĩa, lịch sử ngắn, ứng dụng (dầu khí, nhiệt điện, hàng không, cơ khí, xây dựng, đường sắt…), NDT/NDE/NDI, so sánh với kiểm tra phá huỷ.
2. **Phương pháp cơ bản**: VT (mắt), PT (thẩm thấu), MT (hạt từ), UT (siêu âm), RT (chụp ảnh bức xạ), ET (dòng xoáy), LT (rò rỉ).
3. **Phương pháp nâng cao**: PAUT, TOFD, DR/CR (chụp số), CT công nghiệp, ECA/ECT mảng, AE (phát xạ âm), IRT (nhiệt hồng ngoại), MFL…
4. **Phương pháp đặc biệt/chuyên sâu**: Siêu âm khí (ultrasound phát hiện rò rỉ/phóng điện), kiểm tra bằng sóng dẫn hướng (GWT), shearography, laser, terahertz, kiểm tra bằng drone/robot…
5. **NDT trong y tế & khám sức khoẻ**: siêu âm, X-quang, CT, MRI, nội soi, nhiệt hồng ngoại — nêu rõ điểm giống/khác với NDT công nghiệp; kèm miễn trừ trách nhiệm y khoa.
6. **Nghề NDT**: chứng chỉ (ISO 9712, SNT-TC-1A/ASNT, cấp độ 1/2/3), lộ trình nghề nghiệp, kỹ năng, mức độ phổ biến công việc.
7. **Thuật ngữ A–Z** (song ngữ Việt–Anh), **Hỏi đáp (FAQ)**, **Tìm kiếm**.
8. **Trang "Cần NDT hoặc đào tạo?"** (xem mục 6).

Mỗi bài phương pháp theo khuôn: Nguyên lý → Thiết bị → Quy trình → Phát hiện được gì/không được gì → Ưu & nhược điểm → Tiêu chuẩn tham chiếu → Ứng dụng → Minh hoạ tương tác → FAQ → Liên quan.

## 4. Hai giọng văn (bắt buộc cho mọi bài)

- **Chế độ Dân dã**: ví von đời thường, câu ngắn, xưng "mình/bạn", ví dụ gần gũi (gõ quả dưa hấu nghe chín hay chưa ≈ siêu âm/gõ nghe), vẫn **đúng khoa học**.
- **Chế độ Chuẩn mực**: văn phong kỹ thuật, thuật ngữ chuẩn (kèm tiếng Anh), nêu tiêu chuẩn/đại lượng/đơn vị, câu trung tính.
- Nút chuyển chế độ ở đầu trang, nhớ lựa chọn (localStorage), cùng URL (không trùng lặp nội dung với Google: dùng một URL, hai khối nội dung chuyển bằng giao diện; khối mặc định hiển thị cho SEO là bản Chuẩn mực hoặc theo quyết định ở Giai đoạn 0).
- Quy tắc: hai bản phải **cùng sự thật, cùng số liệu**; chỉ khác cách diễn đạt.

## 5. Minh hoạ tương tác (điểm nhấn của trang)

Mỗi phương pháp cơ bản có ≥ 1 minh hoạ; các phương pháp còn lại có ≥ 1 minh hoạ cho nhóm.

- **2D** (SVG/Canvas, nhẹ): sóng siêu âm phản xạ khuyết tật (A-scan), đường sức từ rò rỉ (MT), thẩm thấu hút lên vết nứt (PT), cảm ứng dòng xoáy, suy giảm tia X.
- **3D** (Three.js, tải lười): chùm tia PAUT quét, chi tiết chụp CT, đầu dò trên mối hàn.
- Yêu cầu: kéo/chỉnh tham số (tần số, góc, độ sâu khuyết tật…), có chú thích, chạy mượt trên di động, **lazy-load** (chỉ tải khi cuộn tới), có ảnh dự phòng khi thiết bị yếu, tôn trọng `prefers-reduced-motion`.
- Mô phỏng mang tính **minh hoạ khái niệm**, ghi rõ "không phải mô hình tính toán kỹ thuật".

## 6. Chuyển đổi: gợi ý dịch vụ & đào tạo

- Ở cuối bài và trang riêng, khi người đọc quan tâm, hiển thị khối hỏi nhẹ nhàng:
  - "Bạn muốn **thuê kiểm tra NDT chuyên nghiệp**?" → gợi ý công ty NDT tại Việt Nam, ví dụ **PHATECO**.
  - "Bạn muốn **được đào tạo NDT bài bản**?" → gợi ý đơn vị đào tạo, ví dụ **PHATECO** và **PNIC**.
- Trình bày công bằng, ghi rõ "ví dụ", cho phép thêm đơn vị khác sau này (dữ liệu ở file `data/partners.json`).
- Mọi thông tin về đơn vị (địa chỉ, dịch vụ, liên hệ) phải **lấy từ website chính thức của đơn vị hoặc do người dùng cung cấp**; không tự bịa.
- Công khai mối liên hệ nếu có (người chủ dự án đại diện Phateco → ghi chú minh bạch ở chân trang).
- Có form/nút liên hệ đơn giản (mailto hoặc dịch vụ form), không thu thập dữ liệu thừa.

## 7. Kiến trúc kỹ thuật đề xuất (Agent chủ có thể điều chỉnh sau khi hỏi người dùng)

- **Static site** (Astro hoặc Eleventy) + Markdown/MDX → tải nhanh, rẻ, SEO tốt.
- Hosting: Cloudflare Pages / GitHub Pages / Netlify (miễn phí), tên miền ndtvn.com.
- Tìm kiếm: Pagefind (tìm phía client, không cần máy chủ).
- Tối ưu: ảnh WebP/AVIF, font hệ thống hoặc tự lưu, CSS tối giản, JS chỉ tải khi cần, sitemap.xml, robots.txt, dữ liệu có cấu trúc (Article, FAQPage, BreadcrumbList), thẻ OG.
- Cấu trúc repo:

```
/content/{co-ban,nang-cao,dac-biet,y-te,nghe-ndt,thuat-ngu}/*.mdx
/src/components/interactive/   # minh hoạ 2D/3D
/data/partners.json            # PHATECO, PNIC...
/docs/{PLAN.md,KPI.md,STYLE_GUIDE.md,QA_CHECKLIST.md,HANDOVER.md}
/.github/{workflows,ISSUE_TEMPLATE,PULL_REQUEST_TEMPLATE.md}
```
- Quản lý GitHub: nhánh `main` (sản xuất) ← `dev` ← `feature/<tên>`; mỗi bài/minh hoạ = 1 Issue + 1 PR; GitHub Actions chạy build, kiểm tra liên kết, Lighthouse CI.

## 8. Hệ thống agent

### Agent 1 — CHỦ (Orchestrator) · mô hình mạnh nhất, dùng ít lượt
- Thảo luận và chốt: phạm vi, KPI, tính năng, tiêu chí đạt, danh mục bài, thứ tự ưu tiên (MVP trước).
- **Hỏi người dùng** các điểm chưa rõ (mục 12), lập `PLAN.md`, **trình người dùng duyệt** rồi mới giao việc.
- Chia việc thành các gói nhỏ (mỗi gói = 1 bài hoặc 1 minh hoạ) kèm tiêu chí nghiệm thu.
- Theo dõi tiến độ, giờ, token; quyết định cắt/giữ phạm vi khi sắp vượt ngân sách/thời gian.
- Cuối dự án: viết `HANDOVER.md`.

### Agent 2 — TRIỂN KHAI · mô hình tầm trung (ví dụ Sonnet) cho code và nội dung
- Nhận gói việc → viết nội dung 2 giọng văn, code minh hoạ, trang, cấu hình.
- Bám `STYLE_GUIDE.md`; commit nhỏ, thông điệp rõ; mở PR.
- Khi bị trả lại: chỉ sửa đúng các lỗi được nêu, không viết lại toàn bộ.

### Agent 3 — KIỂM TRA (QA) · mô hình nhẹ (ví dụ Haiku) cho kiểm tra thường, mạnh hơn chỉ khi cần thẩm định kỹ thuật
- Chấm từng gói theo `QA_CHECKLIST.md` (mục 9) → trả kết quả **ĐẠT / KHÔNG ĐẠT** kèm danh sách lỗi đánh số, mức độ (nghiêm trọng/trung bình/nhẹ), cách sửa gợi ý.
- KHÔNG ĐẠT → trả Agent triển khai làm lại; lặp tới khi ĐẠT.
- **Giới hạn vòng lặp: tối đa 3 vòng/gói**; quá 3 vòng → báo Agent chủ quyết định (đơn giản hoá, tách nhỏ, hoặc hỏi người dùng).

### Luồng làm việc
```
Chủ: hỏi → kế hoạch → người dùng duyệt
   ↓
Chủ giao gói việc → Triển khai làm → Kiểm tra chấm
                         ↑___ KHÔNG ĐẠT (≤3 vòng) ___|
                                   ↓ ĐẠT
                         Merge vào dev → Chủ cập nhật tiến độ
```

## 9. Tiêu chí kiểm tra (QA_CHECKLIST)

**Nội dung**
- Đúng kiến thức NDT; số liệu, đơn vị, tên tiêu chuẩn chính xác; không bịa nguồn, không bịa số liệu; điều chưa chắc ghi rõ hoặc bỏ.
- Hai giọng văn khác cách diễn đạt nhưng **khớp sự thật**; giọng Dân dã không sai khoa học, giọng Chuẩn mực không rườm.
- Không sao chép nguyên văn từ asnt.org, ndt.net, ndt-ed.org (tôn trọng bản quyền); chỉ dùng làm nguồn tham khảo, ghi "Nguồn tham khảo" ở cuối bài.
- Bài y tế có miễn trừ trách nhiệm, không đưa lời khuyên chẩn đoán/điều trị.
- Phần PHATECO/PNIC trung lập, đúng thông tin chính thức.

**Minh hoạ**
- Chạy đúng, không lỗi console, kéo tham số cho kết quả đúng vật lý ở mức khái niệm, có chú thích, dùng được trên điện thoại, lazy-load, kích thước gói nhỏ.

**Kỹ thuật & SEO**
- Build thành công; không liên kết gãy; Lighthouse Mobile ≥ 90; LCP < 2,5 s; CLS < 0,1; mỗi trang có title/description/H1 duy nhất; URL thân thiện không dấu; sitemap; dữ liệu có cấu trúc; alt cho ảnh; tương phản màu đạt chuẩn.

**Trải nghiệm**
- Menu rõ, tìm kiếm hoạt động, mục lục bài, nút chuyển giọng văn, "bài liên quan", đọc tốt trên di động.

## 10. KPI

| KPI | Mục tiêu MVP (trong 24h) |
|---|---|
| Số bài hoàn chỉnh (2 giọng văn) | ≥ 7 bài phương pháp cơ bản + 1 tổng quan + 1 y tế + 1 nghề NDT + thuật ngữ ≥ 40 mục |
| Số minh hoạ tương tác | ≥ 8 (≥ 6 2D, ≥ 2 3D) |
| Điểm QA đạt ngay vòng 1 | ≥ 60% gói việc |
| Số vòng làm lại trung bình | ≤ 1,5 |
| Lighthouse Mobile | ≥ 90 |
| Chi phí token | Mục tiêu ≤ 60 USD, trần 100 USD |
| Mở rộng sau MVP | Phương pháp nâng cao, đặc biệt, bài viết thêm theo từ khoá tìm kiếm |

## 11. Kế hoạch thời gian & ngân sách (24h)

| Giờ | Việc | Ngân sách token (ước tính) |
|---|---|---|
| 0–2 | Giai đoạn 0: hỏi người dùng, lập kế hoạch, người dùng duyệt; khởi tạo repo, khung site, STYLE_GUIDE, QA_CHECKLIST | ~5% |
| 2–6 | Khung giao diện, 2 chế độ giọng văn, tìm kiếm, mẫu bài; 1 bài mẫu + 1 minh hoạ mẫu → duyệt phong cách | ~10% |
| 6–16 | Sản xuất hàng loạt theo gói (bài + minh hoạ), QA từng gói | ~55% |
| 16–20 | Trang NDT y tế, nghề NDT, thuật ngữ, trang gợi ý PHATECO/PNIC | ~15% |
| 20–23 | Kiểm tra tổng thể, SEO, tốc độ, sửa lỗi | ~10% |
| 23–24 | Phát hành, HANDOVER.md | ~5% |

**Quy tắc tiết kiệm token**
1. Làm **một bài mẫu + một minh hoạ mẫu** thật chuẩn trước, cả hai agent dùng lại khuôn → ít sai, ít làm lại.
2. Dùng **template/component** cho mọi bài và minh hoạ; không viết lại giao diện mỗi lần.
3. Dùng **prompt caching** cho phần cố định (STYLE_GUIDE, QA_CHECKLIST, kiến thức nền); dùng Batch API cho phần không cần gấp (viết nội dung số lượng lớn) nếu chạy qua API.
4. Phân vai mô hình: Chủ = mô hình mạnh (ít lượt), Triển khai = tầm trung, Kiểm tra = nhẹ; chỉ nâng mô hình khi QA bắt lỗi kỹ thuật khó.
5. Giao gói **nhỏ**, đầu ra có cấu trúc; sửa lỗi bằng **diff**, không viết lại cả file; QA chỉ đọc phần thay đổi ở vòng 2–3.
6. Không tìm kiếm web lặp lại: gom tra cứu nguồn tham khảo theo chủ đề một lần, lưu vào `docs/SOURCES.md`.
7. Agent chủ ghi **sổ chi phí** (`docs/COST_LOG.md`) sau mỗi cụm công việc; ở 50% ngân sách → rà phạm vi; ở 80% → chỉ làm việc còn lại trong MVP; chạm 100 USD → dừng và báo người dùng.
8. Ưu tiên MVP; phần nâng cao/đặc biệt có thể phát hành đợt 2 nếu hết ngân sách/thời gian.

## 12. Câu hỏi Agent chủ phải hỏi người dùng (Giai đoạn 0)

1. Thương hiệu: logo, màu chủ đạo, tên hiển thị; có muốn gắn thương hiệu/đồng hành Phateco không?
2. Thông tin chính thức của PHATECO và PNIC (website, dịch vụ, liên hệ, hình ảnh được phép dùng)? Có đơn vị khác muốn đưa vào không?
3. Giọng văn mặc định khi mở trang: Dân dã hay Chuẩn mực? Mỗi bài có cần URL riêng cho từng giọng không (tốt cho SEO nhưng nhiều trang hơn)?
4. Ưu tiên MVP: những phương pháp NDT nào làm trước? Ngành người xem chính (dầu khí, nhiệt điện, cơ khí…)?
5. Có tài khoản GitHub/tổ chức, tên repo, nơi lưu trữ website (Cloudflare Pages, GitHub Pages…), quyền quản lý tên miền ndtvn.com (đã mua)?
6. Có cần đa ngôn ngữ (thêm tiếng Anh) hay chỉ tiếng Việt?
7. Có cần quảng cáo, đăng ký nhận bản tin, bình luận, thống kê (Google Analytics/Search Console)?
8. Ảnh/video minh hoạ thật: có ảnh từ Phateco dùng được không, hay chỉ dùng minh hoạ tự vẽ?
9. Mức độ chuyên sâu mong muốn của bài chuẩn mực (phổ thông, kỹ thuật viên, kỹ sư)?
10. Chấp nhận mức chi tiêu mục tiêu ≤ 60 USD và trần 100 USD như trên? Có cần báo cáo chi phí theo mốc nào?

## 13. Quy tắc chất lượng & an toàn nội dung

- Không bịa số liệu, tên tiêu chuẩn, điều khoản; khi không chắc → ghi "cần kiểm chứng" và bỏ khỏi bản phát hành.
- Tên tiêu chuẩn (ISO 9712, ASTM, ASME, EN, TCVN…) chỉ nêu khi chắc chắn; không trích nguyên văn nội dung có bản quyền.
- Nội dung y tế mang tính giáo dục, không thay thế tư vấn bác sĩ.
- Quảng bá đơn vị phải minh bạch, không so sánh hạ thấp đơn vị khác.

## 14. Bàn giao (bắt buộc cuối dự án và cuối mỗi phiên)

`docs/HANDOVER.md` gồm: việc đã làm · vấn đề còn tồn tại · gợi ý phát triển tiếp theo · kinh nghiệm rút ra (cái gì tiết kiệm token, cái gì tốn) · chi phí thực tế · hướng dẫn chạy/đăng bài mới · danh sách Issues mở. Viết sao cho một Claude khác đọc là làm tiếp được ngay.

---

## 15. Lệnh khởi động (dán cho Agent chủ)

> Bạn là Agent chủ của dự án ndtvn.com. Đọc kỹ file đầu bài này. Bước 1: hỏi tôi các câu ở mục 12 (gộp thành một lượt, ưu tiên câu hỏi trắc nghiệm ngắn). Bước 2: lập PLAN.md, KPI.md, STYLE_GUIDE.md, QA_CHECKLIST.md và trình tôi duyệt. Chưa viết nội dung hàng loạt khi tôi chưa duyệt. Bước 3: sau khi duyệt, tạo repo GitHub, làm bài mẫu + minh hoạ mẫu cho tôi duyệt phong cách, rồi điều phối Agent triển khai và Agent kiểm tra theo mục 8. Luôn tiết kiệm token theo mục 11, ghi sổ chi phí, và cuối cùng viết HANDOVER.md.
