export type MucPP = { ten: string; href?: string; mo: string };
export type NhomPP = { ten: string; id: string; mo: string; nen: string[]; pp: MucPP[] };

// Mục chưa có href = "sắp có" (hiện mờ, không có liên kết).
const UT: MucPP = { ten: 'Siêu âm (UT)', href: '/phuong-phap/sieu-am-ut/', mo: 'Dùng tiếng vọng siêu âm tìm khuyết tật bên trong, đo chiều dày.' };
const RT: MucPP = { ten: 'Chụp ảnh bức xạ (RT)', href: '/phuong-phap/chup-anh-buc-xa-rt/', mo: 'Tia X hoặc gamma xuyên qua vật, khuyết tật hiện thành vệt trên phim.' };
const MT: MucPP = { ten: 'Hạt từ (MT)', href: '/phuong-phap/hat-tu-mt/', mo: 'Từ hoá thép, hạt từ tụ lại chỉ ra vết nứt bề mặt và gần bề mặt.' };
const PT: MucPP = { ten: 'Thẩm thấu (PT)', href: '/phuong-phap/tham-thau-pt/', mo: 'Chất lỏng thấm vào khe nứt hở rồi được hút ra thành chỉ thị.' };
const VT: MucPP = { ten: 'Kiểm tra bằng mắt (VT)', href: '/phuong-phap/kiem-tra-bang-mat-vt/', mo: 'Phương pháp đầu tiên, nhìn và đo khuyết tật bề mặt.' };
const ET: MucPP = { ten: 'Dòng xoáy (ET)', href: '/phuong-phap/dong-xoay-et/', mo: 'Cảm ứng dòng điện xoáy để tìm nứt trên vật liệu dẫn điện.' };
const LT: MucPP = { ten: 'Rò rỉ (LT)', href: '/phuong-phap/ro-ri-lt/', mo: 'Tìm và đo chỗ rò qua thành bình, ống, mối hàn.' };

export const coBan: MucPP[] = [UT, RT, MT, PT, VT, ET, LT];

// Chia theo nguyên lý vật lý (tham khảo cách nhóm của nde-ed.org). "nen" = slug bài Kiến thức nền liên quan.
export const nhomPP: NhomPP[] = [
  { ten: 'Âm học – siêu âm', id: 'am-hoc', mo: 'Sóng âm tần số cao đi vào vật, phản xạ ở khuyết tật.', nen: ['song', 'am'],
    pp: [UT, { ten: 'Siêu âm mảng pha (PAUT)', href: '/phuong-phap/sieu-am-mang-pha-paut/', mo: 'Nhiều phần tử phát lệch thời gian để lái và hội tụ chùm tia.' },
      { ten: 'Siêu âm nhiễu xạ thời gian bay (TOFD)', href: '/phuong-phap/sieu-am-tofd/', mo: 'Cặp đầu dò bắt sóng nhiễu xạ ở hai mút vết nứt để đo chiều cao.' },
      { ten: 'Sóng dẫn tầm ngắn định lượng (QSR)', href: '/phuong-phap/sieu-am-song-dan-tam-ngan-qsr/', mo: 'Sóng dẫn chạy vòng quanh ống, đo chiều dày còn lại ngay dưới gối đỡ.' }] },
  { ten: 'Phát xạ âm', id: 'phat-xa-am', mo: 'Nghe tiếng "rắc" rất nhỏ do vết nứt phát ra khi vật chịu tải.', nen: ['song', 'am'],
    pp: [{ ten: 'Phát xạ âm (AE)', href: '/phuong-phap/phat-xa-am-ae/', mo: 'Cảm biến nghe sóng ứng suất từ khuyết tật đang phát triển.' }] },
  { ten: 'Bức xạ', id: 'buc-xa', mo: 'Tia X hoặc gamma xuyên qua vật, ghi lại bóng của khuyết tật.', nen: ['nguyen-tu-va-nguyen-to', 'tia-x-va-buc-xa'],
    pp: [RT, { ten: 'Chụp ảnh bức xạ số (DR/CR)', href: '/phuong-phap/chup-anh-buc-xa-so-dr-cr/', mo: 'Thay phim bằng tấm ghi ảnh số hoặc tấm phosphor.' },
      { ten: 'Chụp cắt lớp công nghiệp (CT)', href: '/phuong-phap/chup-cat-lop-ct/', mo: 'Chụp nhiều góc rồi tái tạo lát cắt và khối 3D bên trong vật.' }] },
  { ten: 'Điện từ', id: 'dien-tu', mo: 'Dùng dòng điện và từ trường để tìm khuyết tật trong kim loại.', nen: ['dien', 'tu'],
    pp: [MT, ET, { ten: 'Dòng xoáy mảng (ECA)', href: '/phuong-phap/dong-xoay-mang-eca/', mo: 'Nhiều cuộn dây ghép kênh quét một lượt, dựng ảnh C-scan.' }, { ten: 'Rò từ thông (MFL)', href: '/phuong-phap/ro-tu-thong-mfl/', mo: 'Từ hoá mạnh thành ống, đáy bồn; cảm biến bắt từ thông rò ở chỗ ăn mòn.' }, { ten: 'Dòng xoáy xung (PEC)', href: '/phuong-phap/dong-xoay-xung-pec/', mo: 'Đo chiều dày thép xuyên qua lớp bảo ôn, không phải bóc vỏ.' }] },
  { ten: 'Nhiệt', id: 'nhiet', mo: 'Đo bức xạ hồng ngoại để thấy chênh lệch nhiệt độ do khuyết tật.', nen: ['vat-lieu-va-qua-trinh'],
    pp: [{ ten: 'Nhiệt hồng ngoại (IRT)', href: '/phuong-phap/nhiet-hong-ngoai-irt/', mo: 'Camera nhiệt chụp phân bố nhiệt độ bề mặt.' }] },
  { ten: 'Vi ba – sóng milimét', id: 'vi-ba', mo: 'Sóng điện từ tần số cao xuyên qua vật liệu không dẫn điện như composite, nhựa, gốm.', nen: ['song', 'dien'],
    pp: [{ ten: 'Vi ba và sóng milimét', href: '/phuong-phap/vi-ba-song-milimet/', mo: 'Ăng-ten hoặc ống dẫn sóng quét vật, đo phản xạ để tìm tách lớp, rỗ trong composite.' }] },
  { ten: 'Bề mặt: quan sát và mao dẫn', id: 'be-mat', mo: 'Nhìn trực tiếp, hoặc dùng chất lỏng thấm vào khe hở bề mặt.', nen: ['mao-dan', 'vat-lieu-va-qua-trinh'],
    pp: [VT, PT] },
  { ten: 'Rò rỉ', id: 'ro-ri', mo: 'Tìm và đo dòng chất lỏng, khí đi qua thành chứa.', nen: ['vat-lieu-va-qua-trinh'],
    pp: [LT] },
];

export type MucNen = { slug: string; ten: string; mo: string; dungCho: string; co?: boolean };
// Theo 8 mục "Physics" của nde-ed.org. co: true = đã có bài.
export const kienThucNen: MucNen[] = [
  { slug: 'nguyen-tu-va-nguyen-to', ten: 'Nguyên tử và nguyên tố', mo: 'Proton, neutron, electron; đồng vị và phóng xạ.', dungCho: 'RT', co: true },
  { slug: 'dien', ten: 'Điện', mo: 'Dòng điện, điện áp, định luật Ôm, xoay chiều, trở kháng, cảm ứng.', dungCho: 'ET, MT, UT, RT', co: true },
  { slug: 'tu', ten: 'Từ', mo: 'Nam châm, đường sức, vật liệu sắt từ, vòng từ trễ.', dungCho: 'MT, MFL, ET', co: true },
  { slug: 'song', ten: 'Sóng', mo: 'Bước sóng, tần số, vận tốc; sóng dọc và sóng ngang.', dungCho: 'UT, PAUT, AE', co: true },
  { slug: 'am', ten: 'Âm', mo: 'Trở kháng âm, phản xạ, khúc xạ, góc tới hạn.', dungCho: 'UT, PAUT, AE', co: true },
  { slug: 'tia-x-va-buc-xa', ten: 'Tia X và bức xạ', mo: 'Phổ điện từ, ống tia X, suy giảm, an toàn bức xạ.', dungCho: 'RT, DR/CR', co: true },
  { slug: 'vat-lieu-va-qua-trinh', ten: 'Vật liệu và quá trình', mo: 'Kim loại, cấu trúc tinh thể, hàn, đúc, rèn và cơ chế hỏng.', dungCho: 'Mọi phương pháp', co: true },
  { slug: 'mao-dan', ten: 'Mao dẫn', mo: 'Sức căng bề mặt, góc tiếp xúc, chất lỏng dâng trong khe hẹp.', dungCho: 'PT', co: true },
];
export const tenNen = (slug: string) => kienThucNen.find((k) => k.slug === slug);
