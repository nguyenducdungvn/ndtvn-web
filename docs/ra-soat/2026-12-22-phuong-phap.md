# Rà soát 15 bài Phương pháp NDT (chỉ đọc, không sửa repo)

Phạm vi: đọc toàn văn 15 bài .mdx. Với component minh hoạ, chỉ đọc lướt phần tiêu đề, điều khiển, ghi chú và một phần mã; không chạy thử trên trình duyệt.

## Nhận xét chung
- Không bài nào trong 15 bài có hình trong thân bài: minh hoạ dồn hết ở cuối. Việc có lợi nhất là thêm sơ đồ 2D tĩnh ngay dưới mục "Nguyên lý" (có thể cắt từ cảnh có sẵn của component) và một dòng liên kết tới minh hoạ.
- Đa số bài đã có minh hoạ 3 thẻ, nên phần cần bù chủ yếu là độ sâu chữ viết (ví dụ tính số, đọc tín hiệu, giới hạn định lượng).
- Thứ gì thêm vào phải giữ hai giọng cùng số liệu; số mới phải tra nguồn và ghi docs/SOURCES.md.

Điểm ghi theo dạng: Sâu / Minh hoạ (5 = không cần làm gì).

---

## 1. vi-ba-song-milimet — Sâu 3 / Minh hoạ 4
Lý do: nguyên lý rõ, nhưng thiếu định lượng và cách đọc kết quả; minh hoạ đã có phản xạ và quét C-scan, chưa có trục độ sâu.

Còn sơ sài:
- Nguyên lý: chưa nói hằng số điện môi phức, hệ số tổn hao; chưa có ví dụ bước sóng trong vật liệu (λ/√ε) và bảng ε, tổn hao của vật liệu thường gặp (cần nguồn).
- Nguyên lý/Thiết bị: cách ra độ sâu nhờ quét dải tần rộng (đáp ứng miền thời gian, độ phân giải theo sâu phụ thuộc băng thông) chưa có.
- Nguyên lý: chỉ nói tên SAR, chưa giải thích; trường gần/xa của đầu dò ống dẫn sóng chưa nêu kích thước.
- Phát hiện được gì: chưa có cỡ khuyết tật nhỏ nhất hay độ sâu đạt được từ nghiên cứu đã trích.

Minh hoạ nên thêm:
- 2D: kéo độ sâu tách lớp và băng thông, thấy hai đỉnh (mặt trên, tách lớp) trên đồ thị theo thời gian tách ra hoặc dính lại.
- 2D: kéo khoảng cách đầu dò–mặt vật, thấy biên độ và pha dao động, hiểu vì sao phải giữ khoảng cách ổn định.

Lỗi: không.

## 2. ro-tu-thong-mfl — Sâu 3 / Minh hoạ 4
Lý do: đủ ý cơ bản, thiếu phần từ hoá và định cỡ; minh hoạ quét, lift-off, mặt trên/dưới đã tốt.

Còn sơ sài:
- Nguyên lý: chưa có đường cong B–H, độ từ thẩm, mức từ hoá cần đạt; vì sao thiếu bão hoà thì tín hiệu yếu (mới chỉ nêu trong FAQ).
- Nguyên lý: chưa giải thích thành phần Bx, Bz (minh hoạ dùng nhưng bài không nhắc), bề rộng và chiều dài khuyết tật đổi tín hiệu ra sao.
- Thiết bị/Quy trình: ảnh hưởng tốc độ quét; kỹ thuật phân biệt mặt trên/dưới (bài chỉ nói "có thêm cảm biến"); hướng từ hoá dọc và ngang cho ống, ILI.
- Phát hiện được gì: chưa có ví dụ số về chiều dày thành quét được, ngưỡng mất kim loại (cần nguồn).

Minh hoạ nên thêm:
- 2D: kéo cường độ từ hoá và chiều dày thành, điểm chạy trên đường B–H, biên độ rò đổi theo.
- 3D: máy quét sàn bồn đi theo các lượt, kéo độ chồng lấn, thấy bản đồ ăn mòn mặt dưới và dải bị sót.

Lỗi: không.

## 3. nhiet-hong-ngoai-irt — Sâu 3 / Minh hoạ 4
Lý do: vật lý bức xạ ổn, phần đọc ảnh và đánh giá còn mỏng.

Còn sơ sài:
- Thiết bị: NETD, IFOV mới định nghĩa; cần ví dụ tính kích thước vật nhỏ nhất đo được theo khoảng cách (IFOV × khoảng cách, quy tắc nhiều điểm ảnh).
- Quy trình bước 6: cách đánh giá ΔT so vật tương đương, hiệu chỉnh theo tải (dòng), bảng mức ưu tiên (chỉ khi có nguồn).
- Nguyên lý: truyền nhiệt (dẫn, đối lưu, bức xạ) và ảnh hưởng gió, nắng khi soi lò hơi, bồn.
- Nguyên lý, kỹ thuật chủ động: khoá pha và pha ảnh chỉ kể tên; chưa nói độ sâu khuyết tật so với đường kính.

Minh hoạ nên thêm:
- 2D: kéo khoảng cách camera, thấy lưới điểm ảnh phủ lên mối nối và nhiệt độ đọc được bị "pha loãng".
- 2D: chọn mức tải và gió, thấy ΔT của mối nối lỏng đổi.

Lỗi:
- Dòng 17: "Camera không tiếp xúc nên không phát bức xạ ion hoá, nhưng nguy hiểm điện vẫn còn." Sai quan hệ nhân quả: không phát bức xạ ion hoá không phải vì không tiếp xúc, mà vì camera chỉ thu hồng ngoại.

## 4. dong-xoay-xung-pec — Sâu 3 / Minh hoạ 4
Lý do: giới hạn nêu kỹ, nhưng nguyên lý định tính và số liệu gần như từ một nhà cung cấp.

Còn sơ sài:
- Nguyên lý: chưa cho thấy đường tín hiệu tắt dần (thang log), điểm gãy khi dòng xoáy chạm mặt xa, quan hệ thời gian tắt với chiều dày bình phương (minh hoạ có, bài không nói).
- Quy trình: chưa nói điểm tham chiếu, quy đổi ra phần trăm chiều dày, cỡ lưới đo so với footprint.
- Nguyên lý: ví dụ tính footprint bằng số; bài nêu công thức mà không có vùng đo ở lift-off 0.
- Phát hiện được gì: ảnh hưởng của đai, lưới gia cường, nhiệt độ; cách xác nhận vùng nghi ngờ (bóc cửa sổ, UT đo dày).

Minh hoạ nên thêm:
- 3D: đoạn khuỷu ống bọc bảo ôn, người đọc đặt đầu dò theo lưới, thấy bản đồ chiều dày trung bình hiện dần và so với vết ăn mòn thật.

Lỗi:
- Dòng 109 và 168 (nghi ngờ, khó hiểu): "khuyết tật nhỏ nhất khoảng 50 % chiều dày bảo ôn" không nói là kích thước gì (đường kính vùng mất kim loại hay chiều sâu); cần đối chiếu nguồn.
- Dòng 187: "nội dung chi tiết chưa đọc nên phạm vi áp dụng cần kiểm chứng" là ghi chú nội bộ lộ ra bản phát hành, trái STYLE_GUIDE mục 1.5.

## 5. sieu-am-mang-pha-paut — Sâu 3 / Minh hoạ 5
Lý do: minh hoạ đã đủ (luật trễ, thuỳ lưới, S-scan, 3D); chữ viết thiếu kế hoạch quét và đọc ảnh.

Còn sơ sài:
- Quy trình bước 1: kế hoạch quét (độ lệch đầu dò, nửa bước và bước đầy, vì sao tia phải vuông góc mép vát).
- Quy trình bước 5: cách phân biệt chỉ thị thật với tiếng vọng hình học (chân hàn, mũ hàn), đo chiều dài, chiều cao.
- Nguyên lý: khẩu độ, trường gần của nhóm phần tử, giới hạn hội tụ và góc lái của nêm; ví dụ tính độ trễ.
- Thiết bị: FMC/TFM chưa nhắc.

Minh hoạ nên thêm:
- 2D: kéo độ lệch đầu dò so với tâm mối hàn, thấy vùng mối hàn được dải góc phủ và chỗ bị sót.

Lỗi:
- Thuật ngữ lệch: bài gọi "luật trễ (focal law)" (dòng 88), QuetPAUT3D.astro viết "độ trễ, tiếng Anh là delay law". Nhỏ, nên thống nhất.

## 6. phat-xa-am-ae — Sâu 3 / Minh hoạ 4
Lý do: nguyên lý, hit, định vị tuyến tính ổn; thiếu phần đánh giá kết quả.

Còn sơ sài:
- Quy trình bước 6: biểu đồ tải–hit, mức hoạt động, cách xếp loại nguồn (cần nguồn).
- Định vị: định vị phẳng chỉ nêu "tối thiểu ba cảm biến"; chưa giải thích đường hyperbol, sai số do nhiều dạng sóng.
- Thiết bị/Quy trình: kiểm tra nguồn bằng gãy ngòi chì (Hsu–Nielsen), suy giảm và khoảng cách cảm biến.
- Hiệu ứng Felicity: chưa có ví dụ số.

Minh hoạ nên thêm:
- 2D: đặt nguồn trên tấm có 3 cảm biến, kéo vận tốc giả định, thấy các hyperbol giao nhau hoặc lệch.
- 2D: kéo chu trình tăng – xả – tăng tải, thấy hit xuất hiện theo Kaiser hoặc Felicity và tỉ số được tính.

Lỗi: không.

## 7. sieu-am-song-dan-tam-ngan-qsr — Sâu 2 / Minh hoạ 3
Lý do: phần lớn là phạm vi áp dụng của hãng, nguyên lý chỉ định tính, hai nguồn.

Còn sơ sài:
- Nguyên lý: chưa giải thích mode SH0, SH1, tần số cắt và đường cong tán sắc (kiến thức chung, không phải thuật toán của hãng; cần nguồn).
- Nguyên lý: vì sao có "chiều dày nhỏ nhất" bên cạnh trung bình (cơ chế cắt mode) chưa nói.
- Phát hiện được gì: ảnh hưởng của lớp phủ, chất bám, vị trí ăn mòn ở mặt trong hay ngoài; điều kiện đường ống (đường kính, chiều dày) nếu hãng công bố.
- Ứng dụng: chỉ một gạch đầu dòng; thiếu so sánh với UT, PEC, nhấc ống khỏi gối.

Minh hoạ nên thêm:
- 2D: đường cong tán sắc SH, kéo chiều dày còn lại và tần số, điểm trên đường cong chạy, thời gian đến đổi, tới tần số cắt thì mode không qua được.

Lỗi:
- Dòng 115: "Chỉ nhìn giờ đến, bạn đoán được đoạn lầy dài cỡ nào." Ví von gây hiểu sai: thời gian đến không tách được độ sâu với bề dài vùng ăn mòn, chỉ cho giá trị trung bình trên đường (đúng như dòng 127 và 131).
- Dòng 176 và 180: "nên ghi là cần kiểm chứng", "Ngành cụ thể dùng kỹ thuật này: cần kiểm chứng." Ghi chú nội bộ lộ ra bản phát hành.

## 8. sieu-am-tofd — Sâu 4 / Minh hoạ 4
Lý do: nguyên lý, pha, vùng chết, tiêu chuẩn đã khá đủ.

Còn sơ sài:
- Nguyên lý: ví dụ tính bằng số (PCS, t ra d); ước lượng bề dày vùng chết.
- Phân tích: hình dạng chỉ thị điển hình trên B-scan (nứt, rỗ, xỉ, thiếu thấu chân, khuyết tật hở mặt làm mất sóng lướt).
- Nguyên lý: quét song song và không song song, D-scan; TOFD không cho biết vị trí ngang khi quét một đường.
- Nguyên lý: tín hiệu chuyển dạng sóng đến sau phản xạ đáy.

Minh hoạ nên thêm:
- 2D: chọn loại khuyết tật, thấy ảnh B-scan tương ứng rồi tự đoán, bấm xem đáp án.

Lỗi: không.

## 9. chup-anh-buc-xa-so-dr-cr — Sâu 3 / Minh hoạ 4
Lý do: nguyên lý đầu thu rõ, thiếu định lượng chất lượng ảnh và kỹ thuật chụp.

Còn sơ sài:
- Nguyên lý: độ nhoè hình học và nhoè trong đầu thu, độ phóng đại, SRb quyết định ra sao.
- Nguyên lý: SNRN "chuẩn hoá" theo gì chưa giải thích; giá trị yêu cầu theo ISO 17636-2 (chỉ khi tra được).
- Quy trình bước 3: một thành/hai thành, chụp tiếp tuyến chỉ kể tên; chưa có cách đo thành còn lại.
- Thiết bị: bóng ma, lưu ảnh của tấm CR và DDA, tán xạ và màn chì.

Minh hoạ nên thêm:
- 2D: chụp tiếp tuyến ống có bảo ôn, kéo vị trí nguồn và độ sâu ăn mòn, thấy ảnh biên thành và số đo đã hiệu chỉnh phóng đại.
- 2D: kéo SRb và khoảng cách, thấy cặp dây IQI kép nào còn tách được.

Lỗi:
- Dòng 112: "Độ nhạy chỉ thị chất lượng ảnh (Image Quality Indicator – IQI)". Gán sai thuật ngữ: IQI là "vật chỉ thị chất lượng ảnh" (miếng thử), không phải tên một độ nhạy. Giọng dân dã (dòng 172) viết đúng.

## 10. dong-xoay-mang-eca — Sâu 3 / Minh hoạ 4
Lý do: chủ yếu nói khác biệt với ET; thiếu độ phân giải mảng và ví dụ đọc C-scan.

Còn sơ sài:
- Nguyên lý: khoảng cách cuộn, độ phủ hiệu dụng, vùng nhạy giữa hai cuộn, độ phân giải ngang.
- Quy trình: cân bằng kênh, bù lift-off, tốc độ quét liên quan tần số ghép kênh.
- Phát hiện được gì: định cỡ chiều sâu nứt trên thép carbon (bài chỉ nhắc ở mục tiêu chuẩn), giới hạn lớp phủ.
- Ứng dụng: ví dụ so sánh với MT/PT trên mối hàn còn sơn.

Minh hoạ nên thêm:
- 3D: đầu dò mềm ôm chân mối hàn hoặc rãnh đuôi én, kéo dọc, thấy kênh nào sáng và C-scan trải phẳng.

Lỗi:
- Dòng 87 và 134 (nghi ngờ): "Tuyệt đối (absolute): một cuộn vừa phát vừa thu" đặt ngang hàng với "Phát–thu". Tuyệt đối/vi sai là cách lấy tín hiệu, còn một cuộn/phát–thu là cách nối cuộn; đầu dò phát–thu vẫn có thể là tuyệt đối. Cần đối chiếu tài liệu hãng.

## 11. dong-xoay-et — Sâu 2 / Minh hoạ 5
Lý do: hai component rất đầy đủ, nhưng bài viết không giải thích những gì chúng thể hiện.

Còn sơ sài:
- Nguyên lý: đọc mặt phẳng trở kháng (pha, biên độ, cân bằng, xoay pha), độ trễ pha theo độ sâu; ví dụ tính δ cho 2–3 vật liệu.
- Thiết bị: đầu dò tuyệt đối và vi sai; bọc chắn; hệ số lấp đầy của bobbin.
- Ứng dụng ống trao đổi nhiệt: tấm đỡ, cặn, khuyết tật mặt trong/ngoài, chọn tần số t/δ ≈ 1, đa tần.
- Hạn chế: thép ferit cần từ hoá bão hoà, trường xa (remote field) chỉ cần nhắc.

Minh hoạ nên thêm: không cần thêm; đưa hình tĩnh của mặt phẳng trở kháng vào thân bài.

Lỗi: không.

## 12. chup-cat-lop-ct — Sâu 3 / Minh hoạ 4
Lý do: chuỗi dựng ảnh rõ; thiếu artifact, độ phân giải định lượng.

Còn sơ sài:
- Phát hiện được gì: từng artifact (làm cứng chùm, tán xạ, sọc kim loại, vòng): nguyên nhân, hình dạng, cách giảm.
- Nguyên lý: ví dụ tính M, voxel, trường nhìn; độ nhoè tiêu điểm (M−1)×f; số hình chiếu theo số điểm ảnh.
- Quy trình bước 6: ngưỡng phân đoạn, đo bề mặt, phân tích rỗ, sai số đo.
- Ứng dụng: so sánh với laminography cho tấm phẳng (tuỳ chọn).

Minh hoạ nên thêm:
- 2D: bật từng artifact trên một lát cắt, kéo bộ lọc kim loại, thấy sọc và vệt tối đổi.
- 3D: khối vật đúc có rỗ, kéo mặt cắt, thấy lỗ rỗng theo vị trí và độ sâu (mục 3D hiện chỉ xuất hiện trong phần kể chuyện, chưa thấy có điều khiển cắt khối).

Lỗi:
- Dòng 61, 63, 65: tên nguồn kèm "cần kiểm chứng)"; dòng 214: "Phạm vi chi tiết cần kiểm chứng trên trang ISO." Ghi chú nội bộ lộ ra bản phát hành.

## 13. sieu-am-ut/index — Sâu 3 / Minh hoạ 4
Lý do: tổng quan tốt nhưng thiếu hiệu chuẩn, định cỡ; ba chuyên đề còn "sắp có"; bốn minh hoạ dồn cuối.

Còn sơ sài:
- Nguyên lý: trở kháng âm và hệ số phản xạ (ví dụ thép–không khí, thép–nước), bước sóng và nửa bước sóng bằng số.
- Quy trình: hiệu chuẩn V1/V2, DAC/TCG, độ nhạy tham chiếu.
- Quy trình: định vị khuyết tật bằng đầu dò góc (quãng đường âm, hình chiếu, độ sâu, bước nhảy) và định cỡ 6 dB.
- Hiển thị: B-scan, C-scan mới một dòng.

Minh hoạ nên thêm:
- 2D: kéo đầu dò trên tấm, A-scan, B-scan, C-scan dựng đồng thời.
- 2D: đầu dò góc, kéo vị trí, đọc quãng đường âm rồi tính độ sâu và khoảng cách ngang (bổ sung số đọc cho cảnh 3D sẵn có).

Lỗi:
- Dòng 141: "Sóng đi thẳng (sóng dọc) chạy trong thép khoảng 5.900 m/s. Sóng đi xiên của đầu dò góc (sóng ngang) chậm hơn". Sai vật lý: sóng dọc/ngang phân biệt theo phương dao động của hạt so với phương truyền, không theo đi thẳng hay xiên (sóng ngang pháp tuyến đi thẳng, sóng dọc khúc xạ đi xiên; chính bài đầu dò có nêu cả hai).

## 14. sieu-am-ut/dau-do-va-chum-tia — Sâu 4 / Minh hoạ 4
Lý do: cấu tạo, loại đầu dò, hội tụ đầy đủ.

Còn sơ sài:
- Trường gần: ví dụ tính N và nửa góc loe bằng số.
- Đầu dò góc: điểm ra, chỉ số đầu dò, góc tới hạn quyết định dải góc (đang đẩy sang bài Âm).
- Tần số và băng thông: cách đọc phiếu đặc tính đầu dò.

Minh hoạ nên thêm:
- 2D: kéo góc nêm, thấy tia dọc, tia ngang trong thép và các góc tới hạn (nếu bài Âm đã có thì chỉ liên kết).
- 2D: đầu dò kép, kéo góc mái, thấy vùng hội tụ giả dịch theo độ sâu.

Lỗi: không.

## 15. sieu-am-ut/tiep-xuc-va-nhung — Sâu 4 / Minh hoạ 4
Lý do: quãng nước, tiếng vọng lặp, ba chế độ đo đã rõ.

Còn sơ sài:
- Nhúng: góc khúc xạ khi nghiêng đầu dò trong nước để tạo sóng ngang; mặt cong làm chùm phân kỳ, hội tụ.
- Nhúng: biến thể cột nước, con lăn (đầu dò bánh xe).
- Tiếp xúc: ảnh hưởng độ nhám, nhiệt độ cao tới chất tiếp âm và vận tốc.

Minh hoạ nên thêm:
- 2D: nghiêng đầu dò trong bể, thấy sóng dọc và sóng ngang trong thép xuất hiện hoặc mất theo góc.

Lỗi: không.

---

## 5 bài yếu nhất (ưu tiên viết bổ sung)
1. sieu-am-song-dan-tam-ngan-qsr
2. dong-xoay-et (chữ viết; minh hoạ đã đủ)
3. sieu-am-ut/index
4. dong-xoay-mang-eca
5. dong-xoay-xung-pec
