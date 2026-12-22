# Rà soát: kiến thức nền, y tế, ứng dụng, nghề NDT, lịch sử NDT (20 bài)

Cách làm: đọc toàn văn .mdx; component minh hoạ chỉ đọc lướt (tiêu đề, thanh kéo, các bước, ghi chú), chưa chạy trên trình duyệt. Đường dẫn tính từ /home/user/ndtvn-web/src/pages/.
Kiến thức đề nghị thêm có con số hoặc tiêu chuẩn: phải tra nguồn (docs/SOURCES.md hoặc nguồn mới) trước khi viết.

## Kiến thức nền

### kien-thuc-nen/am.mdx
- Sâu 4: chắc ở phản xạ và Snell, ba mục cuối quá ngắn. Minh hoạ 4: chưa có hình cho suy giảm, trường gần, dB.
- Sơ sài: "Suy giảm": công thức p = p0·e^(−αx), dB/mm, ví dụ một/hai chiều. "Trường gần và độ loe": công thức nửa góc loe sinθ = 1,22λ/D. "Decibel": ví dụ cộng trừ gain (FSH 80 % → 40 %). Chuyển dạng sóng: phản xạ góc, sóng bề mặt.
- Minh hoạ: (1) 2D: kéo hệ số suy giảm, bề dày, gain; thấy dãy xung đáy thấp dần và số dB. (2) Nhúng lại TruongGanXa.astro đã có (kéo D, f).
- Lỗi: không.

### kien-thuc-nen/dien.mdx
- Sâu 4: đủ nền, phần nối với NDT (độ sâu thấm, mặt phẳng trở kháng) chỉ nhắc. Minh hoạ 3: ba thẻ chưa có hiệu ứng bề mặt, hỗ cảm.
- Sơ sài: "Hiệu ứng bề mặt": ví dụ tính δ cho thép, nhôm, đồng. "Cảm ứng điện từ": công thức Faraday. "Trở kháng": ví dụ số R, XL, Z, φ. "Điện trong NDT" MT: AC, HWDC khác nhau ra sao.
- Minh hoạ: (1) 2D: chọn vật liệu, kéo f; thấy mật độ dòng theo độ sâu và δ. (2) 2D: kéo cuộn dây lại gần tấm kim loại; thấy dòng cảm ứng và điểm trở kháng dịch chuyển (kiểm tra trùng với DongXoay.astro trước khi làm).
- Lỗi: không.

### kien-thuc-nen/mao-dan.mdx
- Sâu 4: vật lý tĩnh đủ, động học thấm còn định tính. Minh hoạ 4: chưa có thời gian thấm và chất hiện.
- Sơ sài: "Độ nhớt": công thức Lucas–Washburn và ví dụ. "Mao dẫn ngược": hệ số phóng đại chỉ thị, ảnh hưởng độ dày lớp hiện. "Vì sao PT thấm tốt": nhiệt độ, dwell time theo tiêu chuẩn.
- Minh hoạ: (1) 2D: kéo độ nhớt, bề rộng khe, thời gian chờ; thấy chiều sâu thấm. (2) 2D: kéo thời gian hiện; thấy vết loang từ khe sâu/nông.
- Lỗi: không.

### kien-thuc-nen/nguyen-tu-va-nguyen-to.mdx
- Sâu 4: đủ, thiếu số liệu nguồn gamma. Minh hoạ 4: ba thẻ đã tốt, thiếu so sánh ba nguồn.
- Sơ sài: "Nguồn gamma": năng lượng photon (keV/MeV) và dải bề dày thép của Ir-192, Co-60, Se-75 thay cho "thấp/trung bình/cao". "Phóng xạ": thêm bắt electron (bài nói Se-75 → As-75 nhưng không giải thích cơ chế trong ba loại nêu). Ví dụ tính hoạt độ và thời gian chiếu sau n ngày.
- Minh hoạ: (1) 2D: chọn nguồn, kéo bề dày thép; thấy vạch năng lượng và phần tia xuyên qua.
- Lỗi: không.

### kien-thuc-nen/song.mdx
- Sâu 4: sóng bề mặt, Lamb chỉ giới thiệu. Minh hoạ 4: thiếu hai loại sóng này và nhiễu xạ ở mút nứt.
- Sơ sài: "Sóng bề mặt và Lamb": dạng S0/A0, ứng dụng sóng dẫn (link bài QSR/GWT nếu có). "Nhiễu xạ": quan hệ a/λ. "Phổ tần": bảng bước sóng mỗi dải.
- Minh hoạ: (1) 2D: chọn Rayleigh, Lamb S0, A0, kéo tần số; thấy quỹ đạo hạt. (2) 2D: kéo kích thước vật cản so với λ; thấy mức nhiễu xạ.
- Lỗi: CÓ (xem danh sách cuối, mục 1).

### kien-thuc-nen/tia-x-va-buc-xa.mdx
- Sâu 5: đủ cho cấp 1–2, chỉ thiếu công thức độ nhoè. Minh hoạ 4: chưa có nhoè hình học và ba cơ chế tương tác.
- Sơ sài: "Tiêu điểm": công thức Ug = F·b/a và ví dụ. "Tương tác": cơ chế nào chiếm ưu thế theo E và Z. "Suy giảm": hệ số tích luỹ (build-up) ở mức khái niệm.
- Minh hoạ: (1) 2D: kéo cỡ tiêu điểm, khoảng cách nguồn–vật, vật–phim; thấy vùng bán dạ và Ug. (2) 2D: kéo năng lượng, chọn vật liệu; thấy tỉ lệ quang điện/Compton/tạo cặp.
- Lỗi: diễn đạt (mục 9).

### kien-thuc-nen/tu.mdx
- Sâu 4: đủ nền, cách từ hoá thực tế còn mỏng. Minh hoạ 4: có vòng từ trễ tốt, chưa có hướng từ hoá so với hướng nứt.
- Sơ sài: "Từ trường tròn và dọc": gông từ, đầu kẹp, thanh dẫn xuyên tâm; góc nứt tối thiểu còn phát hiện được. "Khử từ": đo từ dư bằng gì. "Rò từ thông": ảnh hưởng độ sâu, bề rộng khuyết tật.
- Minh hoạ: (1) 3D: chi tiết trụ, chọn cách từ hoá, xoay vết nứt; thấy đường sức và chỉ thị mạnh/yếu (3D cần thiết cho từ trường tròn/dọc).
- Lỗi: không.

### kien-thuc-nen/vat-lieu-va-qua-trinh.mdx
- Sâu 4: rộng nhưng mỗi khuyết tật chỉ một dòng. Minh hoạ 4: chưa cho thấy vị trí, hình dạng khuyết tật mối hàn.
- Sơ sài: "Chế tạo và khuyết tật": hình và cơ chế từng khuyết tật hàn. "Mỏi": đường S–N, giới hạn mỏi. "Cấu trúc tinh thể/nhiệt luyện": giản đồ Fe–C rút gọn, ferit–peclit–mactenxit. "Ăn mòn": điều kiện của SCC, CUI theo dải nhiệt.
- Minh hoạ: (1) 2D: mặt cắt mối hàn, chọn khuyết tật; thấy vị trí, phương pháp nào bắt được, xoay chùm RT/UT thấy tín hiệu đổi. (2) 2D: kéo biên độ tải trên đường S–N; thấy số chu kỳ tới nứt.
- Lỗi: CÓ (mục 2, 3).

## NDT và y tế

### y-te/anh-nhiet-y-te.mdx
- Sâu 3: vật lý tốt, điều kiện đo và thông số camera thiếu; mục Lịch sử rỗng. Minh hoạ 4: ba thẻ đủ ý chính.
- Sơ sài: NETD, IFOV và cỡ vật nhỏ nhất đo được. Điều kiện đo chuẩn trên người (ổn định nhiệt, phòng). Công thức bức xạ camera nhận (phát + phản xạ + khí quyển). "Lịch sử": tìm nguồn hoặc bỏ mục.
- Minh hoạ: (1) 2D: kéo khoảng cách; thấy điểm ảnh phủ vật và số đọc điểm nóng bị trung bình hoá.
- Lỗi: CÓ (mục 4, 5).

### y-te/cong-huong-tu-mri.mdx
- Sâu 4: chuỗi nguyên lý đủ, dựng ảnh quá gọn. Minh hoạ 4: thẻ 1–3 tốt, gradient chỉ xem ở bước kể.
- Sơ sài: chọn lát, mã hoá pha/tần số, k-space. Góc lật. Vì sao nam châm siêu dẫn, SNR theo B0. "Lịch sử": Bloch, Purcell, Damadian (tra nguồn).
- Minh hoạ: (1) 2D: kéo độ dốc gradient, đặt hai "mô"; thấy phổ tần tách theo vị trí. (2) 3D: kéo góc lật và thời gian; thấy vectơ M tiến động, Mz hồi phục, Mxy tàn.
- Lỗi: không.

### y-te/ndt-va-chan-doan-hinh-anh.mdx
- Sâu 2: chỉ tổng quan một đoạn mỗi kỹ thuật, bỏ y học hạt nhân. Minh hoạ 1: không có minh hoạ nào.
- Sơ sài: thêm mục và hàng bảng SPECT/PET; dẫn link tới 6 bài y tế chi tiết (lien_quan chưa trỏ tới bài nào trong số đó); thêm số đối chiếu (MHz, c, kV định tính, tần số Larmor); nguồn đang là trang chủ chung chung (WHO, ASNT, nde-ed).
- Minh hoạ: (1) 2D: chọn kỹ thuật; thấy năng lượng đi vào, đại lượng đo, cặp NDT tương ứng trên cùng sơ đồ. (2) 2D: một vật có hốc, đổi cách "nhìn" (âm, tia X, nhiệt, nội soi); thấy cái gì hiện, cái gì mất.
- Lỗi: thiếu sót nội dung nêu trên; không thấy sai vật lý.

### y-te/noi-soi-y-te.mdx
- Sâu 4: đủ nguyên lý, thiếu chất lượng ảnh. Minh hoạ 4: ba thẻ tốt, chưa thấy bẻ góc trong không gian.
- Sơ sài: khẩu độ số NA; độ phân giải, độ sâu trường ảnh; đo kích thước qua borescope (stereo, đo pha) cho phía NDT.
- Minh hoạ: (1) 3D: đầu ống trong bồn/cánh tuabin, kéo góc bẻ hai trục và đẩy ống; thấy vùng đã nhìn và góc khuất.
- Lỗi: không.

### y-te/sieu-am-y-te.mdx
- Sâu 4: thiếu phân giải ngang và ảnh giả. Minh hoạ 4: thiếu hội tụ và artifact.
- Sơ sài: hội tụ, phân giải ngang; ảnh giả (bóng cản, tăng âm sau nang, dội lặp) đối chiếu UT; các loại đầu dò cong, mảng pha; TGC đối chiếu DAC/TCG.
- Minh hoạ: (1) 2D: chọn loại vật trong mô (sỏi, nang, khí), bật TGC; thấy ảnh giả xuất hiện.
- Lỗi: CÓ (mục 6).

### y-te/x-quang-va-ct-y-te.mdx
- Sâu 4: thiếu tán xạ và đầu thu. Minh hoạ 4: ba thẻ tốt.
- Sơ sài: tán xạ và lưới chống tán xạ; đầu thu số; ảnh giả CT (cứng hoá chùm, chuyển động, kim loại), dùng chung với CT công nghiệp.
- Minh hoạ: (1) 2D: bật vật kim loại, lọc chùm, chuyển động; thấy ảnh giả trên lát CT (có thể mở rộng từ CatLopCT.astro).
- Lỗi: nguồn ghi "cần kiểm chứng" (mục 5).

### y-te/y-hoc-hat-nhan.mdx
- Sâu 4: thiếu đánh đổi chất lượng ảnh. Minh hoạ 4: ba thẻ tốt, ống chuẩn trực chưa tự chỉnh được.
- Sơ sài: chu kỳ bán rã hiệu dụng (sinh học + vật lý); ống chuẩn trực (phân giải so độ nhạy); hiệu chỉnh suy giảm, PET-CT; nguồn Tc-99m từ máy phát Mo-99.
- Minh hoạ: (1) 2D: kéo chiều dài, bề rộng lỗ chuẩn trực và khoảng cách nguồn; thấy độ nhoè và số đếm.
- Lỗi: CÓ (mục 8).

## Ứng dụng theo ngành

### ung-dung/kiem-tra-duong-ong-bang-pig.mdx
- Sâu 3: liệt kê công nghệ tốt, thiếu phần đánh giá dữ liệu. Minh hoạ 4: ba thẻ ổn, chưa thấy bản đồ theo chu vi.
- Sơ sài: "Quy trình": định cỡ, dung sai, xác suất phát hiện (POD/POI) theo API 1163; đánh giá mất kim loại còn lại (ví dụ ASME B31G, tra nguồn); mốc định vị trên mặt đất (AGM), giới hạn tốc độ. "Ứng dụng": mới một gạch đầu dòng.
- Minh hoạ: (1) 3D: đoạn ống xoay được, đặt ăn mòn trong/ngoài, kéo pig; thấy bản đồ trải phẳng theo vị trí giờ đồng hồ (3D cần thiết). (2) 2D: kéo sai số odometer và số mốc; thấy sai lệch điểm đào.
- Lỗi: "cần kiểm chứng" hiện trên trang (mục 5).

### ung-dung/tim-cot-thep-trong-be-tong.mdx
- Sâu 3: half-cell và giới hạn thiết bị còn chung chung. Minh hoạ 4: chỉ một thanh/một đường quét.
- Sơ sài: ngưỡng đọc half-cell theo ASTM C876; độ sâu tối đa, ảnh hưởng đường kính và khoảng cách thanh với cover meter; tần số ăng-ten GPR cho bê tông và phân giải; ví dụ đọc B-scan nhiều lớp thép, ống ngầm.
- Minh hoạ: (1) 3D: lưới thép hai lớp, quét hai hướng, kéo lát sâu; thấy C-scan từng lớp. (2) 2D: chọn mức ăn mòn; thấy bản đồ đẳng thế half-cell.
- Lỗi: "cần kiểm chứng" hiện trên trang (mục 5).

### ung-dung/tim-ho-rong-trong-dat.mdx
- Sâu 4: đủ bốn phương pháp. Minh hoạ 4: địa chấn và vi trọng lực chưa có.
- Sơ sài: GPR với hốc chứa nước (εr cao, đảo pha); bảng εr, độ dẫn điện vài loại đất; địa chấn/MASW và vi trọng lực thêm ví dụ số; so sánh chọn phương pháp theo đất.
- Minh hoạ: (1) 2D: kéo độ sâu, bán kính hốc; thấy đường dị thường trọng lực và ngưỡng máy đo được. (2) 2D: chọn đất, độ sâu, cỡ hốc; thấy phương pháp nào khả thi.
- Lỗi: "cần kiểm chứng" hiện trên trang (mục 5).

## Nghề và tổng quan

### nghe-ndt/chung-chi-va-lo-trinh.mdx
- Sâu 2: khung chung, không có số giờ, kinh nghiệm, chi tiết thi. Minh hoạ 1: chỉ có một bảng.
- Sơ sài: nêu ấn bản ISO 9712:2021 (bài chỉ nhắc TCVN tương đương bản 2012, lịch sử NDT đã nói 2021 thay 2012); bảng số giờ đào tạo và tháng kinh nghiệm theo phương pháp, cấp; thị lực, điểm đạt, thi lại, chu kỳ 5 và 10 năm; lĩnh vực sản phẩm/công nghiệp; nơi chứng nhận ở Việt Nam (chỉ khi có nguồn).
- Minh hoạ: (1) 2D: chọn phương pháp và cấp đích; thấy lộ trình, số giờ, tháng kinh nghiệm. (2) 2D: dòng thời gian cấp, gia hạn, tái chứng nhận theo năm cấp.
- Lỗi: CÓ (mục 10). Nghi ngờ: tên chương trình ACCP có thể đã đổi (ASNT 9712), cần tra asnt.org.

### tong-quan/lich-su-ndt.mdx
- Sâu 3: thiếu lịch sử nhiều phương pháp. Minh hoạ 4: ba thẻ dòng thời gian đủ dùng.
- Sơ sài: AE (Kaiser), LT, IRT (bài nói bảy phương pháp cơ bản nhưng không có mốc LT); mỗi mốc thêm bối cảnh vì sao ra đời; mốc Việt Nam; gỡ các mốc chưa đủ nguồn hoặc tra cho xong.
- Minh hoạ: (1) 2D: chọn một mốc; thấy sơ đồ thiết bị thời đó cạnh thiết bị hiện nay.
- Lỗi: nghi ngờ (mục 7).

## Danh sách lỗi

1. Sai vật lý. kien-thuc-nen/song.mdx dòng 13: "Vì vậy trong nước chỉ có sóng dọc, và đây là lý do người ta phải dùng chất tiếp âm lỏng hoặc gel giữa đầu dò và chi tiết." Chất tiếp âm cần vì khe không khí phản xạ gần hết sóng (am.mdx dòng 11, 121), không phải vì nước chỉ truyền sóng dọc.
2. Sai phân loại. kien-thuc-nen/vat-lieu-va-qua-trinh.mdx dòng 164 và 285: "UT: tìm khuyết tật thể tích (rỗ, ngậm xỉ, thiếu ngấu, tách lớp, nứt)". Thiếu ngấu, tách lớp, nứt là khuyết tật dạng mặt (phẳng).
3. Thiếu phương pháp. Cùng bài, dòng 313: "| Gấp nếp, nứt rèn | Rèn | MT, PT, ET |". Nứt rèn (forging burst) thường nằm bên trong, ba phương pháp bề mặt không thấy; cần UT.
4. Ghi chú soạn bài lộ ra trang. y-te/anh-nhiet-y-te.mdx dòng 121: "Bài chưa có mốc lịch sử nào đã được xác nhận bằng nguồn nên không nêu." (dòng 187 tương tự).
5. Trái STYLE_GUIDE mục 1.5 ("cần kiểm chứng" không đưa vào bản phát hành): tim-cot-thep dòng 94, 121, 162, 191, 213, 214; kiem-tra-duong-ong-bang-pig dòng 177–179; tim-ho-rong dòng 197, 203; lich-su-ndt dòng 137, 199; phần nguồn anh-nhiet-y-te dòng 65, 67 và x-quang-va-ct-y-te dòng 65, 71.
6. Thiếu chính xác lịch sử. y-te/sieu-am-y-te.mdx dòng 131, 201: "Pierre Curie mô tả hiệu ứng áp điện năm 1880". Phát hiện này của hai anh em Jacques và Pierre Curie.
7. Nghi ngờ. tong-quan/lich-su-ndt.mdx dòng 110 (và 22, 154, 207, DongThoiGian.astro dòng 87, 105): "1851: Léon Foucault phát hiện dòng xoáy". Năm thường được dẫn là 1855; cần tra lại nguồn.
8. Thiếu chữ, hai giọng lệch. y-te/y-hoc-hat-nhan.mdx dòng 117: "dược chất y tế thì tự suy yếu trong giờ" (giọng dân dã dòng 179 ghi "trong vài giờ").
9. Câu hỏng. kien-thuc-nen/tia-x-va-buc-xa.mdx dòng 119, 221: "phổ kéo dài sang năng lượng cao và cao hơn". Ý đúng có lẽ là phổ kéo sang năng lượng cao hơn và đường cong cao hơn.
10. Chính tả. nghe-ndt/chung-chi-va-lo-trinh.mdx dòng 91: "nhận biệt màu" (đúng: "nhận biết màu").
