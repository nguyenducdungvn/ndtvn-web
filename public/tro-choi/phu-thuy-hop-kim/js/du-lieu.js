/* Phù Thuỷ Hợp Kim · dữ liệu: 10 đơn hàng, lỗi, thẻ Sổ phép. Chữ hiển thị nằm ở đây, giao diện chỉ đọc. */
(function (goc) {
  'use strict';
  const me0 = (o = {}) => ({
    nau: { tuyen: 'bf', quang: 100, coc: 80, voi: 60, pheNoi: 0, thoiOxy: 50, phe: 20, loaiPhe: 'lan', dri: 0, ...o.nau },
    tinh: { lf: 0, vd: false, aod: false, esr: false, ...o.tinh },
    hk: { C: 0, Si: 0, Mn: 0, Cr: 0, Ni: 0, Mo: 0, V: 0, Nb: 0, Ti: 0, W: 0, Mg: 0, ...o.hk },
    duc: { kieu: 'lien-tuc', tocDo: 2, ...o.duc },
    gc: { chinh: 'khong', giam: 50, Tkt: 950, nguoi: 'khong', giamNguoi: 0, ...o.gc },
    nl: { kieu: 'khong', T: 900, giu: 30, moiTruong: 'khi', ram: false, Tram: 300, tRam: 1, soRam: 1, phun: 40, Tbe: 550, truocNguoi: false, ...o.nl },
  });
  const LO_CAO = { quang: 100, coc: 100, voi: 100 };

  /* ===== 10 ĐƠN HÀNG =====
     mau = một cách đạt 3 sao (bài kiểm tra tự động dùng); bay = cách làm sai điển hình, phải trượt với mã lỗi hoặc tiêu chí nêu ở "vi". */
  const DON = [
    {
      id: 'nap-ho-ga', ten: 'Nắp hố ga', vatLieu: 'Gang xám', bieuTuong: '🕳️', khach: 'Bác Tư tổ dân phố',
      loi: 'Nắp hố ga ngõ mình mất rồi, xe máy đi qua ai cũng thót tim. Đúc giúp bác cái mới, nặng tay cũng được, miễn chắc và rẻ!',
      baiHoc: 'Quặng thành gang lỏng, gang lỏng thành gang xám',
      mucTieu: 'Vận hành lò cao, rồi chỉnh carbon và silic để ra gang xám.',
      sanPham: { d: 30, hinh: 'nap', moTa: 'Đúc dày 30 mm' }, nganSach: 88,
      mo: { tuyen: ['bf'], hk: ['Si', 'Mn', 'Mg'], tinh: [], duc: ['khuon-cat', 'lien-tuc'], chinh: ['khong', 'can-nong'], nguoi: ['khong'], nl: ['khong'] },
      batDau: me0({ nau: { coc: 70, voi: 60 }, duc: { kieu: 'lien-tuc' } }),
      tieuChi: [
        { khoa: 'loai', ten: 'Loại vật liệu', loai: ['gang'], chu: 'Gang' },
        { khoa: 'Rm', ten: 'Độ bền kéo', min: 200, dv: 'MPa' },
        { khoa: 'HV', ten: 'Độ cứng (còn khoan, gọt được)', max: 300, dv: 'HV' },
      ],
      goiY: [
        'Than cốc vừa là nhiên liệu vừa lấy oxy khỏi quặng. Thiếu cốc thì lò lạnh, thiếu đá vôi thì xỉ đặc và gang nhiều lưu huỳnh.',
        'Gang lò cao có hơn 4 % carbon, để nguyên mà đúc thì yếu. Thả thêm thép phế vào nồi để hạ carbon.',
        'Silic giúp carbon tách ra thành graphit. Cần khoảng 2 % silic và khuôn cát nguội chậm.',
      ],
      ketBai: {
        dan: 'Gang chỉ là sắt “no” carbon. Carbon nằm thành phiến graphit nên gang dễ đúc, chịu nén tốt nhưng kéo hay đập mạnh là gãy. Nắp hố ga trên đường lớn ngày nay thường dùng gang cầu: thêm chút magie cho graphit cuộn tròn lại.',
        chuan: 'Gang xám chứa graphit tấm; đầu tấm graphit gây tập trung ứng suất nên độ giãn dài gần bằng 0. Độ bền giảm khi độ bão hoà carbon Sc = C/(4,26 − (Si + P)/3) tăng. Biến tính bằng Mg cho graphit cầu, độ bền và độ dẻo tăng rõ.',
      },
      mau: me0({ nau: { ...LO_CAO, pheNoi: 24 }, hk: { Si: 1.6, Mn: 0.2 }, duc: { kieu: 'khuon-cat' } }),
      bay: [
        { ten: 'Đúc thẳng gang lò cao', me: me0({ nau: LO_CAO, duc: { kieu: 'khuon-cat' } }), vi: 'gang-trang' },
        { ten: 'Đem gang đi cán', me: me0({ nau: { ...LO_CAO, pheNoi: 24 }, hk: { Si: 1.6 }, duc: { kieu: 'khuon-cat' }, gc: { chinh: 'can-nong' } }), vi: 'can-gang' },
      ],
    },
    {
      id: 'thep-cay', ten: 'Thép cây xây nhà', vatLieu: 'Thép vằn CB400-V', bieuTuong: '🏗️', khach: 'Chị Hoa thầu xây dựng',
      loi: 'Nhà bốn tầng, chị cần thép vằn CB400. Uốn đai phải dẻo, gãy là chị trả hàng cả xe. Mà giá mềm thôi em nhé!',
      baiHoc: 'Thổi oxy đốt bớt carbon, gang thành thép',
      mucTieu: 'Dừng thổi oxy đúng lúc, rồi phun nước để thép tự ram.',
      sanPham: { d: 16, hinh: 'thanh', moTa: 'Thanh vằn đường kính 16 mm' }, nganSach: 126,
      mo: { tuyen: ['bf-bof', 'if'], hk: ['C', 'Si', 'Mn', 'V'], tinh: ['lf'], duc: ['lien-tuc', 'thoi'], chinh: ['khong', 'can-nong'], nguoi: ['khong'], nl: ['khong', 'qtb', 'toi-ram'] },
      batDau: me0({ nau: { tuyen: 'bf-bof', ...LO_CAO, thoiOxy: 50, phe: 20 } }),
      tieuChi: [
        { khoa: 'C', ten: 'Carbon', max: 0.29, dv: '%' },
        { khoa: 'CEV', ten: 'Carbon tương đương (để hàn được)', max: 0.56, dv: '%' },
        { khoa: 'Re', ten: 'Giới hạn chảy', min: 400, dv: 'MPa' },
        { khoa: 'Rm', ten: 'Độ bền kéo', min: 570, dv: 'MPa' },
        { khoa: 'A', ten: 'Độ giãn dài', min: 14, dv: '%' },
      ],
      goiY: [
        'Thổi oxy thì carbon cháy dần. Dừng sớm vẫn là gang, thổi quá thì sắt cũng cháy theo.',
        'Thép vừa thổi xong còn rất mềm. Thêm mangan và một ít carbon.',
        'Phun nước ngay sau máy cán: vỏ được tôi cứng, lõi còn nóng tự ram cho vỏ. Rẻ hơn thêm hợp kim.',
      ],
      ketBai: {
        dan: 'Thổi oxy vào gang lỏng, carbon cháy thành khí bay đi, gang giòn hoá thành thép dẻo. Còn mẹo phun nước là “tôi mặt, lõi tự ram”: vỏ cứng ôm lõi dẻo, không tốn thêm hợp kim.',
        chuan: 'Trong lò thổi oxy (BOF), C, Si, Mn, P bị oxy hoá và toả nhiệt nên không cần nhiên liệu ngoài; thép phế dùng để điều nhiệt. Công nghệ tôi và tự ram (Quenching and Self-Tempering, thường gọi QTB) tạo vỏ mactenxit ram và lõi ferit – peclit.',
      },
      mau: me0({ nau: { tuyen: 'bf-bof', ...LO_CAO, thoiOxy: 91, phe: 20 }, tinh: { lf: 10 }, hk: { C: 0.12, Si: 0.2, Mn: 0.9 }, gc: { chinh: 'can-nong', giam: 80, Tkt: 950 }, nl: { kieu: 'qtb', phun: 60 } }),
      bay: [
        { ten: 'Dừng thổi quá sớm', me: me0({ nau: { tuyen: 'bf-bof', ...LO_CAO, thoiOxy: 40 }, gc: { chinh: 'can-nong', giam: 80 } }), vi: 'chua-thanh-thep' },
        { ten: 'Chỉ cán rồi để nguội', me: me0({ nau: { tuyen: 'bf-bof', ...LO_CAO, thoiOxy: 91 }, tinh: { lf: 10 }, hk: { C: 0.12, Si: 0.2, Mn: 0.9 }, gc: { chinh: 'can-nong', giam: 80, Tkt: 950 } }), vi: 'Re' },
      ],
    },
    {
      id: 'truc-may', ten: 'Trục máy bơm', vatLieu: 'Thép hợp kim 42CrMo4', bieuTuong: '⚙️', khach: 'Anh Khải trưởng xưởng cơ khí',
      loi: 'Trục bơm của anh quay cả ngày, vừa xoắn vừa giật. Cứng quá thì gãy, mềm quá thì cong. Em liệu mà nấu cho khéo!',
      baiHoc: 'Crom và molypden giúp tôi sâu; tôi rồi phải ram',
      mucTieu: 'Pha hợp kim, tôi dầu, ram cao để vừa bền vừa dai.',
      sanPham: { d: 40, hinh: 'truc', moTa: 'Trục rèn đường kính 40 mm' }, nganSach: 205,
      mo: { tuyen: ['eaf', 'if'], hk: ['C', 'Si', 'Mn', 'Cr', 'Ni', 'Mo'], tinh: ['lf', 'vd'], duc: ['lien-tuc', 'thoi'], chinh: ['khong', 'can-nong', 'ren'], nguoi: ['khong'], nl: ['khong', 'u', 'thuong-hoa', 'toi-ram'] },
      batDau: me0({ nau: { tuyen: 'eaf', thoiOxy: 50, loaiPhe: 'lan' } }),
      tieuChi: [
        { khoa: 'Rm', ten: 'Độ bền kéo', min: 930, max: 1080, dv: 'MPa' },
        { khoa: 'Re', ten: 'Giới hạn chảy', min: 740, dv: 'MPa' },
        { khoa: 'A', ten: 'Độ giãn dài', min: 12, dv: '%' },
        { khoa: 'KV', ten: 'Độ dai va đập', min: 42, dv: 'J' },
      ],
      ndt: { hop: ['MT', 'PT'], hoi: 'Sau khi tôi, trục dễ nứt ở bề mặt nhất. Chọn phương pháp nào để soi?' },
      goiY: [
        'Thép này cần khoảng 0,4 % C, 1 % Cr và 0,2 % Mo. Crom, molypden làm thép “chịu khó tôi”: nguội chậm hơn vẫn cứng tới lõi.',
        'Nước nguội quá gắt, thép nhiều carbon và hợp kim dễ nứt. Thử dầu.',
        'Thêm mangan khoảng 0,65 % cho tôi thấu lõi. Dùng thép phế sạch và khuấy lò thùng chừng nửa giờ để thép đủ dai.',
        'Vừa tôi xong thép cứng nhưng giòn như kính. Ram khoảng 550 đến 620 °C trong 2 giờ để đổi bớt cứng lấy dai.',
      ],
      ketBai: {
        dan: 'Tôi là làm nguội nhanh để “nhốt” carbon, thép cứng ngắc mà giòn. Ram là hâm nóng lại cho nó dịu tính. Crom và molypden không trực tiếp làm trục cứng hơn nhiều, chúng giúp cái cứng ấy ăn sâu vào tận lõi.',
        chuan: 'Độ cứng mactenxit do carbon quyết định; độ thấm tôi do hợp kim quyết định. Hoá tốt (tôi và ram cao) cho mactenxit ram, tỉ lệ giới hạn chảy trên độ bền khoảng 0,85–0,9. Vùng ram khoảng 250–400 °C có thể gây giòn ram.',
      },
      mau: me0({ nau: { tuyen: 'eaf', thoiOxy: 70, loaiPhe: 'sach' }, tinh: { lf: 35 }, hk: { C: 0.28, Si: 0.25, Mn: 0.65, Cr: 1.05, Mo: 0.2 }, duc: { kieu: 'lien-tuc' }, gc: { chinh: 'ren', giam: 65, Tkt: 950 }, nl: { kieu: 'toi-ram', T: 860, giu: 45, moiTruong: 'dau', ram: true, Tram: 580, tRam: 2 } }),
      mauNdt: { pp: 'MT', ketLuan: 'dat' },
      bay: [
        { ten: 'Tôi nước cho nhanh', me: me0({ nau: { tuyen: 'eaf', thoiOxy: 70, loaiPhe: 'sach' }, tinh: { lf: 35 }, hk: { C: 0.28, Si: 0.25, Mn: 0.65, Cr: 1.05, Mo: 0.2 }, gc: { chinh: 'ren', giam: 65 }, nl: { kieu: 'toi-ram', T: 860, giu: 45, moiTruong: 'nuoc', ram: true, Tram: 580, tRam: 2 } }), vi: 'nut-toi' },
        { ten: 'Tôi xong quên ram', me: me0({ nau: { tuyen: 'eaf', thoiOxy: 70, loaiPhe: 'sach' }, tinh: { lf: 35 }, hk: { C: 0.28, Si: 0.25, Mn: 0.65, Cr: 1.05, Mo: 0.2 }, gc: { chinh: 'ren', giam: 65 }, nl: { kieu: 'toi-ram', T: 860, giu: 45, moiTruong: 'dau' } }), vi: 'quen-ram' },
        { ten: 'Không cho crom, molypden', me: me0({ nau: { tuyen: 'eaf', thoiOxy: 70, loaiPhe: 'sach' }, tinh: { lf: 35 }, hk: { C: 0.28, Si: 0.25, Mn: 0.65 }, gc: { chinh: 'ren', giam: 65 }, nl: { kieu: 'toi-ram', T: 860, giu: 45, moiTruong: 'dau', ram: true, Tram: 580, tRam: 2 } }), vi: 'toi-khong-thau' },
      ],
    },
    {
      id: 'ton-xe', ten: 'Tôn dập vỏ xe', vatLieu: 'Thép cán nguội DC04', bieuTuong: '🚗', khach: 'Cô Vân xưởng dập',
      loi: 'Tôn của cô phải dập thành cái cốp cong vút mà không rách, không nhăn. Mềm, mỏng, mịn mặt nhé con!',
      baiHoc: 'Cán nguội làm cứng, ủ làm mềm lại',
      mucTieu: 'Hạ carbon thật thấp, cán nguội, rồi ủ kết tinh lại.',
      sanPham: { d: 1, hinh: 'ton', moTa: 'Tấm mỏng 1 mm' }, nganSach: 150,
      mo: { tuyen: ['bf-bof', 'eaf'], hk: ['C', 'Si', 'Mn', 'Ti'], tinh: ['lf', 'vd'], duc: ['lien-tuc', 'thoi'], chinh: ['khong', 'can-nong'], nguoi: ['khong', 'can-nguoi'], nl: ['khong', 'u-ktl', 'toi-ram'] },
      batDau: me0({ nau: { tuyen: 'bf-bof', ...LO_CAO, thoiOxy: 85 }, gc: { chinh: 'can-nong', giam: 80, Tkt: 900 } }),
      tieuChi: [
        { khoa: 'C', ten: 'Carbon', max: 0.08, dv: '%' },
        { khoa: 'Re', ten: 'Giới hạn chảy (càng thấp càng dễ dập)', min: 140, max: 210, dv: 'MPa' },
        { khoa: 'Rm', ten: 'Độ bền kéo', min: 270, max: 350, dv: 'MPa' },
        { khoa: 'A', ten: 'Độ giãn dài', min: 38, dv: '%' },
      ],
      yeuCauCongDoan: { nguoi: 'can-nguoi', giamMin: 40, chu: 'Tôn mỏng 1 mm mặt nhẵn phải qua cán nguội, giảm dày ít nhất 40 %.' },
      goiY: [
        'Carbon càng ít thép càng mềm. Thổi oxy tới khoảng 93 %, rồi khử khí chân không để kéo carbon xuống rất thấp.',
        'Cán nguội xong thép cứng và giòn đi nhiều. Đó là biến cứng.',
        'Ủ khoảng 650 đến 720 °C để hạt bị bẹp tái sinh thành hạt tròn mới. Nóng quá thì hạt to, dập lên sần như vỏ cam.',
      ],
      ketBai: {
        dan: 'Uốn đi uốn lại cọng kẽm thì nó cứng dần rồi gãy, đó là biến cứng. Cán nguội cũng vậy. Ủ là cho thép “ngủ một giấc”: hạt bẹp tan đi, hạt tròn mới mọc lên, thép mềm trở lại.',
        chuan: 'Biến dạng nguội làm tăng mật độ lệch, giới hạn chảy tăng mạnh và độ dẻo giảm. Ủ kết tinh lại dưới Ac1 tạo hạt mới không biến dạng. Lượng biến dạng nguội lớn cho hạt kết tinh lại mịn hơn.',
      },
      mau: me0({ nau: { tuyen: 'bf-bof', ...LO_CAO, thoiOxy: 93, phe: 21 }, tinh: { lf: 10, vd: true }, hk: { Mn: 0.1 }, gc: { chinh: 'can-nong', giam: 85, Tkt: 900, nguoi: 'can-nguoi', giamNguoi: 70 }, nl: { kieu: 'u-ktl', T: 690 } }),
      bay: [
        { ten: 'Cán nguội rồi giao luôn', me: me0({ nau: { tuyen: 'bf-bof', ...LO_CAO, thoiOxy: 93, phe: 21 }, tinh: { lf: 10, vd: true }, hk: { Mn: 0.1 }, gc: { chinh: 'can-nong', giam: 85, Tkt: 900, nguoi: 'can-nguoi', giamNguoi: 70 } }), vi: 'A' },
        { ten: 'Ủ quá nóng', me: me0({ nau: { tuyen: 'bf-bof', ...LO_CAO, thoiOxy: 93, phe: 21 }, tinh: { lf: 10, vd: true }, hk: { Mn: 0.1 }, gc: { chinh: 'can-nong', giam: 85, Tkt: 900, nguoi: 'can-nguoi', giamNguoi: 70 }, nl: { kieu: 'u-ktl', T: 850 } }), vi: 'u-hat-tho' },
      ],
    },
    {
      id: 'day-cap', ten: 'Dây cáp cần cẩu', vatLieu: 'Thép carbon cao kéo nguội', bieuTuong: '🪝', khach: 'Chú Bảy lái cẩu',
      loi: 'Sợi cáp này treo mấy chục tấn trên đầu người ta. Chú cần sợi thép cấp 1770, nhỏ mà bền khủng khiếp!',
      baiHoc: 'Kéo nguội biến sợi thép thành siêu bền',
      mucTieu: 'Dùng thép carbon cao, tôi chì cho peclit mịn, rồi kéo dây.',
      sanPham: { d: 5.5, hinh: 'day', moTa: 'Phôi dây 5,5 mm, kéo nhỏ dần' }, nganSach: 160,
      mo: { tuyen: ['bf-bof', 'eaf', 'if'], hk: ['C', 'Si', 'Mn', 'Cr'], tinh: ['lf', 'vd'], duc: ['lien-tuc', 'thoi'], chinh: ['khong', 'can-nong'], nguoi: ['khong', 'keo'], nl: ['khong', 'patent', 'toi-ram', 'u-ktl'] },
      batDau: me0({ nau: { tuyen: 'eaf', thoiOxy: 50, loaiPhe: 'lan' }, gc: { chinh: 'can-nong', giam: 85, Tkt: 950 }, nl: { truocNguoi: true } }),
      tieuChi: [
        { khoa: 'Rm', ten: 'Độ bền kéo', min: 1770, max: 2150, dv: 'MPa' },
        { khoa: 'A', ten: 'Độ giãn dài', min: 3, dv: '%' },
        { khoa: 'S', ten: 'Lưu huỳnh', max: 0.015, dv: '%' },
      ],
      goiY: [
        'Muốn dây siêu bền thì cần nhiều carbon, khoảng 0,8 %: cả hạt thép là peclit. Dùng thép phế sạch và khuấy kỹ để bớt lưu huỳnh.',
        'Chọn tôi chì trước rồi mới kéo. Bể khoảng 520 đến 570 °C cho peclit thật mịn, dây mới chịu kéo dài.',
        'Kéo càng nhiều càng bền, nhưng quá tay là đứt. Thử giảm tiết diện khoảng 85 %.',
      ],
      ketBai: {
        dan: 'Peclit giống bánh nghìn lớp: lớp mềm xen lớp cứng. Kéo dây làm các lớp mỏng dần và xếp thẳng hàng, nên sợi dây nhỏ xíu lại bền gấp mấy lần thép xây dựng.',
        chuan: 'Tôi chì (patenting) là chuyển biến gần đẳng nhiệt ra peclit phiến mịn. Khi kéo nguội, khoảng cách phiến giảm, độ bền tăng gần theo hàm mũ của độ biến dạng thật ε = ln(A₀/A). Tạp chất nhiều, hạt tạp to hoặc ε quá lớn dễ gây đứt, tách lớp.',
      },
      mau: me0({ nau: { tuyen: 'eaf', thoiOxy: 70, loaiPhe: 'sach' }, tinh: { lf: 30 }, hk: { C: 0.7, Si: 0.2, Mn: 0.6 }, gc: { chinh: 'can-nong', giam: 85, Tkt: 950, nguoi: 'keo', giamNguoi: 84 }, nl: { kieu: 'patent', T: 930, Tbe: 540, truocNguoi: true } }),
      bay: [
        { ten: 'Kéo quá tay', me: me0({ nau: { tuyen: 'eaf', thoiOxy: 70, loaiPhe: 'sach' }, tinh: { lf: 30 }, hk: { C: 0.7, Si: 0.2, Mn: 0.6 }, gc: { chinh: 'can-nong', giam: 85, Tkt: 950, nguoi: 'keo', giamNguoi: 96 }, nl: { kieu: 'patent', T: 930, Tbe: 540, truocNguoi: true } }), vi: 'gay-khi-keo' },
        { ten: 'Tôi cứng rồi mới kéo', me: me0({ nau: { tuyen: 'eaf', thoiOxy: 70, loaiPhe: 'sach' }, tinh: { lf: 30 }, hk: { C: 0.7, Si: 0.2, Mn: 0.6 }, gc: { chinh: 'can-nong', giam: 85, Tkt: 950, nguoi: 'keo', giamNguoi: 80 }, nl: { kieu: 'toi-ram', T: 830, moiTruong: 'dau', ram: true, Tram: 200, truocNguoi: true } }), vi: 'gay-khi-keo' },
      ],
    },
    {
      id: 'dao-lo-xo', ten: 'Dao và lò xo', vatLieu: 'Thép lò xo 0,6 % C', bieuTuong: '🔪', khach: 'Ông Sáu thợ rèn',
      loi: 'Một mẻ thép thôi, mà ông muốn rèn cả con dao thật bén lẫn cái lò xo nhún mãi không gãy. Phù thuỷ làm được không?',
      baiHoc: 'Cùng một thép, ram khác nhau là hai tính cách khác nhau',
      mucTieu: 'Tôi một lần, chọn hai nhiệt độ ram: một cho dao, một cho lò xo.',
      sanPham: { d: 8, hinh: 'dao', moTa: 'Thanh dẹt dày 8 mm' }, nganSach: 188,
      mo: { tuyen: ['eaf', 'if'], hk: ['C', 'Si', 'Mn', 'Cr', 'V'], tinh: ['lf', 'vd'], duc: ['lien-tuc', 'thoi'], chinh: ['khong', 'can-nong', 'ren'], nguoi: ['khong'], nl: ['khong', 'u', 'thuong-hoa', 'toi-ram'] },
      batDau: me0({ nau: { tuyen: 'eaf', thoiOxy: 50, loaiPhe: 'lan' } }),
      tieuChi: [
        { khoa: 'HRC', ten: 'Dao: độ cứng', min: 57, max: 61, dv: 'HRC' },
      ],
      phu: {
        ten: 'Lò xo', truong: 'Tram2', macDinh: 200, tieuChi: [
          { khoa: 'HRC', ten: 'Lò xo: độ cứng', min: 42, max: 49, dv: 'HRC' },
          { khoa: 'KV', ten: 'Lò xo: độ dai va đập', min: 18, dv: 'J' },
        ],
      },
      goiY: [
        'Khoảng 0,6 % carbon và gần 1 % crom: tôi dầu là cứng.',
        'Dao cần cứng để giữ lưỡi bén: ram thấp, khoảng 200 °C.',
        'Lò xo cần đàn hồi: ram trung bình, khoảng 450 đến 500 °C. Đừng dừng ở 250 đến 400 °C, thép dễ bị giòn ram.',
      ],
      ketBai: {
        dan: 'Cùng cha cùng mẹ mà khác tính, là nhờ ram. Hâm nhẹ thì còn cứng để làm dao, hâm nóng hơn thì dẻo dai để làm lò xo. Bởi vậy nhìn thành phần thôi chưa đủ, phải biết nó được nhiệt luyện ra sao.',
        chuan: 'Ram thấp (khoảng 150–250 °C) giữ độ cứng cao và giảm ứng suất. Ram trung bình (khoảng 400–500 °C) cho giới hạn đàn hồi cao. Ram cao (khoảng 500–650 °C) cho độ dai tốt nhất. Nên tránh vùng giòn ram khoảng 250–400 °C.',
      },
      mau: me0({ nau: { tuyen: 'eaf', thoiOxy: 70, loaiPhe: 'sach' }, tinh: { lf: 30 }, hk: { C: 0.48, Si: 0.2, Mn: 0.75, Cr: 0.8 }, gc: { chinh: 'ren', giam: 65, Tkt: 950 }, nl: { kieu: 'toi-ram', T: 840, giu: 20, moiTruong: 'dau', ram: true, Tram: 210, tRam: 2, Tram2: 450 } }),
      bay: [
        { ten: 'Ram dao và lò xo cùng 200 °C', me: me0({ nau: { tuyen: 'eaf', thoiOxy: 70, loaiPhe: 'sach' }, tinh: { lf: 30 }, hk: { C: 0.48, Si: 0.2, Mn: 0.75, Cr: 0.8 }, gc: { chinh: 'ren', giam: 65 }, nl: { kieu: 'toi-ram', T: 840, giu: 20, moiTruong: 'dau', ram: true, Tram: 210, tRam: 2, Tram2: 210 } }), vi: 'HRC' },
        { ten: 'Dùng thép ít carbon', me: me0({ nau: { tuyen: 'eaf', thoiOxy: 70, loaiPhe: 'sach' }, tinh: { lf: 30 }, hk: { Si: 0.2, Mn: 0.75, Cr: 0.8 }, gc: { chinh: 'ren', giam: 65 }, nl: { kieu: 'toi-ram', T: 860, giu: 20, moiTruong: 'dau', ram: true, Tram: 210, tRam: 2, Tram2: 450 } }), vi: 'HRC' },
      ],
    },
    {
      id: 'ong-dau', ten: 'Ống dẫn dầu khí', vatLieu: 'Thép vi hợp kim X65', bieuTuong: '🛢️', khach: 'Kỹ sư Minh, tuyến ống ngoài khơi',
      loi: 'Ống nằm dưới đáy biển mấy chục năm. Phải bền, dai, dễ hàn và thật sạch lưu huỳnh. Mỗi mét ống tôi đều cho siêu âm!',
      baiHoc: 'Hạt thật mịn thì vừa bền vừa dai',
      mucTieu: 'Ít carbon, rất ít lưu huỳnh, thêm chút niobi, cán có kiểm soát.',
      sanPham: { d: 20, hinh: 'ong', moTa: 'Tấm dày 20 mm cuốn thành ống' , dayHydro: true }, nganSach: 175,
      mo: { tuyen: ['bf-bof', 'eaf'], hk: ['C', 'Si', 'Mn', 'Cr', 'Ni', 'Mo', 'V', 'Nb', 'Ti'], tinh: ['lf', 'vd'], duc: ['lien-tuc', 'thoi'], chinh: ['khong', 'can-nong', 'can-ks'], nguoi: ['khong'], nl: ['khong', 'thuong-hoa', 'toi-ram'] },
      batDau: me0({ nau: { tuyen: 'bf-bof', ...LO_CAO, thoiOxy: 70 }, duc: { tocDo: 4.5 } }),
      tieuChi: [
        { khoa: 'C', ten: 'Carbon', max: 0.12, dv: '%' },
        { khoa: 'S', ten: 'Lưu huỳnh', max: 0.003, dv: '%' },
        { khoa: 'CEV', ten: 'Carbon tương đương (dễ hàn)', max: 0.43, dv: '%' },
        { khoa: 'Re', ten: 'Giới hạn chảy', min: 450, max: 600, dv: 'MPa' },
        { khoa: 'Rm', ten: 'Độ bền kéo', min: 535, max: 760, dv: 'MPa' },
        { khoa: 'KV', ten: 'Độ dai va đập', min: 100, dv: 'J' },
      ],
      ndt: { hop: ['UT'], hoi: 'Hydro và đúc quá nhanh để lại nứt nằm sâu bên trong tấm. Phương pháp nào nhìn thấu được?' },
      goiY: [
        'Thổi oxy tới khoảng 91 % cho carbon còn dưới 0,1 %. Lấy độ bền bằng khoảng 1,4 % mangan, đừng lấy bằng carbon.',
        'Lò thùng khử lưu huỳnh, càng lâu càng sạch, cần ít nhất 40 phút. Khử khí chân không đuổi hydro, thứ gây nứt bên trong.',
        'Đúc chậm thôi, khoảng 2 m mỗi phút. Kéo phôi nhanh quá thì ruột nứt mà mắt thường không thấy.',
        'Niobi chỉ cần vài phần trăm của một phần trăm: 0,04 % đã giữ cho hạt không lớn lên.',
        'Cán có kiểm soát, kết thúc khoảng 780 đến 860 °C và ép mạnh trên 60 %, hạt sẽ rất mịn.',
      ],
      ketBai: {
        dan: 'Bình thường muốn bền thì phải chịu giòn. Hạt mịn là ngoại lệ đẹp nhất của nghề thép: bền hơn mà lại dai hơn. Thép ống dẫn dầu làm được vậy với chưa tới 0,1 % niobi, gọi là vi hợp kim.',
        chuan: 'Nb, V, Ti tạo carbonitrit cản hạt austenit lớn lên và làm chậm kết tinh lại; cán có kiểm soát (Thermomechanical Controlled Processing – TMCP) cho hạt ferit vài µm. Theo quan hệ Hall – Petch, giới hạn chảy tăng theo d^(−1/2), đồng thời nhiệt độ chuyển tiếp dẻo – giòn giảm.',
      },
      mau: me0({ nau: { tuyen: 'bf-bof', ...LO_CAO, thoiOxy: 91, phe: 20 }, tinh: { lf: 45, vd: true }, hk: { Si: 0.25, Mn: 1.4, Nb: 0.04, Ti: 0.015 }, duc: { tocDo: 2 }, gc: { chinh: 'can-ks', giam: 75, Tkt: 820 } }),
      mauNdt: { pp: 'UT', ketLuan: 'dat' },
      bay: [
        { ten: 'Bỏ khử khí chân không', me: me0({ nau: { tuyen: 'bf-bof', ...LO_CAO, thoiOxy: 91 }, tinh: { lf: 45 }, hk: { Si: 0.25, Mn: 1.4, Nb: 0.04, Ti: 0.015 }, gc: { chinh: 'can-ks', giam: 75, Tkt: 820 } }), vi: 'dom-hydro' },
        { ten: 'Cán nóng thường, không niobi', me: me0({ nau: { tuyen: 'bf-bof', ...LO_CAO, thoiOxy: 91 }, tinh: { lf: 45, vd: true }, hk: { Si: 0.25, Mn: 1.4 }, gc: { chinh: 'can-nong', giam: 75, Tkt: 950 } }), vi: 'Re' },
      ],
    },
    {
      id: 'bon-inox', ten: 'Bồn chứa thực phẩm', vatLieu: 'Thép không gỉ 304', bieuTuong: '🥛', khach: 'Chị Mai xưởng sữa',
      loi: 'Bồn đựng sữa phải sáng choang, không gỉ, không ám mùi. Lần trước mua phải đồ dỏm, ba tháng đã ố vàng!',
      baiHoc: 'Crom chống gỉ, niken đổi hẳn cấu trúc thép',
      mucTieu: 'Đủ 18 % crom, 8 % niken, thổi AOD hạ carbon, ủ hoà tan.',
      sanPham: { d: 4, hinh: 'bon', moTa: 'Tấm dày 4 mm' }, nganSach: 610,
      mo: { tuyen: ['eaf', 'if'], hk: ['C', 'Si', 'Mn', 'Cr', 'Ni', 'Mo'], tinh: ['lf', 'vd', 'aod'], duc: ['lien-tuc', 'thoi'], chinh: ['khong', 'can-nong'], nguoi: ['khong'], nl: ['khong', 'u', 'toi-ram', 'hoa-tan'] },
      batDau: me0({ nau: { tuyen: 'eaf', thoiOxy: 50, loaiPhe: 'lan' }, hk: { Cr: 8 } }),
      tieuChi: [
        { khoa: 'loai', ten: 'Loại vật liệu', loai: ['inox-austenit'], chu: 'Inox austenit' },
        { khoa: 'C', ten: 'Carbon', max: 0.07, dv: '%' },
        { khoa: 'Ni', ten: 'Niken', min: 8, dv: '%' },
        { khoa: 'chongGi', ten: 'Điểm chống gỉ', min: 80, dv: '/100' },
        { khoa: 'Re', ten: 'Giới hạn chảy', min: 205, dv: 'MPa' },
        { khoa: 'A', ten: 'Độ giãn dài', min: 40, dv: '%' },
      ],
      ndt: { hop: ['PT'], hoi: 'Cần tìm vết nứt hở ra bề mặt của tấm inox. Phương pháp nào dùng được?' },
      goiY: [
        'Dưới khoảng 10,5 % crom thì vẫn gỉ. Loại 304 cần 17,5 đến 19,5 % crom và 8 đến 10,5 % niken.',
        'Thổi oxy bình thường thì crom cháy mất trước carbon. Lò AOD pha thêm argon để carbon cháy mà crom ở lại.',
        'Khoảng 18,5 % crom, 9 % niken và 1 % mangan là vừa. Ủ hoà tan ở 1.010 đến 1.120 °C rồi làm nguội nhanh bằng nước, carbide crom tan hết.',
      ],
      ketBai: {
        dan: 'Crom tự dệt cho thép một lớp áo mỏng vô hình, trầy thì tự vá. Niken đổi cách xếp nguyên tử nên inox 304 dẻo và gần như không hút nam châm. Thế nên hạt từ bó tay, phải dùng thẩm thấu. Mà loại này tôi cũng không cứng lên đâu!',
        chuan: 'Thép 304 là thép austenit, không hoá bền bằng tôi, chỉ hoá bền bằng biến dạng nguội. Giữ lâu ở 425–860 °C làm carbide crom tiết ra ở biên hạt, vùng lân cận nghèo Cr và bị ăn mòn tinh giới. Phương pháp hạt từ cần vật liệu sắt từ nên không áp dụng.',
      },
      mau: me0({ nau: { tuyen: 'eaf', thoiOxy: 60, loaiPhe: 'sach' }, tinh: { lf: 10, aod: true }, hk: { Si: 0.4, Mn: 1.2, Cr: 18.8, Ni: 8.3 }, gc: { chinh: 'can-nong', giam: 80, Tkt: 1000 }, nl: { kieu: 'hoa-tan', T: 1060, giu: 15, moiTruong: 'nuoc' } }),
      mauNdt: { pp: 'PT', ketLuan: 'dat' },
      bay: [
        { ten: 'Tiết kiệm niken', me: me0({ nau: { tuyen: 'eaf', thoiOxy: 60, loaiPhe: 'sach' }, tinh: { lf: 10, aod: true }, hk: { Si: 0.4, Mn: 1.2, Cr: 18.8 }, gc: { chinh: 'can-nong', giam: 80, Tkt: 1000 }, nl: { kieu: 'hoa-tan', T: 1060, moiTruong: 'nuoc' } }), vi: 'loai' },
        { ten: 'Bỏ lò AOD', me: me0({ nau: { tuyen: 'eaf', thoiOxy: 60, loaiPhe: 'sach' }, tinh: { lf: 10 }, hk: { Si: 0.4, Mn: 1.2, Cr: 18.8, Ni: 8.3 }, gc: { chinh: 'can-nong', giam: 80, Tkt: 1000 }, nl: { kieu: 'hoa-tan', T: 1060, moiTruong: 'nuoc' } }), vi: 'khong-aod' },
      ],
    },
    {
      id: 'mui-khoan', ten: 'Mũi khoan thép gió', vatLieu: 'Thép gió M2', bieuTuong: '🌀', khach: 'Chú Lâm bán dụng cụ',
      loi: 'Khoan inox mà mũi đỏ rực lên vẫn phải sắc! Loại khoan ba lỗ là cùn, chú bán xong nghe chửi nhức đầu.',
      baiHoc: 'Vonfram, molypden, vanadi giữ thép cứng khi nóng đỏ',
      mucTieu: 'Tôi ở nhiệt độ rất cao, ram nhiều lần để cứng thứ cấp.',
      sanPham: { d: 12, hinh: 'khoan', moTa: 'Thanh đường kính 12 mm' }, nganSach: 1020,
      mo: { tuyen: ['eaf', 'if'], hk: ['C', 'Si', 'Mn', 'Cr', 'Mo', 'V', 'W'], tinh: ['lf', 'vd', 'esr'], duc: ['lien-tuc', 'thoi'], chinh: ['khong', 'can-nong', 'ren'], nguoi: ['khong'], nl: ['khong', 'u', 'toi-ram'] },
      batDau: me0({ nau: { tuyen: 'if', loaiPhe: 'lan' }, hk: { W: 2 } }),
      tieuChi: [
        { khoa: 'loai', ten: 'Loại vật liệu', loai: ['thep-gio'], chu: 'Thép gió' },
        { khoa: 'HRC', ten: 'Độ cứng', min: 63, dv: 'HRC' },
        { khoa: 'cungNong', ten: 'Điểm cứng nóng', min: 88, dv: '/100' },
        { khoa: 'KV', ten: 'Độ dai (chống mẻ)', min: 15, dv: 'J' },
      ],
      goiY: [
        'Công thức kinh điển loại M2: khoảng 0,85 % C, 4 % Cr, 5 % Mo, 6 % W, 2 % V.',
        'Chọn thép phế sạch, khuấy lò thùng rồi tinh luyện điện xỉ. Carbide phân bố đều thì mũi khoan không mẻ.',
        'Phải nung tới khoảng 1.200 °C thì carbide cứng mới chịu tan vào thép.',
        'Ram khoảng 540 đến 560 °C, ba lần. Lạ chưa: hâm lại mà còn cứng hơn!',
      ],
      ketBai: {
        dan: 'Thép thường ram nóng là mềm. Thép gió thì ngược đời: ram ở 550 °C lại cứng thêm, vì vô số hạt carbide tí hon mọc ra. Phải ram hai, ba lần, vì mỗi lần nguội lại sinh thêm một ít mactenxit mới còn giòn.',
        chuan: 'Độ cứng thứ cấp do carbide mịn của V, Mo, W tiết ra khi ram khoảng 540–560 °C và do austenit dư chuyển biến khi nguội. Ram hai lần là tối thiểu, ba lần là khuyến nghị cho loại M2. Tinh luyện điện xỉ làm carbide phân bố đều hơn.',
      },
      mau: me0({ nau: { tuyen: 'if', loaiPhe: 'sach', dri: 20 }, tinh: { lf: 30, esr: true }, hk: { C: 0.66, Si: 0.3, Cr: 4.1, Mo: 5, V: 1.9, W: 6.2 }, duc: { kieu: 'thoi' }, gc: { chinh: 'ren', giam: 75, Tkt: 1000 }, nl: { kieu: 'toi-ram', T: 1210, giu: 6, moiTruong: 'dau', ram: true, Tram: 550, tRam: 2, soRam: 3 } }),
      bay: [
        { ten: 'Nung như thép thường', me: me0({ nau: { tuyen: 'if', loaiPhe: 'sach' }, tinh: { lf: 30, esr: true }, hk: { C: 0.66, Si: 0.3, Cr: 4.1, Mo: 5, V: 1.9, W: 6.2 }, duc: { kieu: 'thoi' }, gc: { chinh: 'ren', giam: 75, Tkt: 1000 }, nl: { kieu: 'toi-ram', T: 860, moiTruong: 'dau', ram: true, Tram: 550, tRam: 2, soRam: 3 } }), vi: 'nung-thieu' },
        { ten: 'Ram một lần cho xong', me: me0({ nau: { tuyen: 'if', loaiPhe: 'sach' }, tinh: { lf: 30, esr: true }, hk: { C: 0.66, Si: 0.3, Cr: 4.1, Mo: 5, V: 1.9, W: 6.2 }, duc: { kieu: 'thoi' }, gc: { chinh: 'ren', giam: 75, Tkt: 1000 }, nl: { kieu: 'toi-ram', T: 1210, moiTruong: 'dau', ram: true, Tram: 550, tRam: 2, soRam: 1 } }), vi: 'ram-chua-du-lan' },
      ],
    },
    {
      id: 'ong-hoi', ten: 'Ống hơi nhà máy nhiệt điện', vatLieu: 'Thép chịu nhiệt P91', bieuTuong: '🏭', khach: 'Cô Thu tổ trưởng lò hơi',
      loi: 'Hơi nước gần 600 °C, áp suất cao, chạy liên tục nhiều năm. Ống mà bò dần rồi nổ thì không ai cứu nổi. Đây là bài thi cuối của phù thuỷ!',
      baiHoc: 'Bền nóng cần đúng thành phần lẫn đúng nhiệt luyện',
      mucTieu: 'Thép 9Cr-1Mo-V-Nb, thường hoá rồi ram cao thật chuẩn.',
      sanPham: { d: 40, hinh: 'ong', moTa: 'Ống thành dày 40 mm', dayHydro: true }, nganSach: 330,
      mo: { tuyen: ['eaf', 'if'], hk: ['C', 'Si', 'Mn', 'Cr', 'Ni', 'Mo', 'V', 'Nb'], tinh: ['lf', 'vd', 'aod', 'esr'], duc: ['lien-tuc', 'thoi'], chinh: ['khong', 'can-nong', 'ren', 'ep-dun'], nguoi: ['khong'], nl: ['khong', 'u', 'thuong-hoa', 'toi-ram'] },
      batDau: me0({ nau: { tuyen: 'eaf', thoiOxy: 50, loaiPhe: 'lan' }, hk: { Cr: 2 }, duc: { tocDo: 4 } }),
      tieuChi: [
        { khoa: 'C', ten: 'Carbon', min: 0.08, max: 0.12, dv: '%' },
        { khoa: 'HV', ten: 'Độ cứng', min: 205, max: 250, dv: 'HV' },
        { khoa: 'Rm', ten: 'Độ bền kéo', min: 585, max: 730, dv: 'MPa' },
        { khoa: 'Re', ten: 'Giới hạn chảy', min: 445, dv: 'MPa' },
        { khoa: 'benNong', ten: 'Điểm bền nóng', min: 88, dv: '/100' },
      ],
      ndt: { hop: ['UT'], hoi: 'Ống dày 40 mm, lo nhất là nứt nằm trong thành ống. Chọn phương pháp nào?' },
      goiY: [
        'P91 cần khoảng 0,1 % C, 9 % Cr, 1 % Mo, 0,2 % V và 0,08 % Nb. Thổi oxy tới khoảng 88 % cho carbon xuống thật thấp rồi mới thêm lại từng chút.',
        'Dùng phế sạch. Khử khí chân không để đuổi hydro, đúc chậm hoặc đúc thỏi để ruột ống không nứt.',
        'Thường hoá 1.040 đến 1.080 °C, để nguội trong không khí là đã ra mactenxit rồi, không cần nước hay dầu.',
        'Ram 750 đến 780 °C. Non quá thì cứng giòn, quá 815 °C là hỏng hết công thường hoá.',
      ],
      ketBai: {
        dan: 'Ở nhiệt độ cao, thép bị kéo lâu sẽ “bò” dài ra dù lực không lớn. Những hạt siêu mịn của vanadi và niobi như đinh ghim giữ thép lại. Ram sai vài chục độ là đinh rơi mất. Vậy nên thợ nhà máy hay đo độ cứng ống P91 để bắt lỗi nhiệt luyện.',
        chuan: 'P91 (9Cr-1Mo-V-Nb) có độ thấm tôi rất cao, thường hoá cho mactenxit. Ram tạo M₂₃C₆ ở biên và MX (V, Nb)(C, N) mịn, là nguồn bền dão chính. Độ cứng giao hàng khoảng 205–250 HV; ngoài dải này là dấu hiệu cần xem lại nhiệt luyện.',
      },
      mau: me0({ nau: { tuyen: 'eaf', thoiOxy: 88, loaiPhe: 'sach' }, tinh: { lf: 40, vd: true }, hk: { C: 0.05, Si: 0.3, Mn: 0.4, Cr: 9, Mo: 0.95, V: 0.21, Nb: 0.08 }, duc: { kieu: 'thoi' }, gc: { chinh: 'ep-dun', giam: 75, Tkt: 1000 }, nl: { kieu: 'thuong-hoa', T: 1060, giu: 60, ram: true, Tram: 760, tRam: 2 } }),
      mauNdt: { pp: 'UT', ketLuan: 'dat' },
      bay: [
        { ten: 'Ram non ở 600 °C', me: me0({ nau: { tuyen: 'eaf', thoiOxy: 88, loaiPhe: 'sach' }, tinh: { lf: 40, vd: true }, hk: { C: 0.05, Si: 0.3, Mn: 0.4, Cr: 9, Mo: 0.95, V: 0.21, Nb: 0.08 }, duc: { kieu: 'thoi' }, gc: { chinh: 'ep-dun', giam: 75, Tkt: 1000 }, nl: { kieu: 'thuong-hoa', T: 1060, giu: 60, ram: true, Tram: 600, tRam: 2 } }), vi: 'ram-non' },
        { ten: 'Bỏ vanadi, niobi', me: me0({ nau: { tuyen: 'eaf', thoiOxy: 88, loaiPhe: 'sach' }, tinh: { lf: 40, vd: true }, hk: { C: 0.05, Si: 0.3, Mn: 0.4, Cr: 9, Mo: 0.95 }, duc: { kieu: 'thoi' }, gc: { chinh: 'ep-dun', giam: 75, Tkt: 1000 }, nl: { kieu: 'thuong-hoa', T: 1060, giu: 60, ram: true, Tram: 760, tRam: 2 } }), vi: 'benNong' },
      ],
    },
  ];

  /* ===== LỖI: [tên, vì sao, cách sửa] ===== */
  const LOI = {
    'lo-cao-lanh': ['Lò cao bị lạnh', 'Thiếu than cốc nên lò không đủ nhiệt và khí CO để lấy oxy khỏi quặng.', 'Tăng than cốc lên khoảng 780 kg.'],
    'xi-dac': ['Xỉ đặc quánh', 'Thiếu đá vôi, tạp chất trong quặng không chảy thành xỉ lỏng, lưu huỳnh ở lại trong gang.', 'Thêm đá vôi.'],
    'xi-nhieu': ['Quá nhiều xỉ', 'Đá vôi dư chỉ tốn nhiệt và tiền.', 'Bớt đá vôi.'],
    'ton-coc': ['Phí than cốc', 'Dư cốc làm gang nhiều silic hơn và đắt hơn.', 'Bớt than cốc.'],
    'chua-thanh-thep': ['Vẫn còn là gang', 'Carbon còn trên khoảng 2,1 % thì chưa gọi là thép.', 'Thổi oxy lâu hơn.'],
    'thoi-qua': ['Thổi quá lửa', 'Carbon đã hết, oxy quay sang đốt sắt và để lại tạp oxit trong thép.', 'Dừng thổi sớm hơn một chút.'],
    'thep-nguoi': ['Mẻ thép nguội', 'Nhiệt độ ra lò thấp, thép dễ đông ngay trong nồi.', 'Bớt thép phế hoặc thổi thêm.'],
    'thep-qua-nong': ['Mẻ thép quá nóng', 'Thép quá nóng ăn mòn gạch lò và dễ nứt khi đúc.', 'Thêm thép phế để hạ nhiệt.'],
    'khong-aod': ['Carbon không xuống được', 'Nhiều crom mà thổi oxy thường thì crom cháy trước, carbon vẫn còn cao.', 'Bật lò AOD.'],
    'mg-bi-s-an': ['Lưu huỳnh ăn mất magie', 'Magie gặp lưu huỳnh thì phản ứng hết, không còn để cuộn tròn graphit.', 'Khử lưu huỳnh trước, tăng đá vôi trong lò cao.'],
    'mg-qua': ['Quá nhiều magie', 'Dư magie làm gang dễ rỗ và hoá trắng.', 'Giữ khoảng 0,03 đến 0,07 %.'],
    'gang-duc-lien-tuc': ['Gang nguội quá nhanh', 'Đúc liên tục làm nguội bằng nước, gang hoá trắng, cứng và giòn.', 'Dùng khuôn cát.'],
    'duc-khuon-thep': ['Đúc thép vào khuôn cát', 'Làm được, nhưng để cán hay rèn tiếp thì nên đúc phôi hoặc thỏi.', 'Chọn đúc liên tục hoặc đúc thỏi.'],
    'gang-trang': ['Gang hoá trắng', 'Ít silic hoặc nguội nhanh nên carbon thành xementit, cứng như đá và rất giòn.', 'Tăng silic lên khoảng 2 % và dùng khuôn cát.'],
    'gang-qua-carbon': ['Gang quá nhiều carbon', 'Graphit nhiều và to nên gang yếu.', 'Cho thêm thép phế để hạ carbon.'],
    'can-gang': ['Gang vỡ dưới trục cán', 'Gang gần như không dẻo, ép vào là vỡ.', 'Gang thì đúc ra hình luôn, đừng cán hay rèn.'],
    'gion-nong': ['Giòn nóng', 'Lưu huỳnh tạo màng dễ chảy ở biên hạt, cán nóng là rách.', 'Khử lưu huỳnh ở lò thùng, thêm mangan để giữ lưu huỳnh lại.'],
    'dong-gay-nut': ['Đồng làm nứt da', 'Thép phế lẫn dây điện mang theo đồng. Khi nung, đồng chảy len vào biên hạt.', 'Chọn thép phế sạch hoặc thêm sắt xốp.'],
    'gion-nguoi': ['Giòn nguội', 'Phốt pho làm thép giòn khi trời lạnh.', 'Thổi oxy kỹ hơn để khử phốt pho, hoặc đổi lò.'],
    'qua-nhiet': ['Nung quá nhiệt', 'Nóng quá thì hạt lớn vổng lên, thép kém dai.', 'Hạ nhiệt độ nung.'],
    'can-nguoi-qua': ['Cán khi thép đã nguội', 'Dưới nhiệt độ hợp lý, thép cứng lại và dễ rách mép.', 'Kết thúc cán ở nhiệt độ cao hơn.'],
    'bien-dang-it': ['Ép chưa đủ', 'Tổ chức đúc thô vẫn còn bên trong.', 'Tăng mức biến dạng lên trên 40 %.'],
    'gay-khi-keo': ['Đứt khi gia công nguội', 'Thép quá cứng hoặc bị kéo quá tay, hết dẻo thì đứt.', 'Giảm mức kéo, hoặc nhiệt luyện cho mềm trước.'],
    'nung-thieu': ['Nung chưa tới', 'Chưa đủ nóng thì tổ chức cũ chưa tan hết thành austenit.', 'Tăng nhiệt độ nung cao hơn vạch Ac3 một chút.'],
    'chay-thep': ['Cháy thép', 'Nung gần điểm chảy, biên hạt đã chảy ra và không cứu được nữa.', 'Hạ nhiệt độ nung.'],
    'be-chi-nguoi': ['Bể chì quá nguội', 'Dưới khoảng 480 °C ra bainit thay vì peclit mịn, dây khó kéo.', 'Giữ bể ở 520 đến 580 °C.'],
    'ram-qua-ac1': ['Ram quá nóng', 'Vượt vạch Ac1, thép chuyển biến lại từ đầu, công tôi mất hết.', 'Hạ nhiệt độ ram.'],
    'ram-non': ['Ram chưa tới', 'Thép còn quá cứng, dễ nứt, và các hạt giữ bền nóng chưa hình thành đúng.', 'Ram khoảng 740 đến 780 °C.'],
    'nut-toi': ['Nứt khi tôi', 'Nguội quá gắt, vỏ co và chuyển biến trước lõi, thép tự xé mình.', 'Đổi môi trường nguội dịu hơn: nước sang dầu, dầu sang không khí.'],
    'quen-ram': ['Quên ram', 'Mactenxit vừa tôi rất giòn và đầy ứng suất.', 'Bật ram.'],
    'it-carbon-khong-toi': ['Ít carbon nên không cứng', 'Tôi chỉ có tác dụng khi đủ carbon.', 'Thêm carbon, hoặc chọn cách tăng bền khác.'],
    'toi-khong-thau': ['Tôi không thấu lõi', 'Lõi nguội chậm nên không ra mactenxit.', 'Thêm Cr, Mo, Mn hoặc làm nguội nhanh hơn.'],
    'gion-ram': ['Giòn ram', 'Ram ở khoảng 250 đến 400 °C, carbide mọc ở biên làm thép giòn đi.', 'Ram thấp hơn 250 °C hoặc cao hơn 400 °C.'],
    'phun-qua': ['Phun nước quá tay', 'Vỏ quá dày và cứng, thép mất dẻo.', 'Bớt nước.'],
    'u-chua-ket-tinh': ['Ủ chưa đủ nóng', 'Hạt mới chưa mọc, thép vẫn cứng.', 'Tăng lên khoảng 650 đến 720 °C.'],
    'u-hat-tho': ['Hạt to như vỏ cam', 'Ủ quá nóng, hạt lớn quá cỡ; dập lên mặt tôn sần sùi.', 'Hạ xuống khoảng 650 đến 720 °C.'],
    'u-ktl-thua': ['Ủ kết tinh lại mà chưa cán nguội', 'Không có hạt bị bẹp thì không có gì để kết tinh lại.', 'Cán nguội trước.'],
    'nhay-cam-hoa': ['Inox bị nhạy cảm hoá', 'Carbide crom mọc ở biên hạt, chỗ bên cạnh thiếu crom nên gỉ.', 'Ủ hoà tan 1.010 đến 1.120 °C rồi làm nguội bằng nước.'],
    'toi-inox': ['Tôi inox 304 không làm cứng', 'Loại inox này luôn là austenit, làm nguội nhanh không ra mactenxit.', 'Muốn cứng hơn thì cán nguội. Muốn chống gỉ thì ủ hoà tan.'],
    'chua-ra-austenit': ['Chưa ra austenit', 'Niken và crom chưa đủ để giữ cấu trúc austenit khi nguội, thép hoá mactenxit cứng và kém dẻo.', 'Thêm niken, mangan ở trạm Pha hợp kim.'],
    'qua-hop-kim': ['Hết chỗ cho sắt', 'Hợp kim chiếm gần nửa nồi thì không còn là thép nữa, công thức của trò chơi cũng không còn đúng.', 'Bớt nguyên tố lại.'],
    'thieu-niken': ['Thiếu niken', 'Không đủ niken thì inox không giữ được cấu trúc austenit, kém dẻo.', 'Thêm niken lên khoảng 8 đến 10 %.'],
    'chua-thuong-hoa': ['Chưa thường hoá', 'Thép chịu nhiệt chưa có tổ chức mactenxit đồng đều.', 'Thường hoá 1.040 đến 1.080 °C.'],
    'hadfield-carbide': ['Carbide làm giòn thép mangan', 'Nguội chậm, carbide mọc đầy biên hạt.', 'Nung trên 1.000 °C rồi làm nguội bằng nước.'],
    'chua-toi-thep-gio': ['Thép gió chưa tôi', 'Chưa tôi thì mềm, không cắt được gì.', 'Chọn tôi và ram.'],
    'ram-chua-du-lan': ['Ram chưa đủ lần', 'Austenit dư biến thành mactenxit mới sau mỗi lần nguội, phải ram tiếp cho nó dịu.', 'Ram hai đến ba lần.'],
    'carbide-dai': ['Carbide tụ thành dải', 'Thỏi thép gió nguội không đều, carbide thô dễ làm mẻ lưỡi.', 'Thêm tinh luyện điện xỉ và rèn mạnh.'],
  };
  const KHUYET_TAT = {
    'vo-gang': ['Gang vỡ vụn', 'Gang không dẻo, ép hoặc nện là vỡ.'],
    'nut-tam': ['Nứt tâm phôi', 'Kéo phôi quá nhanh hoặc thép quá nóng, ruột còn lỏng đã bị kéo.'],
    'dom-hydro': ['Đốm trắng do hydro', 'Hydro tan trong thép lỏng, khi nguội không thoát kịp nên xé thép từ bên trong.'],
    'tap-chat': ['Dải tạp chất oxit', 'Thổi quá lửa mà không tinh luyện, oxit còn kẹt trong thép.'],
    'rach-nong': ['Vết rách bề mặt', 'Thép rách khi cán hoặc rèn.'],
    'nut-chan-chim': ['Nứt chân chim', 'Đồng len vào biên hạt trên bề mặt.'],
    'nut-toi': ['Vết nứt tôi', 'Làm nguội quá gắt.'],
    'dut-day': ['Đứt, tách lớp', 'Biến dạng nguội quá sức chịu của thép.'],
  };

  /* ===== SỔ PHÉP: dan = lời Dân dã, chuan = Góc kỹ thuật ===== */
  const LO = [
    ['lo-cao', 'Lò cao', 'Blast Furnace – BF', 'Cái tháp khổng lồ ăn quặng, than cốc, đá vôi từ trên đỉnh, thổi gió nóng từ dưới chân. Ra lò là gang lỏng và xỉ.', 'CO sinh từ than cốc khử oxit sắt; đá vôi tạo xỉ và giữ bớt lưu huỳnh. Gang lỏng thường chứa trên 4 % C. Tuyến lò cao – lò thổi cần khoảng 1.370 kg quặng, 780 kg than (phần lớn để luyện cốc), 270 kg đá vôi và 125 kg thép phế cho mỗi tấn thép thô (worldsteel, 2026).'],
    ['dri', 'Hoàn nguyên trực tiếp', 'Direct Reduced Iron – DRI', 'Lấy oxy khỏi quặng mà không cần nấu chảy, ra những viên sắt xốp lỗ chỗ.', 'Khử quặng ở trạng thái rắn bằng khí tự nhiên, hydro hoặc than. Sản phẩm sạch đồng và thiếc, dùng pha loãng tạp chất của thép phế trong lò điện.'],
    ['bof', 'Lò thổi oxy', 'Basic Oxygen Furnace – BOF', 'Thổi oxy như thổi bếp vào nồi gang lỏng. Carbon cháy bay đi, gang hoá thành thép, chẳng cần thêm lửa.', 'Phản ứng oxy hoá C, Si, Mn, P toả nhiệt; thép phế điều chỉnh nhiệt độ. Năm 2025 lò thổi oxy làm ra 69,4 % sản lượng thép thô thế giới (worldsteel, 2026).'],
    ['eaf', 'Lò điện hồ quang', 'Electric Arc Furnace – EAF', 'Ba cột điện cực phóng tia sét xuống đống thép phế cho tới khi chảy lỏng. Đồ cũ sống lại lần nữa.', 'Dùng điện năng nấu thép phế và sắt xốp. Năm 2025 chiếm 30,3 % sản lượng thép thô thế giới. Hạn chế: đồng và thiếc trong thép phế không khử được bằng oxy hoá.'],
    ['if', 'Lò cảm ứng', 'Induction Furnace – IF', 'Giống bếp từ khổng lồ. Bỏ gì vào thì ra nấy, nên nguyên liệu phải sạch.', 'Dòng điện cảm ứng đun nóng và khuấy kim loại. Gần như không khử được P và S, hợp với mẻ nhỏ, thép hợp kim, xưởng đúc.'],
    ['martin', 'Lò Martin', 'Open Hearth Furnace', 'Ông cụ của làng thép: nấu một mẻ mất nhiều giờ. Nay hầu như đã nghỉ hưu.', 'Lò bằng có buồng hoàn nhiệt, từng là cách luyện thép chủ yếu trong phần lớn thế kỷ 20, sau đó bị lò thổi oxy và lò điện thay thế.'],
    ['lf', 'Lò thùng', 'Ladle Furnace – LF', 'Bếp hâm và nêm nếm. Thép được giữ nóng, khuấy đều, vớt lưu huỳnh, chỉnh gia vị cho đúng.', 'Nung bằng hồ quang dưới lớp xỉ khử, khuấy argon; khử lưu huỳnh, chỉnh thành phần và nhiệt độ trước khi đúc.'],
    ['vd', 'Khử khí chân không', 'Vacuum Degassing – VD, RH', 'Hút hết không khí phía trên nồi thép, bọt khí bên trong tự sủi ra như mở nắp chai nước ngọt.', 'Giảm áp suất làm giảm độ hoà tan của H và N theo định luật Sieverts; đồng thời thúc đẩy phản ứng C + O → CO để ra thép carbon cực thấp.'],
    ['aod', 'Lò AOD', 'Argon Oxygen Decarburization', 'Bí quyết của làng inox: pha argon với oxy để đốt carbon mà không đốt mất crom quý.', 'Argon làm giảm áp suất riêng phần của CO, dịch cân bằng về phía khử C thay vì oxy hoá Cr. Crom đã vào xỉ được silic hoàn nguyên trở lại.'],
    ['esr', 'Tinh luyện điện xỉ', 'Electroslag Remelting – ESR', 'Cho thỏi thép nhỏ từng giọt qua lớp xỉ nóng như lọc cà phê, ra thỏi mới sạch và đều.', 'Điện cực thép nóng chảy qua bể xỉ dẫn điện rồi đông đặc có hướng trong khuôn nước. Giảm tạp chất và S, tổ chức đồng đều; dùng cho thép dụng cụ, thép đặc biệt.'],
  ].map(([id, ten, en, dan, chuan]) => ({ id, ten, en, dan, chuan }));

  // buoc, max: thanh kéo; mau: màu viên phép
  const NT = [
    ['C', 'Carbon', '#4b5563', 0.02, 1.5, 'Gia vị số một. Thêm chút là cứng, thêm nhiều là giòn.', 'Quyết định độ cứng mactenxit và lượng peclit. Tăng C làm giảm độ dai và tính hàn.'],
    ['Si', 'Silic', '#0e7490', 0.05, 3, 'Hút oxy dư, làm lò xo đàn hồi hơn. Trong gang, silic gọi graphit ra.', 'Chất khử oxy; hoà tan trong ferit làm tăng giới hạn đàn hồi; thúc đẩy graphit hoá trong gang.'],
    ['Mn', 'Mangan', '#b45309', 0.05, 14, 'Bắt giữ lưu huỳnh, giúp thép bền và dễ tôi hơn. Nhiều hẳn thì thành thép càng đập càng cứng.', 'Tạo MnS thay cho FeS, tránh giòn nóng; tăng độ thấm tôi; trên khoảng 11 % cùng C cao cho thép austenit Hadfield.'],
    ['Cr', 'Crom', '#15803d', 0.1, 26, 'Ít thì giúp tôi sâu, đủ nhiều thì dệt lớp áo chống gỉ.', 'Tăng độ thấm tôi, tạo carbide; từ khoảng 10,5 % tạo màng thụ động Cr₂O₃.'],
    ['Ni', 'Niken', '#7c3aed', 0.1, 14, 'Làm thép dai, nhất là khi lạnh. Nhiều thì đổi hẳn kiểu xếp nguyên tử. Mà đắt!', 'Mở rộng vùng austenit, hạ nhiệt độ chuyển tiếp dẻo – giòn; khoảng 8 % kết hợp 18 % Cr cho thép austenit ở nhiệt độ phòng.'],
    ['Mo', 'Molypden', '#be185d', 0.05, 9, 'Vệ sĩ chống nóng: thép bị hâm vẫn giữ được sức.', 'Tăng độ thấm tôi, chống ram, tăng bền nóng; giảm giòn ram thuận nghịch; tăng chống ăn mòn lỗ ở thép không gỉ.'],
    ['V', 'Vanadi', '#c2410c', 0.01, 3, 'Rắc một nhúm là hạt mịn, rắc nhiều thì ra carbide cứng cho dao.', 'Tạo V(C, N) mịn, tăng bền tiết pha và độ cứng thứ cấp.'],
    ['Nb', 'Niobi', '#1d4ed8', 0.005, 0.12, 'Chỉ vài hạt bụi mà ghìm cho hạt thép không lớn lên.', 'Làm chậm kết tinh lại của austenit khi cán có kiểm soát, cho hạt ferit rất mịn.'],
    ['Ti', 'Titan', '#64748b', 0.005, 0.1, 'Giữ nitơ và carbon lại, hạt thép không phình ra khi nung nóng.', 'TiN bền ở nhiệt độ cao, hạn chế hạt lớn khi nung và ở vùng ảnh hưởng nhiệt.'],
    ['W', 'Vonfram', '#334155', 0.1, 20, 'Kim loại dây tóc bóng đèn. Cho vào dao cắt thì nóng đỏ vẫn cứng.', 'Tạo carbide M₆C, giữ độ cứng ở nhiệt độ cao trong thép gió.'],
    ['Mg', 'Magie', '#0891b2', 0.005, 0.1, 'Chỉ dành cho gang: làm phiến graphit cuộn lại thành viên bi.', 'Chất cầu hoá graphit, lượng dư khoảng 0,03–0,07 %; cần lưu huỳnh thấp.'],
  ].map(([id, ten, mau, buoc, max, dan, chuan]) => ({ id, ten, mau, buoc, max, dan, chuan }));

  const CONG_DOAN = [
    ['khuon-cat', 'Đúc khuôn cát', 'Đổ kim loại lỏng vào khuôn cát, nguội chậm, ra luôn hình sản phẩm.', 'Phù hợp gang và chi tiết hình phức tạp; tốc độ nguội thấp thuận lợi cho graphit hoá.'],
    ['lien-tuc', 'Đúc liên tục', 'Thép chảy qua khuôn nước thành dải phôi dài vô tận, vừa đi vừa đông.', 'Năng suất cao, là cách đúc phôi phổ biến nhất. Kéo phôi quá nhanh làm lõi lỏng dài, tăng nguy cơ nứt tâm và thiên tích.'],
    ['thoi', 'Đúc thỏi', 'Đổ vào khuôn gang thành từng thỏi. Chậm và tốn hơn, hợp mẻ nhỏ và hàng rèn.', 'Dùng cho phôi rèn lớn, thép dụng cụ và thép đặc biệt.'],
    ['can-nong', 'Cán nóng', 'Thép đỏ rực chui qua các trục, mỏng dần hoặc dài dần như cán bột.', 'Biến dạng trên nhiệt độ kết tinh lại, phá tổ chức đúc; nhiệt độ kết thúc cán ảnh hưởng cỡ hạt.'],
    ['can-ks', 'Cán có kiểm soát', 'Vẫn cán nóng nhưng canh nhiệt từng chút, ép mạnh lúc cuối cho hạt thật mịn.', 'TMCP: biến dạng trong vùng austenit không kết tinh lại, thường kết hợp Nb, V, Ti.'],
    ['ren', 'Rèn', 'Búa máy nện cho thép chắc ruột, thớ chạy theo hình chi tiết.', 'Hàn kín rỗ đúc, tạo thớ kim loại theo biên dạng, dùng cho trục và chi tiết chịu tải.'],
    ['ep-dun', 'Ép đùn', 'Ép phôi nóng chui qua lỗ khuôn như nặn kem, ra ống dày không mối hàn.', 'Dùng cho ống thành dày và hợp kim khó biến dạng.'],
    ['can-nguoi', 'Cán nguội', 'Cán lúc thép đã nguội: mặt nhẵn, dày đều, nhưng thép cứng lại.', 'Biến cứng do tăng mật độ lệch; thường cần ủ kết tinh lại sau đó.'],
    ['keo', 'Kéo dây', 'Kéo sợi thép qua lỗ khuôn nhỏ dần. Mỗi lần kéo là một lần bền thêm.', 'Peclit mịn kéo nguội đạt độ bền rất cao; giới hạn bởi độ dẻo còn lại.'],
    ['u', 'Ủ hoàn toàn', 'Nung lên rồi để nguội ngủ quên trong lò. Thép mềm nhất.', 'Nung trên Ac3, nguội cùng lò; tổ chức ferit – peclit thô, dễ gia công cắt.'],
    ['u-ktl', 'Ủ kết tinh lại', 'Cho thép vừa cán nguội một giấc ngủ, hạt tròn mới mọc thay hạt bẹp.', 'Giữ dưới Ac1; khôi phục độ dẻo sau biến dạng nguội.'],
    ['thuong-hoa', 'Thường hoá', 'Nung rồi để nguội ngoài không khí. Hạt đều và mịn hơn ủ.', 'Nung trên Ac3, nguội trong không khí tĩnh; với thép 9 % Cr thì ra mactenxit.'],
    ['toi-ram', 'Tôi và ram', 'Nung đỏ, nhúng cho nguội nhanh, rồi hâm lại vừa phải. Cứng trước, dai sau.', 'Tôi tạo mactenxit nếu nguội nhanh hơn tốc độ tới hạn; ram điều chỉnh tương quan bền – dai.'],
    ['qtb', 'Tôi mặt, lõi tự ram', 'Phun nước ngay khi thép ra khỏi máy cán. Vỏ cứng, lõi nóng tự hâm lại cho vỏ.', 'QTB: vỏ mactenxit ram, lõi ferit – peclit; tăng giới hạn chảy mà giữ carbon tương đương thấp.'],
    ['patent', 'Tôi chì', 'Nhúng dây vào bể khoảng 550 °C để ra bánh nghìn lớp peclit thật mịn.', 'Patenting: chuyển biến gần đẳng nhiệt ra peclit phiến mịn (xoocbit), chuẩn bị cho kéo nguội.'],
    ['hoa-tan', 'Ủ hoà tan', 'Hâm inox cho carbide tan hết rồi nhúng nước để chúng không kịp mọc lại.', 'Thép 304: 1.010–1.120 °C, làm nguội nhanh qua vùng 425–860 °C.'],
  ].map(([id, ten, dan, chuan]) => ({ id, ten, dan, chuan }));

  const PHA = {
    F: ['Ferit', '#e8e2cf', 'Mềm, dẻo'], P: ['Peclit', '#8d8678', 'Lớp mềm xen lớp cứng'], B: ['Bainit', '#5f7f8c', 'Kim nhỏ, bền và khá dai'],
    M: ['Mactenxit', '#c0503a', 'Rất cứng, giòn'], Mr: ['Mactenxit ram', '#c98a3a', 'Cứng vừa, dai'], A: ['Austenit', '#9cc7a3', 'Dẻo, thường không hút nam châm'],
    Xe: ['Xementit', '#f4f4f0', 'Cứng và giòn'], Cb: ['Carbide', '#3b3b55', 'Hạt rất cứng'], GrT: ['Graphit tấm', '#2a2a2a', 'Phiến mềm, gây giòn'], GrC: ['Graphit cầu', '#1f1f1f', 'Viên tròn, ít gây giòn'],
  };
  const LOAI = {
    gang: 'Gang', 'gang-trang': 'Gang trắng', hadfield: 'Thép mangan Hadfield', 'thep-gio': 'Thép gió', 'inox-austenit': 'Inox austenit', 'inox-ferit': 'Inox ferit',
    'inox-mactenxit': 'Inox mactenxit', 'crom-chiu-nhiet': 'Thép crom chịu nhiệt', 'thep-thuong': 'Thép carbon và hợp kim thấp',
  };

  /* Công thức ẩn trong Lò tự do. thu(k, me) đúng thì mở huy hiệu. */
  const AN = [
    { id: 'gang-cau', ten: 'Gang cầu', goi: 'Cho gang nuốt một chút magie…', thu: (k) => !!k.gangCau },
    { id: 'hadfield', ten: 'Thép Hadfield', goi: 'Hơn một phần trăm carbon, thật nhiều mangan, rồi nhúng nước…', thu: (k) => k.loai === 'hadfield' && k.A >= 30 },
    { id: 'sieu-day', ten: 'Sợi dây 2.000 MPa', goi: 'Peclit mịn, kéo thật khéo tay…', thu: (k) => k.Rm >= 2000 && k.A >= 2.5 && !k.khuyetTat.length },
    { id: 'thep-xop', ten: 'Mềm như bún', goi: 'Hút sạch carbon rồi cho thép ngủ…', thu: (k) => k.loai === 'thep-thuong' && k.A >= 45 },
    { id: 'sat-khong-gi-tu', ten: 'Inox hút nam châm', goi: 'Nhiều crom mà quên niken…', thu: (k) => k.loai === 'inox-ferit' && k.chongGi >= 45 },
    { id: 'cung-thu-cap', ten: 'Càng hâm càng cứng', goi: 'Vonfram, molypden, 1.200 °C và ba lần ram…', thu: (k) => !!k.cungThuCap && k.HRC >= 64 },
  ];
  const CAP = [[0, 'Học việc lò rèn'], [5, 'Thợ nấu gang'], [10, 'Thợ luyện thép'], [16, 'Pháp sư hợp kim'], [22, 'Đại pháp sư nhiệt luyện'], [28, 'Phù thuỷ hợp kim']];

  /* Cảnh báo sớm ở mức Tập sự: [trạm, câu nhắc] */
  const NHAC_KT = {
    'nut-tam': [3, 'Kéo phôi nhanh quá, ruột còn lỏng dễ nứt. Vết nứt này nằm trong lòng thép, nhìn ngoài không thấy.'],
    'dom-hydro': [1, 'Thép còn nhiều hydro. Sản phẩm dày thì hydro không thoát kịp, dễ xé thép từ bên trong.'],
    'tap-chat': [1, 'Thép còn nhiều oxit do thổi quá lửa. Khuấy ở lò thùng cho oxit nổi lên xỉ.'],
  };

  /* Thợ cả mách nước: [núm, vì sao]. Giao diện ghép với kết quả MH.thoCa. */
  const THO_CA = {
    quang: ['Quặng sắt', 'Quặng phải cân với than cốc và đá vôi thì lò mới chạy êm.'],
    coc: ['Than luyện cốc', 'Than cốc giữ lửa và lấy oxy khỏi quặng.'], voi: ['Đá vôi', 'Đá vôi gom tạp chất và lưu huỳnh vào xỉ.'], pheNoi: ['Thép phế thả nồi', 'Gang lò cao thừa carbon, thép phế pha loãng bớt.'],
    phe: ['Thép phế làm nguội mẻ', 'Thép phế chỉnh nhiệt độ của lò thổi.'], thoiOxy: ['Lượng oxy', 'Oxy đốt carbon. Hãy lấy đúng nền carbon trước, thiếu thì thêm sau.'], dri: ['Sắt xốp', 'Sắt xốp sạch, pha loãng đồng và tạp chất của phế.'],
    tuyen: ['Loại lò', 'Mỗi tuyến lò cho một nền thép khác nhau.'], loaiPhe: ['Loại thép phế', 'Phế lẫn mang theo đồng, lưu huỳnh, phốt pho.'], lf: ['Thời gian khuấy lò thùng', 'Khuấy càng lâu lưu huỳnh càng ít, nhưng cũng tốn tiền.'],
    vd: ['Khử khí chân không', 'Chân không hút hydro ra, thép carbon thấp còn được hạ carbon thêm.'], aod: ['Lò AOD', 'Argon giúp carbon cháy mà crom ở lại.'], esr: ['Tinh luyện điện xỉ', 'Thỏi thép sạch hơn, carbide phân bố đều hơn.'],
    kieu_duc: ['Cách đúc', 'Khuôn quyết định kim loại nguội nhanh hay chậm.'], tocDo: ['Tốc độ đúc', 'Đúc nhanh quá thì ruột phôi nứt.'], chinh: ['Cách gia công nóng', 'Ép nóng làm chắc ruột và mịn hạt. Riêng gang thì đừng ép.'], giam: ['Mức ép', 'Ép đủ mạnh thì tổ chức đúc thô mới tan.'], Tkt: ['Nhiệt độ lúc ép xong', 'Nóng quá hạt to, nguội quá dễ rách.'],
    nguoi: ['Gia công nguội', 'Ép lúc nguội làm thép bền lên và mặt nhẵn.'], giamNguoi: ['Mức ép nguội', 'Ít thì chưa đủ bền, nhiều quá thì đứt.'], kieu: ['Cách nhiệt luyện', 'Cách làm nguội quyết định tổ chức của thép.'], truocNguoi: ['Thứ tự nhiệt luyện và ép nguội', 'Làm trước để thép dẻo mà ép, làm sau để trả lại độ mềm.'],
    T: ['Nhiệt độ nung', 'Phải đủ nóng để tổ chức cũ tan hết, mà đừng nóng tới mức hạt phình to.'], giu: ['Thời gian giữ nhiệt', 'Giữ đủ lâu cho nóng đều vào lõi.'], moiTruong: ['Môi trường nguội', 'Nguội nhanh thì cứng, nhanh quá thì nứt.'], phun: ['Lượng nước phun', 'Nước tạo lớp vỏ cứng ôm lõi dẻo.'], Tbe: ['Nhiệt độ bể chì', 'Bể đúng nhiệt cho peclit thật mịn.'],
    ram: ['Ram', 'Vừa tôi xong thép rất giòn, phải hâm lại.'], Tram: ['Nhiệt độ ram', 'Nói chung, ram nóng hơn thì mềm và dai hơn.'], Tram2: ['Nhiệt độ ram lò xo', 'Lò xo cần đàn hồi, ram nóng hơn dao.'], tRam: ['Thời gian ram', 'Ram lâu hơn thì mềm thêm một chút.'], soRam: ['Số lần ram', 'Mỗi lần ram lại làm dịu phần mactenxit mới sinh.'],
  };

  /* Câu hỏi "vì sao" sau mỗi đơn: hoi, chon (3), dung (vị trí), giai */
  const CAU_HOI = {
    'nap-ho-ga': ['Vì sao phải thả thêm thép phế vào gang lỏng trước khi đúc?', ['Để hạ bớt carbon', 'Để gang nóng hơn', 'Để gang dẻo như thép'], 0, 'Gang lò cao có hơn 4 % carbon, graphit nhiều quá làm gang yếu. Thép phế ít carbon nên pha loãng bớt.'],
    'thep-cay': ['Phun nước xong, ai hâm nóng lại lớp vỏ cứng của thanh thép?', ['Chính cái lõi còn nóng', 'Một lò ram đặt riêng', 'Không ai, vỏ vẫn giòn'], 0, 'Lõi còn đỏ truyền nhiệt ra ngoài, vỏ tự được ram. Không tốn thêm lò, cũng không tốn hợp kim.'],
    'truc-may': ['Crom và molypden giúp trục máy ở điểm nào là chính?', ['Tôi cứng được sâu vào lõi', 'Làm trục nhẹ hơn', 'Thay cho việc ram'], 0, 'Độ cứng mactenxit chủ yếu do carbon. Crom và molypden giúp lõi nguội chậm mà vẫn ra mactenxit.'],
    'ton-xe': ['Bẻ cọng kẽm qua lại vài lần thấy nó cứng lên. Làm sao cho mềm lại?', ['Nung vừa phải rồi giữ một lúc', 'Nhúng nước đá', 'Bẻ tiếp cho quen'], 0, 'Đó là biến cứng. Nung đủ nóng thì hạt mới mọc lên, gọi là kết tinh lại, kim loại mềm trở lại.'],
    'day-cap': ['Vì sao phải tôi chì trước khi kéo dây?', ['Để có peclit mịn, vừa bền vừa chịu kéo', 'Để dây bớt nặng', 'Để dây không gỉ'], 0, 'Peclit mịn gồm các lớp rất mỏng. Khi kéo, các lớp xếp dọc theo dây và mỏng thêm nên dây bền vọt lên.'],
    'dao-lo-xo': ['Dao và lò xo ở đơn này khác nhau vì đâu?', ['Nhiệt độ ram', 'Thành phần thép', 'Loại lò nấu'], 0, 'Cùng một mẻ thép, cùng tôi dầu. Dao ram thấp nên cứng, lò xo ram nóng hơn nên đàn hồi và dai.'],
    'ong-dau': ['Cách nào làm thép vừa bền hơn vừa dai hơn?', ['Làm hạt thép mịn đi', 'Thêm thật nhiều carbon', 'Tôi rồi không ram'], 0, 'Carbon và tôi làm thép bền lên nhưng giòn đi. Hạt mịn chặn vết nứt lan, nên được cả hai.'],
    'bon-inox': ['Vì sao không dùng hạt từ để tìm nứt trên inox 304?', ['Inox 304 gần như không nhiễm từ', 'Bột từ làm gỉ inox', 'Inox không bao giờ nứt'], 0, 'Hạt từ cần vật liệu sắt từ. Inox 304 là austenit nên dùng thẩm thấu cho nứt hở bề mặt.'],
    'mui-khoan': ['Thép gió ram ở khoảng 550 °C lại cứng thêm. Vì sao?', ['Carbide rất mịn mọc ra khắp nơi', 'Thép bị cháy một lớp', 'Carbon bay mất'], 0, 'Đó là cứng thứ cấp: carbide của vanadi, molypden, vonfram tiết ra, và austenit dư cũng chuyển biến khi nguội.'],
    'ong-hoi': ['Đo độ cứng ống P91 ngoài nhà máy thấy cao hẳn so với 250 HV. Nên nghĩ tới điều gì trước?', ['Có thể ram chưa tới', 'Ống càng cứng càng tốt', 'Ống bị mòn'], 0, 'Cứng quá thường là dấu hiệu ram thiếu, ống dễ nứt. Mềm quá lại đáng lo về bền nóng. Cả hai đều cần xem lại hồ sơ nhiệt luyện.'],
  };

  const DL = { NHAC_KT, THO_CA, CAU_HOI, DON, LOI, KHUYET_TAT, LO, NT, CONG_DOAN, PHA, LOAI, AN, CAP, me0, GHI_CHU: 'Minh hoạ khái niệm, không phải mô hình tính toán kỹ thuật.' };
  goc.DL = DL;
  if (typeof module !== 'undefined') module.exports = DL;
})(typeof window !== 'undefined' ? window : globalThis);
