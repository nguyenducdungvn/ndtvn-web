// Bảng luật cho công cụ "Chọn phương pháp NDT". Mọi luật đối chiếu với bài tương ứng trong src/pages/phuong-phap/.
// Mức cuối của mỗi phương pháp = mức xấu nhất qua các tiêu chí. Điều kiện "ưu tiên" chỉ nâng thứ tự trong nhóm.

export type Muc = 'tot' | 'han-che' | 'khong';
export type VatLieu = 'sat-tu' | 'khong-sat-tu' | 'composite' | 'be-tong';
export type KhuyetTat = 'nut' | 'moi-han' | 'an-mon' | 'tach-lop' | 'ro-ri';
export type ViTri = 'be-mat' | 'gan-be-mat' | 'ben-trong';
export type LuaChon = {
  vatLieu: VatLieu; khuyetTat: KhuyetTat; viTri: ViTri;
  motPhia: boolean; nong: boolean; anh: boolean; vanHanh: boolean;
};
export type LyDo = { cm: string; dd: string };
export type KetQuaPP = { id: string; ten: string; href: string; muc: Muc; lyDo: LyDo };
export type KetQua = { tot: KetQuaPP[]; hanChe: KetQuaPP[]; khong: KetQuaPP[] };

type Luat = { m: Muc } & LyDo;
const r = (m: Muc, cm: string, dd: string): Luat => ({ m, cm, dd });
type BaVT = [Luat, Luat, Luat]; // hở bề mặt, gần bề mặt, bên trong
type TheoKT = Record<KhuyetTat, Luat | BaVT>;

type PP = {
  id: string; ten: string; href: string;
  vl?: Partial<Record<Exclude<VatLieu, 'be-tong'>, Luat>>;
  kt: TheoKT;
  motPhia?: Luat; nong?: Luat; vanHanh?: Luat;
  uuTienAnh?: boolean; uuTienTai?: boolean;
};

const SAT_TU_KHONG = r('khong', 'Chỉ dùng cho vật liệu sắt từ; vật liệu này không nhiễm từ.', 'Chỉ chạy với thép nhiễm từ. Vật liệu này không nhiễm từ.');
const DAN_DIEN_KHONG = r('khong', 'Chỉ dùng cho vật liệu dẫn điện; composite, nhựa không dẫn điện.', 'Cần vật liệu dẫn điện. Nhựa và composite thì không.');
const SAT_TU_KHO = r('han-che', 'Vật liệu sắt từ khó hơn: độ từ thẩm cao làm độ sâu thấm rất nhỏ và tín hiệu nhiễu.', 'Thép nhiễm từ làm tín hiệu nhiễu, dòng xoáy chỉ thấm rất nông.');
const UT_VL_KSF = r('han-che', 'Thép không gỉ austenit hạt thô gây tán xạ và nhiễu; vật liệu khác bài chưa bàn riêng.', 'Thép không gỉ austenit hạt thô làm sóng tán xạ, nhiễu nhiều. Vật liệu khác bài chưa bàn riêng.');
const UT_VL_CP = r('han-che', 'Bài chưa bàn riêng về composite; cần quy trình riêng cho vật liệu này.', 'Bài chưa nói riêng về composite. Loại vật liệu này cần quy trình riêng.');

const BAI_CHUA_BAN_CP = r('han-che', 'Bài chưa bàn composite.', 'Bài chưa nói tới composite.');
const UT_VUNG_CHET = 'Vùng chết sát bề mặt khi dùng đầu dò tiếp xúc làm khó thấy khuyết tật nông.';
const UT_VUNG_CHET_DD = 'Sát mặt có vùng chết dưới đầu dò, nên khuyết tật nông dễ bị bỏ sót.';
const utNong = r('han-che', UT_VUNG_CHET, UT_VUNG_CHET_DD);

const KHONG_NHIEU = (cm: string, dd: string) => r('khong', cm, dd);
const CHI_HO = r('khong', 'Chỉ phát hiện khuyết tật hở ra bề mặt.', 'Chỉ thấy khuyết tật hở ra mặt. Nằm bên trong thì chịu.');
const BE_MAT_ONLY_NUT_TRONG = r('khong', 'Bài VT chỉ nêu khuyết tật nhìn thấy trên bề mặt; không phát hiện khuyết tật nằm dưới bề mặt hay bên trong.', 'Bài VT chỉ nói khuyết tật nhìn thấy trên mặt. Dưới mặt hay bên trong thì không thấy.');
const VT_TACH_LOP = r('khong', 'Bài VT không nêu tách lớp; bài chỉ nêu khuyết tật nhìn thấy trên bề mặt.', 'Bài VT không nói tách lớp. Bài chỉ nói khuyết tật nhìn thấy trên mặt.');
const RT_NUT = r('han-che', 'Nứt mà mặt nứt lệch nhiều so với hướng chùm tia thì khó thấy; chỉ thấy rõ khi mặt nứt gần song song chùm tia.', 'Nứt lệch nhiều so với chùm tia thì khó thấy. Mặt nứt gần song song chùm tia mới rõ.');
const RT_TACH_LOP = r('khong', 'Bài không nêu tách lớp; tách lớp phẳng song song mặt tấm, lệch nhiều so với chùm tia, nên không nên trông cậy.', 'Bài không nói tới tách lớp. Tách lớp dẹt song song mặt tấm, lệch nhiều so với chùm tia, đừng trông cậy.');
const CHI_NHAM_NUT_MOI = (ten: string) => r('khong', `Bài ${ten} không nêu khuyết tật mối hàn dạng rỗ khí, xỉ, không ngấu.`, `Bài ${ten} không nói tới rỗ khí, xỉ, không ngấu trong mối hàn.`);

export const bangLuat: PP[] = [
  { id: 'UT', ten: 'Siêu âm (UT)', href: '/phuong-phap/sieu-am-ut/',
    vl: { 'khong-sat-tu': UT_VL_KSF, composite: UT_VL_CP },
    kt: {
      nut: [utNong, utNong, r('tot', 'Nứt là khuyết tật phẳng mà siêu âm phát hiện tốt.', 'Nứt là khuyết tật dạng phẳng, siêu âm bắt rất tốt.')],
      'moi-han': [utNong, utNong, r('tot', 'Phát hiện ngậm xỉ, rỗ khí, thiếu ngấu; với khuyết tật khối nhỏ độ tin cậy thấp hơn khuyết tật phẳng.', 'Thấy được xỉ, rỗ khí, không ngấu. Khuyết tật khối nhỏ thì kém tin cậy hơn.')],
      'an-mon': r('tot', 'Đo được suy giảm chiều dày do ăn mòn.', 'Đo chiều dày còn lại, biết ngay chỗ nào bị ăn mòn mỏng đi.'),
      'tach-lop': r('tot', 'Đầu dò thẳng tìm tách lớp trong tấm.', 'Đầu dò thẳng chiếu vuông góc tấm, bắt được tách lớp.'),
      'ro-ri': KHONG_NHIEU('Bài UT không nêu tìm rò rỉ; việc này thuộc kiểm tra rò rỉ (LT).', 'Bài UT không nói tới tìm chỗ rò. Việc đó của kiểm tra rò rỉ (LT).'),
    } },
  { id: 'PAUT', ten: 'Siêu âm mảng pha (PAUT)', href: '/phuong-phap/sieu-am-mang-pha-paut/',
    vl: { 'khong-sat-tu': UT_VL_KSF, composite: UT_VL_CP },
    kt: {
      nut: [utNong, utNong, r('tot', 'Phát hiện nứt, thiếu ngấu trong mối hàn; lái và hội tụ chùm tia, cho ảnh quét.', 'Bắt được nứt, không ngấu trong mối hàn. Chùm tia lái được, cho ra ảnh quét.')],
      'moi-han': [utNong, utNong, r('tot', 'Phát hiện thiếu ngấu, thiếu thấu, ngậm xỉ, rỗ khí trong mối hàn.', 'Thấy thiếu ngấu, thiếu thấu, xỉ và rỗ khí trong mối hàn.')],
      'an-mon': r('tot', 'Lập bản đồ ăn mòn (corrosion mapping) trên thành ống, bình.', 'Vẽ được bản đồ ăn mòn trên thành ống, bình.'),
      'tach-lop': r('han-che', 'Bài PAUT chưa nêu tách lớp; cùng nguyên lý siêu âm với UT nên có thể cân nhắc.', 'Bài PAUT chưa nói tách lớp. Cùng gốc siêu âm với UT nên có thể cân nhắc.'),
      'ro-ri': KHONG_NHIEU('Bài PAUT không nêu việc tìm rò rỉ.', 'Bài PAUT không nói tới việc tìm chỗ rò.'),
    }, uuTienAnh: true },
  { id: 'TOFD', ten: 'Siêu âm nhiễu xạ thời gian bay (TOFD)', href: '/phuong-phap/sieu-am-tofd/',
    vl: { 'khong-sat-tu': r('han-che', 'Bài TOFD chỉ nêu mối hàn kim loại nói chung, chưa bàn vật liệu hạt thô; theo bài UT, vật liệu hạt thô gây tán xạ.', 'Bài TOFD chỉ nói mối hàn kim loại nói chung. Theo bài UT, vật liệu hạt thô gây tán xạ.'),
      composite: r('khong', 'Bài TOFD nêu áp dụng cho mối hàn kim loại; composite không thuộc phạm vi.', 'Bài TOFD nói về mối hàn kim loại. Composite không nằm trong đó.') },
    kt: (() => {
      const vung = r('han-che', 'Có vùng chết sát mặt trên do sóng lướt che; vùng này là điểm yếu chính của TOFD.', 'Sát mặt trên có vùng chết do sóng lướt che. Đây là điểm yếu chính của TOFD.');
      return {
        nut: [vung, vung, r('tot', 'Rất phù hợp phát hiện và đo chiều cao vết nứt, vì sóng nhiễu xạ ít phụ thuộc hướng khuyết tật.', 'Rất hợp tìm nứt và đo chiều cao nứt, vì sóng nhiễu xạ ít phụ thuộc hướng.')],
        'moi-han': [vung, vung, r('tot', 'Phát hiện tốt khuyết tật phẳng như thiếu ngấu trong mối hàn.', 'Bắt tốt khuyết tật phẳng như không ngấu trong mối hàn.')],
        'an-mon': KHONG_NHIEU('Bài TOFD chỉ nêu nứt và khuyết tật phẳng trong mối hàn; không nêu đo ăn mòn.', 'Bài TOFD chỉ nói nứt và khuyết tật phẳng trong mối hàn, không nói ăn mòn.'),
        'tach-lop': KHONG_NHIEU('Bài TOFD chỉ nêu nứt và khuyết tật phẳng trong mối hàn; không nêu tách lớp.', 'Bài TOFD chỉ nói nứt và khuyết tật phẳng trong mối hàn, không nói tách lớp.'),
        'ro-ri': KHONG_NHIEU('Bài TOFD không nêu việc tìm rò rỉ.', 'Bài TOFD không nói tới việc tìm chỗ rò.'),
      } as TheoKT;
    })(),
    nong: r('tot', 'Theo TWI, TOFD dùng được trên 200 °C với thiết bị chịu nhiệt.', 'Theo TWI, TOFD dùng được trên 200 °C nếu có thiết bị chịu nhiệt.'),
    uuTienAnh: true },
  { id: 'AE', ten: 'Phát xạ âm (AE)', href: '/phuong-phap/phat-xa-am-ae/',
    kt: {
      nut: r('han-che', 'Chỉ nghe được vết nứt đang phát triển khi vật chịu tải; vết nứt nằm yên không phát tín hiệu.', 'Chỉ nghe được nứt đang lớn khi chịu tải. Nứt nằm yên thì im lặng.'),
      'moi-han': r('han-che', 'Chỉ nghe được khuyết tật đang hoạt động dưới tải; khuyết tật nằm yên không phát tín hiệu.', 'Chỉ nghe khuyết tật đang hoạt động dưới tải. Khuyết tật nằm yên thì không kêu.'),
      'an-mon': r('han-che', 'Phát hiện ăn mòn đang diễn ra (ví dụ đáy bồn chứa); không đo được kích thước.', 'Nghe được ăn mòn đang diễn ra, như đáy bồn chứa. Không đo được kích thước.'),
      'tach-lop': r('han-che', 'Tách lớp trong composite sợi thuỷ tinh (FRP) nghe được khi đang hoạt động; không đo được kích thước.', 'Nghe được tách lớp trong FRP khi nó đang hoạt động. Không đo được kích thước.'),
      'ro-ri': r('han-che', 'Phát hiện rò rỉ đang diễn ra; không phải phương pháp chuyên đo rò rỉ.', 'Nghe được chỗ đang rò. Nhưng đây không phải phương pháp chuyên dò rò.'),
    },
    vanHanh: r('tot', 'Giám sát được kết cấu đang chịu tải; một lần thử phủ được cả những chỗ khó tiếp cận.', 'Hợp để nghe kết cấu đang chịu tải, kể cả chỗ khó với tới.'),
    uuTienTai: true },
  { id: 'RT', ten: 'Chụp ảnh bức xạ (RT)', href: '/phuong-phap/chup-anh-buc-xa-rt/',
    vl: { composite: BAI_CHUA_BAN_CP },
    kt: {
      nut: RT_NUT,
      'moi-han': r('tot', 'Phát hiện tốt rỗ khí, ngậm xỉ, khuyết tật dạng khối; ảnh còn là hồ sơ lưu trữ.', 'Thấy rõ rỗ khí, xỉ, khuyết tật dạng khối. Ảnh còn lưu làm hồ sơ.'),
      'an-mon': r('han-che', 'Thấy vùng thiếu kim loại làm đổi chiều dày theo hướng chùm tia; ảnh không cho biết độ sâu.', 'Thấy chỗ thiếu kim loại theo hướng chùm tia. Ảnh không cho biết sâu bao nhiêu.'),
      'tach-lop': RT_TACH_LOP,
      'ro-ri': KHONG_NHIEU('Bài RT không nêu việc tìm rò rỉ.', 'Bài RT không nói tới việc tìm chỗ rò.'),
    },
    motPhia: r('khong', 'Cần tiếp cận cả hai phía chi tiết (nguồn một bên, phim một bên).', 'Cần ra vào được cả hai phía: nguồn một bên, phim một bên.'),
    vanHanh: r('han-che', 'Bài không nêu việc chụp khi thiết bị đang vận hành; theo bài, phải khoanh vùng an toàn bức xạ, nên cần sắp xếp riêng.', 'Bài không nói chụp khi máy đang chạy. Theo bài, phải rào vùng an toàn bức xạ, nên cần sắp xếp riêng.'),
    uuTienAnh: true },
  { id: 'DR/CR', ten: 'Chụp ảnh bức xạ số (DR/CR)', href: '/phuong-phap/chup-anh-buc-xa-so-dr-cr/',
    vl: { composite: BAI_CHUA_BAN_CP },
    kt: {
      nut: r('han-che', 'Nứt lệch nhiều so với hướng chùm tia vẫn khó thấy, như RT.', 'Nứt lệch nhiều so với chùm tia vẫn khó thấy, giống RT.'),
      'moi-han': r('tot', 'Phát hiện rỗ khí, ngậm xỉ như RT; dải động rộng, ảnh số lưu hồ sơ.', 'Thấy rỗ khí, xỉ như RT. Ảnh số có dải động rộng, dễ lưu hồ sơ.'),
      'an-mon': r('han-che', 'Chụp tiếp tuyến đo được thành ống còn lại khi nghi ăn mòn dưới lớp bảo ôn; ảnh không cho biết độ sâu.', 'Chụp tiếp tuyến đo được thành ống còn lại dưới lớp bảo ôn. Ảnh không cho biết độ sâu.'),
      'tach-lop': RT_TACH_LOP,
      'ro-ri': KHONG_NHIEU('Bài DR/CR không nêu việc tìm rò rỉ.', 'Bài DR/CR không nói tới việc tìm chỗ rò.'),
    },
    motPhia: r('khong', 'Cần tiếp cận cả hai phía chi tiết.', 'Cần ra vào được cả hai phía của chi tiết.'),
    vanHanh: r('han-che', 'Bài không nêu việc chụp khi thiết bị đang vận hành; theo bài, phải khoanh vùng an toàn bức xạ, nên cần sắp xếp riêng.', 'Bài không nói chụp khi máy đang chạy. Theo bài, phải rào vùng an toàn bức xạ, nên cần sắp xếp riêng.'),
    uuTienAnh: true },
  { id: 'CT', ten: 'Chụp cắt lớp công nghiệp (CT)', href: '/phuong-phap/chup-cat-lop-ct/',
    kt: {
      nut: r('han-che', 'Thấy vết nứt đủ mở so với voxel; nứt rất khít khó thấy; chỉ chi tiết đưa vào máy được.', 'Chỉ thấy nứt đủ mở so với voxel. Nứt rất khít khó thấy. Vật phải vào được máy.'),
      'moi-han': r('han-che', 'Mạnh với rỗ khí, co ngót trong vật đúc, chi tiết in 3D; vật to thì voxel lớn, phải đưa vật vào máy.', 'Mạnh với rỗ khí trong vật đúc, in 3D. Vật to thì voxel lớn, lại phải đưa vào máy.'),
      'an-mon': r('han-che', 'Đo được chiều dày thành ở bên trong, nhưng chỉ với chi tiết đưa vào máy quét được.', 'Đo được chiều dày thành bên trong, nhưng chỉ với vật đưa vào máy được.'),
      'tach-lop': r('han-che', 'Chỉ với chi tiết đưa vào máy quét được; thời gian quét và dựng lâu, dữ liệu lớn.', 'Chỉ với vật đưa vào máy được. Quét và dựng ảnh lâu, dữ liệu lớn.'),
      'ro-ri': KHONG_NHIEU('Bài CT không nêu việc tìm rò rỉ.', 'Bài CT không nói tới việc tìm chỗ rò.'),
    },
    motPhia: r('khong', 'Theo bài, vật được đặt trên bàn quay trong buồng che chắn; suy ra không dùng cho vật chỉ tiếp cận được một phía tại chỗ.', 'Theo bài, vật đặt lên bàn quay trong buồng che chắn. Vậy vật chỉ tới được một phía tại chỗ thì không hợp.'),
    vanHanh: r('khong', 'Theo bài, vật được đặt trên bàn quay trong buồng che chắn; suy ra không làm được trên thiết bị đang vận hành.', 'Theo bài, vật đặt lên bàn quay trong buồng che chắn. Vậy máy đang chạy thì không làm được.'),
    uuTienAnh: true },
  { id: 'MT', ten: 'Hạt từ (MT)', href: '/phuong-phap/hat-tu-mt/',
    vl: { 'khong-sat-tu': SAT_TU_KHONG, composite: SAT_TU_KHONG },
    kt: {
      nut: [r('tot', 'Phát hiện tốt nứt hở bề mặt, độ nhạy cao với vết mảnh.', 'Bắt rất tốt nứt hở mặt, kể cả vết mảnh mắt thường khó thấy.'),
        r('tot', 'Phát hiện nứt nằm sát dưới bề mặt.', 'Thấy cả nứt nằm sát dưới mặt.'),
        r('khong', 'Không phát hiện khuyết tật nằm sâu.', 'Khuyết tật nằm sâu thì không thấy.')],
      'moi-han': [r('han-che', 'Bài nêu nứt, thiếu ngấu thành bên dạng vết; khuyết tật nằm sâu không thấy.', 'Bài nói tới nứt, không ngấu thành bên dạng vết. Khuyết tật nằm sâu thì không thấy.'),
        r('han-che', 'Bài nêu nứt, thiếu ngấu thành bên dạng vết; khuyết tật nằm sâu không thấy.', 'Bài nói tới nứt, không ngấu thành bên dạng vết. Khuyết tật nằm sâu thì không thấy.'),
        r('khong', 'Không phát hiện khuyết tật nằm sâu.', 'Khuyết tật nằm sâu thì không thấy.')],
      'an-mon': r('khong', 'Bài MT không nêu ăn mòn; bài chỉ nêu khuyết tật dạng vết hở hoặc sát dưới bề mặt.', 'Bài MT không nói tới ăn mòn. Bài chỉ nói khuyết tật dạng vết, hở mặt hoặc sát dưới mặt.'),
      'tach-lop': [r('han-che', 'Bài MT nêu thấy khuyết tật hở ra mặt; bài chưa nêu tách lớp.', 'Bài MT nói thấy khuyết tật hở mặt. Bài chưa nói tới tách lớp.'),
        r('han-che', 'Bài MT nêu thấy khuyết tật sát dưới bề mặt; bài chưa nêu tách lớp.', 'Bài MT nói thấy khuyết tật sát dưới mặt. Bài chưa nói tới tách lớp.'),
        r('khong', 'Bài MT nêu không phát hiện khuyết tật nằm sâu; bài chưa nêu tách lớp.', 'Bài MT nói khuyết tật nằm sâu thì không thấy. Bài chưa nói tới tách lớp.')],
      'ro-ri': KHONG_NHIEU('Bài MT không nêu việc tìm rò rỉ.', 'Bài MT không nói tới việc tìm chỗ rò.'),
    } },
  { id: 'ET', ten: 'Dòng xoáy (ET)', href: '/phuong-phap/dong-xoay-et/',
    vl: { 'sat-tu': SAT_TU_KHO, composite: DAN_DIEN_KHONG },
    kt: {
      nut: [r('tot', 'Phát hiện tốt nứt hở bề mặt, kể cả dưới lớp sơn mỏng.', 'Bắt tốt nứt hở mặt, cả khi có lớp sơn mỏng phủ lên.'),
        r('han-che', 'Phát hiện được nứt gần bề mặt nhưng độ sâu kiểm tra bị giới hạn bởi độ sâu thấm.', 'Thấy nứt sát mặt, nhưng chỉ nông. Độ sâu bị giới hạn bởi độ sâu thấm.'),
        r('khong', 'Khuyết tật nằm sâu không phát hiện được vì độ sâu thấm giới hạn.', 'Khuyết tật nằm sâu không thấy, vì dòng xoáy chỉ thấm nông.')],
      'moi-han': CHI_NHAM_NUT_MOI('ET'),
      'an-mon': [r('tot', 'Phát hiện ăn mòn, mòn thành ống trao đổi nhiệt (đầu dò bobbin luồn trong ống).', 'Thấy ăn mòn, mòn thành ống trao đổi nhiệt, nhờ đầu dò bobbin luồn trong ống.'),
        r('tot', 'Phát hiện ăn mòn, mòn thành ống trao đổi nhiệt (đầu dò bobbin luồn trong ống).', 'Thấy ăn mòn, mòn thành ống trao đổi nhiệt, nhờ đầu dò bobbin luồn trong ống.'),
        r('han-che', 'Độ sâu kiểm tra bị giới hạn bởi độ sâu thấm.', 'Dòng xoáy chỉ thấm nông, nên chỗ ăn mòn nằm sâu khó thấy.')],
      'tach-lop': r('khong', 'Bài ET không nêu tách lớp; phương pháp chỉ áp dụng cho vật liệu dẫn điện.', 'Bài ET không nói tới tách lớp. Phương pháp này chỉ dành cho vật dẫn điện.'),
      'ro-ri': KHONG_NHIEU('Bài ET không nêu việc tìm rò rỉ.', 'Bài ET không nói tới việc tìm chỗ rò.'),
    } },
  { id: 'ECA', ten: 'Dòng xoáy mảng (ECA)', href: '/phuong-phap/dong-xoay-mang-eca/',
    vl: { 'sat-tu': SAT_TU_KHO, composite: DAN_DIEN_KHONG },
    kt: {
      nut: [r('tot', 'Phát hiện tốt nứt hở bề mặt, như nứt chân mối hàn thép carbon; có ảnh C-scan định vị.', 'Bắt tốt nứt hở mặt, như nứt chân mối hàn thép. Có ảnh C-scan chỉ rõ vị trí.'),
        r('han-che', 'Phát hiện được nứt gần bề mặt nhưng độ sâu kiểm tra bị giới hạn bởi độ sâu thấm.', 'Thấy nứt sát mặt, nhưng chỉ nông. Độ sâu bị giới hạn bởi độ sâu thấm.'),
        r('khong', 'Khuyết tật nằm sâu không phát hiện được vì độ sâu thấm giới hạn.', 'Khuyết tật nằm sâu không thấy, vì dòng xoáy chỉ thấm nông.')],
      'moi-han': CHI_NHAM_NUT_MOI('ECA'),
      'an-mon': [r('tot', 'Phát hiện mòn, ăn mòn bề mặt; chỉ thị định vị trên ảnh C-scan.', 'Thấy mòn, ăn mòn ở bề mặt. Ảnh C-scan chỉ rõ chỗ nào.'),
        r('han-che', 'Độ sâu kiểm tra bị giới hạn bởi độ sâu thấm.', 'Dòng xoáy chỉ thấm nông nên ăn mòn nằm sâu khó thấy.'),
        r('khong', 'Khuyết tật nằm sâu không phát hiện được vì độ sâu thấm giới hạn.', 'Chỗ ăn mòn nằm sâu không thấy, vì dòng xoáy chỉ thấm nông.')],
      'tach-lop': r('khong', 'Bài ECA không nêu tách lớp; phương pháp chỉ áp dụng cho vật liệu dẫn điện.', 'Bài ECA không nói tới tách lớp. Phương pháp này chỉ dành cho vật dẫn điện.'),
      'ro-ri': KHONG_NHIEU('Bài ECA không nêu việc tìm rò rỉ.', 'Bài ECA không nói tới việc tìm chỗ rò.'),
    }, uuTienAnh: true },
  { id: 'MFL', ten: 'Rò từ thông (MFL)', href: '/phuong-phap/ro-tu-thong-mfl/',
    vl: { 'khong-sat-tu': SAT_TU_KHONG, composite: SAT_TU_KHONG },
    kt: (() => {
      const nutMfl = r('han-che', 'Bài MFL nhắm mất kim loại do ăn mòn, rỗ; bài chưa nêu nứt.', 'Bài MFL nhắm vào kim loại bị ăn mòn, rỗ. Bài chưa nói tới nứt.');
      const trong = r('khong', 'Bài MFL nêu mất kim loại ở mặt trong, mặt ngoài của thành; bài không nêu khuyết tật nằm giữa thành.', 'Bài MFL nói chỗ mất kim loại ở mặt trong, mặt ngoài. Bài không nói tới khuyết tật giữa thành.');
      return {
        nut: [nutMfl, nutMfl, trong],
        'moi-han': r('han-che', 'Bài MFL nhắm mất kim loại do ăn mòn, rỗ; bài chưa nêu khuyết tật mối hàn.', 'Bài MFL nhắm vào kim loại ăn mòn, rỗ. Bài chưa nói tới khuyết tật mối hàn.'),
        'an-mon': r('tot', 'Quét nhanh, phát hiện mất kim loại do ăn mòn, rỗ ở mặt trong và mặt ngoài thành thép (đáy bồn, ống).', 'Quét nhanh, thấy chỗ thép bị ăn mòn, rỗ ở cả hai mặt. Hợp đáy bồn, ống thép.'),
        'tach-lop': r('khong', 'Bài MFL không nêu tách lớp.', 'Bài MFL không nói tới tách lớp.'),
        'ro-ri': KHONG_NHIEU('Bài MFL không nêu việc tìm rò rỉ.', 'Bài MFL không nói tới việc tìm chỗ rò.'),
      } as TheoKT;
    })() },
  { id: 'IRT', ten: 'Nhiệt hồng ngoại (IRT)', href: '/phuong-phap/nhiet-hong-ngoai-irt/',
    vl: {
      'sat-tu': r('han-che', 'Bề mặt kim loại bóng cho số đo sai nếu không xử lý độ phát xạ ε.', 'Kim loại bóng làm số đo sai nếu không chỉnh độ phát xạ ε.'),
      'khong-sat-tu': r('han-che', 'Bề mặt kim loại bóng cho số đo sai nếu không xử lý độ phát xạ ε.', 'Kim loại bóng làm số đo sai nếu không chỉnh độ phát xạ ε.'),
    },
    kt: {
      nut: KHONG_NHIEU('Bài IRT không nêu nứt; phương pháp nhắm tách lớp, mất cách nhiệt, điểm nóng bất thường.', 'Bài IRT không nói tới nứt. Nó tìm tách lớp, mất cách nhiệt, điểm nóng bất thường.'),
      'moi-han': KHONG_NHIEU('Bài IRT không nêu khuyết tật mối hàn; chỉ thấy khuyết tật gần bề mặt có chênh lệch nhiệt.', 'Bài IRT không nói tới khuyết tật mối hàn. Nó chỉ thấy khuyết tật gần mặt.'),
      'an-mon': r('han-che', 'Thấy ăn mòn mặt sau tấm mỏng khi dùng kỹ thuật chủ động; cần chênh lệch nhiệt đủ lớn.', 'Thấy ăn mòn mặt sau tấm mỏng bằng kỹ thuật chủ động, nếu chênh nhiệt đủ lớn.'),
      'tach-lop': [r('tot', 'Tách lớp cản dòng nhiệt nên bề mặt phía trên nóng lâu hơn vùng lành.', 'Tách lớp cản nhiệt, nên mặt phía trên nóng lâu hơn chỗ lành.'),
        r('tot', 'Tách lớp cản dòng nhiệt nên bề mặt phía trên nóng lâu hơn vùng lành.', 'Tách lớp cản nhiệt, nên mặt phía trên nóng lâu hơn chỗ lành.'),
        r('han-che', 'Khuyết tật càng sâu càng xuất hiện muộn và mờ.', 'Khuyết tật càng sâu càng hiện muộn và mờ.')],
      'ro-ri': KHONG_NHIEU('Bài IRT không nêu việc tìm rò rỉ.', 'Bài IRT không nói tới việc tìm chỗ rò.'),
    }, uuTienAnh: true },
  { id: 'VT', ten: 'Kiểm tra bằng mắt (VT)', href: '/phuong-phap/kiem-tra-bang-mat-vt/',
    kt: {
      nut: [r('han-che', 'Thấy nứt hở lớn; vết nứt rất nhỏ khó thấy bằng mắt, cần PT hoặc MT bổ sung.', 'Thấy nứt hở lớn. Nứt rất nhỏ khó thấy bằng mắt, cần thêm PT hoặc MT.'), BE_MAT_ONLY_NUT_TRONG, BE_MAT_ONLY_NUT_TRONG],
      'moi-han': [r('tot', 'Phát hiện tốt rỗ bề mặt, lẹm, chảy tràn, sai kích thước mối hàn.', 'Thấy ngay rỗ bề mặt, lẹm, chảy tràn, sai kích thước mối hàn.'), BE_MAT_ONLY_NUT_TRONG, BE_MAT_ONLY_NUT_TRONG],
      'an-mon': [r('tot', 'Phát hiện ăn mòn nhìn thấy được trên bề mặt tiếp cận được.', 'Thấy được ăn mòn trên mặt mình tiếp cận và nhìn được.'), BE_MAT_ONLY_NUT_TRONG, BE_MAT_ONLY_NUT_TRONG],
      'tach-lop': VT_TACH_LOP,
      'ro-ri': KHONG_NHIEU('Bài VT không nêu việc tìm rò rỉ.', 'Bài VT không nói tới việc tìm chỗ rò.'),
    } },
  { id: 'PT', ten: 'Thẩm thấu (PT)', href: '/phuong-phap/tham-thau-pt/',
    vl: { composite: r('han-che', 'Dùng được cho vật liệu không xốp, như nhựa; bề mặt xốp cho nền nhiễu.', 'Dùng được cho vật liệu không xốp, như nhựa. Bề mặt xốp thì nền bị nhiễu.') },
    kt: {
      nut: [r('tot', 'Phát hiện tốt nứt hở ra bề mặt, kể cả chi tiết hình dạng phức tạp.', 'Bắt tốt nứt hở ra mặt, kể cả chi tiết hình dạng phức tạp.'), CHI_HO, CHI_HO],
      'moi-han': [r('tot', 'Phát hiện rỗ khí hở, thiếu ngấu hở ra mặt.', 'Thấy rỗ khí hở, không ngấu hở ra mặt.'), CHI_HO, CHI_HO],
      'an-mon': [r('han-che', 'Chỉ thấy chỗ ăn mòn hở ra bề mặt; không đo được chiều dày còn lại.', 'Chỉ thấy chỗ ăn mòn hở ra mặt. Không đo được thành còn dày bao nhiêu.'), CHI_HO, CHI_HO],
      'tach-lop': CHI_HO,
      'ro-ri': r('han-che', 'Phát hiện rò rỉ xuyên thành trên một số chi tiết; không phải phương pháp chuyên đo rò rỉ.', 'Thấy được chỗ rò xuyên thành ở một số chi tiết. Không phải cách dò rò chuyên dụng.'),
    },
    nong: r('han-che', 'Nhiệt độ bề mặt quá cao làm giảm hiệu quả vật tư; dải cho phép theo quy trình và nhà sản xuất.', 'Mặt quá nóng thì vật tư kém hiệu quả. Dải nhiệt cho phép theo quy trình, nhà sản xuất.') },
  { id: 'LT', ten: 'Rò rỉ (LT)', href: '/phuong-phap/ro-ri-lt/',
    kt: {
      nut: r('han-che', 'Chỉ phát hiện vết nứt xuyên thành gây rò; vết nứt chưa xuyên không gây rò nên không thấy.', 'Chỉ thấy nứt xuyên thành làm rò. Nứt chưa xuyên thì không gây rò, không thấy.'),
      'moi-han': r('han-che', 'Chỉ phát hiện rỗ khí thông suốt, mối hàn kém kín; khuyết tật bên trong thành không thấy.', 'Chỉ thấy rỗ khí thông suốt, mối hàn kém kín. Khuyết tật nằm trong thành thì không thấy.'),
      'an-mon': r('han-che', 'Chỉ thấy khi ăn mòn đã xuyên thành gây rò; không đo được mòn mỏng.', 'Chỉ thấy khi ăn mòn đã thủng thành và gây rò. Không đo được chỗ mòn mỏng.'),
      'tach-lop': r('khong', 'Bài LT không nêu tách lớp; phương pháp chỉ trả lời thiết bị có kín hay không.', 'Bài LT không nói tới tách lớp. Nó chỉ trả lời: thiết bị có kín không.'),
      'ro-ri': r('tot', 'Phát hiện, định vị và đo lượng chất lưu lọt qua thành bình, ống, mối hàn; heli cho phép thấy rò rất nhỏ.', 'Tìm, định vị và đo chỗ rò ở bình, ống, mối hàn. Heli thấy cả rò rất nhỏ.'),
    } },
];

const THU_TU: Record<Muc, number> = { tot: 0, 'han-che': 1, khong: 2 };

function chonLuat(p: PP, kt: KhuyetTat, vt: ViTri): Luat {
  const l = p.kt[kt];
  return Array.isArray(l) ? l[vt === 'be-mat' ? 0 : vt === 'gan-be-mat' ? 1 : 2] : l;
}

export function danhGiaMotPP(p: PP, x: LuaChon): { muc: Muc; lyDo: LyDo; diem: number } {
  const ds: Luat[] = [];
  const vl = x.vatLieu === 'be-tong' ? undefined : p.vl?.[x.vatLieu];
  if (vl) ds.push(vl);
  ds.push(chonLuat(p, x.khuyetTat, x.viTri));
  if (x.motPhia && p.motPhia) ds.push(p.motPhia);
  if (x.nong && p.nong) ds.push(p.nong);
  if (x.vanHanh && p.vanHanh) ds.push(p.vanHanh);
  const vlKhong = vl && vl.m === 'khong';
  if (vlKhong) ds.splice(0, ds.length, vl!); // luật vật liệu đã loại thì chỉ nêu lý do vật liệu
  const xau = ds.reduce((a, l) => (THU_TU[l.m] > THU_TU[a] ? l.m : a), 'tot' as Muc);
  const loc = ds.filter((l) => l.m === xau);
  const duy: Luat[] = [];
  for (const l of loc) if (!duy.some((d) => d.cm === l.cm)) duy.push(l);
  // Mức "tốt": ưu tiên lý do về khuyết tật (luật cuối trong nhóm khuyết tật) rồi đến điều kiện; tối đa 2 lý do.
  const chon = duy.slice(0, 2);
  const lyDo = { cm: chon.map((l) => l.cm).join(' '), dd: chon.map((l) => l.dd).join(' ') };
  const diem = (x.anh && p.uuTienAnh ? 1 : 0) + (x.vanHanh && p.uuTienTai ? 1 : 0);
  return { muc: xau, lyDo, diem };
}

export function danhGia(x: LuaChon): KetQua {
  const kq: KetQua = { tot: [], hanChe: [], khong: [] };
  const tam: { r: KetQuaPP; diem: number; i: number }[] = [];
  bangLuat.forEach((p, i) => {
    const d = danhGiaMotPP(p, x);
    tam.push({ r: { id: p.id, ten: p.ten, href: p.href, muc: d.muc, lyDo: d.lyDo }, diem: d.diem, i });
  });
  tam.sort((a, b) => b.diem - a.diem || a.i - b.i);
  for (const t of tam) (t.r.muc === 'tot' ? kq.tot : t.r.muc === 'han-che' ? kq.hanChe : kq.khong).push(t.r);
  return kq;
}
