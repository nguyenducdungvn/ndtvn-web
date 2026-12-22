# TIẾN ĐỘ VÀ KINH NGHIỆM – mở rộng nội dung (làm từng lượt)

Kế hoạch gốc: `docs/KE_HOACH_MO_RONG_NOI_DUNG.md` (anh Dũng duyệt 08/12/2026, giờ VN: "triển khai theo hướng hợp lý", không giới hạn ngân sách/thời gian, mỗi ngày một ít; khi anh bảo "làm tiếp" thì làm thêm đúng một lượt).

## Bảng lượt
| Lượt | Nội dung | Trạng thái |
|---|---|---|
| 0 | Khung: `/kien-thuc-nen/`, chia 7 nhóm ở `/phuong-phap/`, menu, trang chủ, dữ liệu `src/data/phuong-phap.ts` | Xong 08/12 |
| 1 | Bài mẫu "Điện" + minh hoạ `DienCoBan.astro` (3 thẻ) | Xong 08/12, QA đạt vòng 3 |
| 2 | 3 bài PP: PAUT (`MangPha.astro`), Phát xạ âm AE (`PhatXaAm.astro`), Nhiệt hồng ngoại IRT (`NhietHongNgoai.astro`), mỗi minh hoạ 3 thẻ | Xong 18/12, QA: PAUT đạt vòng 2, AE và IRT đạt vòng 3 |
| 3 | 2 bài PP: DR/CR (`BucXaSo.astro`), MFL (`RoTuThong.astro`) + 3 bài nền: Từ (`TuCoBan`), Sóng (`SongCoBan`), Âm (`AmCoBan`) | Xong 18/12, QA đạt vòng 2 (MFL vòng 1 vướng 1 câu chưa có nguồn) |
| 4 | 4 bài nền: Nguyên tử (`NguyenTu`), Tia X (`TiaXCoBan`), Vật liệu (`VatLieu`), Mao dẫn (`MaoDan`) | Xong 18/12, QA đạt vòng 2. Mục Kiến thức nền đủ 8/8 bài |
| 5 | Bổ sung 7 bài cũ: mục "Kiến thức nền cần biết" + nợ minh hoạ (UT trường gần/xa, MT bột từ, ET ống bobbin) | Xong 18/12: dòng "Kiến thức nền cần biết" ở 7 bài, đoạn AC/DC + liên quan MFL ở bài MT; minh hoạ TruongGanXa, BotTu, OngBobbin; QA vòng 1 ĐẠT |
| 6 | 3 bài PP nâng cao: TOFD (`NhieuXaTofd`), dòng xoáy mảng ECA (`DongXoayMang`), chụp cắt lớp CT (`CatLopCT`) | Xong 18/12, QA vòng 1 ĐẠT (1 lỗi TB về nguồn ISO 15708 đã sửa) |
| 7 | Công cụ "Chọn phương pháp NDT" `/chon-phuong-phap/` (`src/data/chon-phuong-phap.ts` bảng luật 15 PP, hai giọng), link ở trang chủ, /phuong-phap/, chân trang | Xong 18/12, QA vòng 1–2 KHÔNG ĐẠT (luật vượt nội dung bài), đã sửa; Agent chủ sửa 3 lỗi cuối và kiểm lại |
| 8 | NDT và y tế (phần 1): trang mục /y-te/ + menu, 3 bài: siêu âm y tế (`SieuAmYTe`), X-quang và CT y tế (`XQuangYTe`), MRI (`CongHuongTu`) | Xong 18/12, QA vòng 1 ĐẠT (1 lỗi TB lời giải thích MRI, đã sửa). Phần 2 sắp có: nội soi, ảnh nhiệt y tế, y học hạt nhân |
| 9 | NDT và y tế (phần 2): nội soi (`NoiSoiYTe`), ảnh nhiệt y tế (`AnhNhietYTe`), y học hạt nhân SPECT/PET (`YHocHatNhan`); trang /y-te/ đủ 7 bài | Xong 18/12, QA vòng 1 ĐẠT (2 lỗi TB ảnh nhiệt: khoảng λmax, lời giải thích thẻ 2 – đã sửa) |
| 10 | Nút lên đầu trang luôn hiện; khối "Ôn tập nhanh" (OnTap, 7–8 câu) cho 35 bài; mục /ung-dung/ với 3 bài: cốt thép trong bê tông (`CotThepBeTong`), hố rỗng trong đất (`HoRongTrongDat`), pig đường ống (`PigDuongOng`); ảnh bìa trang chủ (trên bờ, ngoài khơi, 13 điểm) và ảnh bìa y tế; menu đánh dấu mục đang chọn | Xong 18/12, QA vòng 1: bài ĐẠT; chung KHÔNG ĐẠT 2 TB (trợ năng ảnh bìa, menu) – Agent chủ đã sửa |
| 11 | Dòng xoáy xung PEC (`DongXoayXung`), sóng dẫn tầm ngắn định lượng QSR (`SongDanQsr`), có ôn tập; nút cam "về ảnh bìa trang chủ" (/#ban-do-ndt) cạnh nút lên đầu trang | Xong 18/12, QA vòng 1 ĐẠT (2 TB đã sửa) |
| 12 | Mục /tra-cuu/ (menu "Tra cứu"): bảng tính chất vật liệu (UT 19 vật liệu, hệ số phản xạ, %IACS và δ, nguồn gamma) + 6 máy tính (λ, trường gần/độ loe, Snell, dB, δ dòng xoáy, phân rã và bình phương nghịch đảo) | Xong 18/12, QA vòng 1: 1 TB (số chì) đã sửa |
| 13 | Vi ba – sóng milimét (`ViBa`, nhóm mới "Vi ba" ở /phuong-phap/), Lịch sử NDT (/tong-quan/lich-su-ndt/, dòng thời gian `DongThoiGian`) | Xong 18/12, QA vòng 1 ĐẠT (1 TB đã sửa). Đủ mọi mục nde-ed có |
| 14 | Chuyên đề Siêu âm phần 1: bài UT chuyển thành `phuong-phap/sieu-am-ut/index.mdx` (URL giữ nguyên) làm trang mục lục chuyên đề; 2 trang con /phuong-phap/sieu-am-ut/dau-do-va-chum-tia/ (`DauDoChumTia`) và /tiep-xuc-va-nhung/ (`TiepXucNhung`) | Xong 20/12, QA vòng 1 ĐẠT (1 TB câu Dân dã dài đã sửa) |
| 15 | Rà soát 41 bài đã đăng, sửa lỗi ở khoảng 20 bài; nâng cấp 6 bài nền tảng: NDT là gì (`BayPhuongPhap3D`), VT (`AnhSangVT3D`), RT (`ChupAnhBucXa3D`), PT (`ChiThiPT`), MT (`TuHoa3D`), LT (`DoRoRi`); khung chung `Khung3D`, `khung-3d.ts`, `ve-2d.ts`; kế hoạch các lượt sau ở KE_HOACH_NANG_CAP_BAI.md | Xong 22/12, QA vòng 1 và 2 KHÔNG ĐẠT, đã sửa hết lỗi được nêu |

## Cách làm một lượt (đã chạy được)
1. Đọc file này, STYLE_GUIDE (mục 4 cho bài PP, 4b cho bài nền), CHUAN_MINH_HOA.
2. Xem mục lục trang tương ứng trên nde-ed.org bằng trình duyệt tích hợp trên máy anh (máy chủ không vào được) để đủ ý; ghi URL vào SOURCES.md.
3. Bài mới: chép khuôn (`phuong-phap/sieu-am-ut/index.mdx` hoặc `kien-thuc-nen/dien.mdx`), thêm `href`/`co: true` trong `src/data/phuong-phap.ts`.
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
- (Lượt 2) Chạy 3 Agent triển khai song song được, nhưng một file lỗi YAML làm hỏng build của cả ba: dặn mỗi agent build ra thư mục riêng (`astro build --outDir /tmp/dist-<slug>`) khi chụp ảnh.
- (Lượt 2) Brief chung ghi ở một file (/tmp/brief/chung.md), mỗi agent chỉ thêm phần riêng: tiết kiệm token, giọng văn đồng đều. Agent triển khai không sửa file dùng chung (phuong-phap.ts, SOURCES.md); Agent chủ gộp sau.
- (Lượt 2) Tách câu Dân dã cho ngắn lại hay đẩy đoạn lên 5 câu: sửa xong phải chạy lại công cụ đếm câu/đoạn (script mẫu đã dùng: đếm câu > 20 chữ, đoạn > 4 câu trong khối dan-da; nhãn in đậm đầu câu gây báo giả).
- (Lượt 2) Tiêu chuẩn: chỉ ghi khi mở được trang tổ chức ban hành. ASME BPVC V Article 4/11/12/13 không xác nhận được trên asme.org nên không nêu số Article. Dải tần AE lấy theo EN 13554 (20 kHz–2 MHz).
- (Lượt 2) Lời giải thích động trong minh hoạ (aria-live) phải rẽ nhánh theo đúng điều kiện vật lý, không dùng một câu "hoặc … hoặc" chung; QA nên thử nhiều tổ hợp tham số.
- (Lượt 2) aria-live của hoạt hình chạy liên tục: tắt (`off`) khi đang chạy, bật lại `polite` khi dừng.
- (Lượt 3) Chạy 5 Agent triển khai song song + 2 Agent kiểm tra song song (PP / nền) được; build riêng `--outDir /tmp/dist-<slug>` tránh đổ lỗi chéo. Agent triển khai hay để "sắp có" cho bài cùng lượt: Agent chủ rà `lien_quan` thiếu href sau khi gộp.
- (Lượt 3) Bài nền dài ~1.500–1.700 từ mỗi giọng (như bài Điện) là chấp nhận được; brief nên ghi rõ để agent khỏi băn khoăn.
- (Lượt 3) Ý lấy từ brief mà không có nguồn (ví dụ "cảm biến phụ ET" của MFL) bị QA đánh Nghiêm trọng A2: brief chỉ nên gợi ý ý có nguồn, hoặc dặn agent tra và bỏ nếu không thấy.
- (Lượt 3) Hai bài cùng nói một số liệu (vận tốc thép 5.900/5.890) cần ghi rõ làm tròn từ đâu để không lệch giữa các bài.
- (Lượt 4) QA bài nền phát hiện lỗi sai chiều vật lý trong bài RT đã đăng từ trước ("nứt song song chùm tia khó thấy"; đúng là lệch nhiều so với chùm tia mới khó thấy) và lỗi này đã bị chép sang bài DR/CR. Bài mới viết dựa trên bài cũ thì QA nên soát lại cả câu chép từ bài cũ.
- (Lượt 4) Số liệu chỉ có ở nguồn thứ cấp (năng lượng gamma Co-60, vạch K vonfram) bị đánh Nghiêm trọng A2: bỏ số, nói định tính hoặc dẫn bảng NIST; số trong minh hoạ ghi "minh hoạ" ở dòng ghi chú.
- (Lượt 4) Lỗi canvas hay gặp: hàm vẽ phụ gọi `beginPath()` làm mất path đang dựng (cột chất lỏng thành hình nêm). Hàm phụ chỉ nên nối vào path, không mở path mới.
- Lượt 5: bổ sung bài cũ nên làm bằng một dòng "Kiến thức nền cần biết" đặt ngay trước khối giọng, mô tả trong ngoặc phải lấy đúng ý có trong bài nền (QA bắt 3 chỗ mô tả không khớp).
- Lượt 5: chữ trên canvas ở 380 px dễ chồng nhau khi vật thể sát mép; vẽ nền trắng mờ sau nhãn và tách dòng y cho hai nhãn cạnh nhau.
- Lượt 5: hàm hành động (ví dụ "Phun bột") phải gọi lại hàm mô tả aria-live, không chỉ đổi biến trạng thái.
- Lượt 6: tiêu chuẩn chỉ thấy tên trong kết quả tìm kiếm (không mở được trang) thì ghi "tên theo kết quả tìm kiếm, cần kiểm chứng", không ghi "(trang iso.org)" và không ghi năm bản.
- Lượt 6: số liệu lấy từ tài liệu hãng phải nêu tên hãng ngay trong bài/ghi chú, không viết chung "tài liệu hãng".
- Lượt 6: kế hoạch gốc đã hết sau lượt 5; lượt 6 lấy từ P4 của KE_HOACH_GIAI_DOAN_2 (TOFD, ECA, CT). P4 đến đây đủ 8/8 bài nâng cao.
- Lượt 7: công cụ dựa trên luật phải bám đúng chữ trong bài: bài không nói thì tối đa "hạn chế", lý do "không" viết "Bài X không nêu …"; ghi nguyên tắc này ngay trong brief từ đầu để khỏi mất 2 vòng QA.
- Lượt 7: hạn chế hiện ra từ bài cũ: bài UT/PAUT chưa nói composite và tách lớp nên công cụ chỉ gợi ý IRT cho composite tách lớp; nên bổ sung bài UT/PAUT nếu muốn.
- Lượt 8: thêm tiếng Anh trong ngoặc thường làm câu Dân dã vượt 20 chữ; tách câu ngay khi thêm. Bài y tế: khối Lưu ý đầu/cuối, FAQ cuối "tự chẩn đoán", không liều, không chỉ định.
- 18/12 anh Dũng bảo bỏ qua phần chi phí: không báo chi phí trong tin nhắn nữa.
- Lượt 9: build song song có thể lỗi "Cannot find module .astro/.prerender" do chung thư mục .astro; chờ ~60 giây build lại. Playwright đôi khi cần NODE_PATH=$(npm root -g).
- Lượt 10: câu hỏi trắc nghiệm do agent viết hay để đáp án đúng dài nhất → brief ôn tập sau nên yêu cầu các lựa chọn dài tương đương và nhiễu hợp lý. SVG có link bên trong không được dùng role="img" (dùng role="group"). Viết câu năng lực công nghệ ("phát hiện tốt") phải cùng mức với phần Nguyên lý ("thường").
- Lượt 11: kiểm độ dài đáp án ôn tập bằng script (đáp án đúng / lựa chọn dài kế tiếp < 1,5) trước khi chấm. Công cụ /chon-phuong-phap/ CHƯA có PEC, QSR (cần bổ sung luật theo nội dung bài).
- Lượt 14: trang con của một phương pháp đặt trong thư mục cùng tên (`sieu-am-ut/index.mdx` + `sieu-am-ut/<trang-con>.mdx`), frontmatter `nhom: Siêu âm (UT)`, `nhom_url: /phuong-phap/sieu-am-ut/`; nhớ sửa đường dẫn import thành `../../../`. Mục "vật lý sóng âm" của kế hoạch không viết trang riêng vì trùng bài nền Âm/Sóng; trang mục lục chuyên đề trỏ sang đó. WebFetch (công cụ phía máy chủ) đọc được PDF/trang Evident, TWI dù Bash bị proxy chặn.
- Lượt 14: Agent chủ tự viết (2 trang + 2 minh hoạ) rồi 1 Agent kiểm tra Sonnet chấm là đủ cho lượt 2 trang; brief kiểm tra kèm file tóm tắt nguồn (/tmp/brief/nguon-l14.md) để Agent kiểm tra khỏi tra lại.
- Lượt 14: A-scan nhiều tiếng vọng nên cộng các xung đã chỉnh lưu (|cos|) thay vì cộng sóng rồi chỉnh lưu, để hình khớp với tiêu chí "tách được" tính theo bao.
- Lượt 15: khi bỏ nhãn "cần kiểm chứng" phải mở được nguồn trước và ghi vào SOURCES.md cùng lúc. Trang iso.org bị lỗi thì thử bản gương committee.iso.org.
- Lượt 15: bóng trên phim phải tính theo tia từ nguồn; phim và chùm tia phải đủ rộng để chứa mọi bóng. Vật mỏng (vết nứt) cần lấy mẫu con trong mỗi điểm ảnh, nếu không sẽ biến mất ở góc 0°.
- Lượt 15: lời giải thích động phải đúng ở cả hai đầu thanh kéo; thử giá trị nhỏ nhất, lớn nhất và mặc định. Ngưỡng trong mã phải trùng số trong bài.
- Lượt 15: khung 3D chỉnh theo bề rộng, nên trên máy tính (khung ngang) dễ cắt mất phần trên, dưới; luôn chụp cả hai cỡ màn hình.
