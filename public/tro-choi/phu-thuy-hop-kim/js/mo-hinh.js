/* Phù Thuỷ Hợp Kim · mô hình luyện kim (không đụng giao diện, chạy được trong Node).
   Nguồn hệ số: docs/SOURCES.md, mục "Trò chơi Phù Thuỷ Hợp Kim".
   Dấu [QT] = quy tắc định tính của trò chơi, chỉ đúng chiều thay đổi, không phải số tra cứu. */
(function (goc) {
  'use strict';
  const kep = (x, a, b) => Math.max(a, Math.min(b, x));
  const lg = Math.log10;
  // Nội suy tuyến tính theo bảng [[x,y],…] có x tăng dần
  function noiSuy(bang, x) {
    if (x <= bang[0][0]) return bang[0][1];
    for (let i = 1; i < bang.length; i++) if (x <= bang[i][0]) {
      const [a, ya] = bang[i - 1], [b, yb] = bang[i];
      return ya + (yb - ya) * (x - a) / (b - a);
    }
    return bang[bang.length - 1][1];
  }

  /* ---------- 1. NẤU ---------- */
  const TUYEN = {
    'bf': { ten: 'Lò cao', gia: 60 },
    'bf-bof': { ten: 'Lò cao → lò thổi oxy', gia: 100 },
    'eaf': { ten: 'Lò điện hồ quang', gia: 105 },
    'if': { ten: 'Lò cảm ứng', gia: 90 },
  };

  // quang, coc, voi: % so với mức chuẩn (100 = mức worldsteel cho mỗi tấn thép tuyến lò cao – lò thổi)
  function nau(n, ghi) {
    const r = { C: 0.1, Si: 0.02, Mn: 0.1, S: 0.03, P: 0.02, Cu: 0.02, T: 1640, oxit: 0, gang: null };
    const coLoCao = n.tuyen === 'bf' || n.tuyen === 'bf-bof';
    if (coLoCao) {
      const tiCoc = n.coc / n.quang, tiVoi = n.voi / n.quang;
      const T = 1480 + kep((tiCoc - 1) * 350, -230, 90);          // [QT]
      const g = { T, C: kep(4.3 + (T - 1480) / 400, 3.6, 4.6), Si: kep(0.5 + (T - 1480) / 200, 0.15, 1), Mn: 0.4, P: 0.1 };
      g.S = kep(0.035 * Math.pow(1 / Math.max(tiVoi, 0.3), 1.4) * (1480 / T), 0.015, 0.15); // [QT]
      r.gang = g;
      if (T < 1400) ghi('lo-cao-lanh');
      if (tiVoi < 0.7) ghi('xi-dac');
      if (tiVoi > 1.4) ghi('xi-nhieu');
      if (tiCoc > 1.3) ghi('ton-coc');
      r.S = g.S; r.P = g.P;
      if (n.tuyen === 'bf') {                                     // gang lỏng + thép phế hạ carbon tại xưởng đúc
        const p = kep(n.pheNoi || 0, 0, 40) / 100;
        r.C = g.C * (1 - p) + 0.15 * p; r.Si = g.Si * (1 - p) + 0.2 * p; r.Mn = 0.4 * (1 - p) + 0.6 * p;
        r.T = T - 60 * p;
        return r;
      }
      const x = kep(n.thoiOxy, 0, 100);
      r.C = duongCarbon(g.C, x);
      r.Si = g.Si * Math.max(0.02, 1 - x / 25);                   // silic cháy trước
      r.Mn = 0.4 * Math.max(0.25, 1 - x / 60);
      r.P = kep(0.1 * (1 - x / 100) + 0.012, 0.012, 0.1);
      r.S = g.S * 0.8;
      r.T = 1350 + 3.6 * x - (n.phe - 20) * 7;                    // [QT] thép phế làm nguội mẻ
      r.oxit = Math.max(0, (x - 94) / 6);
      if (x > 96) ghi('thoi-qua');
      if (r.C > 2.1) ghi('chua-thanh-thep');
    } else {
      const lan = n.loaiPhe === 'lan', dri = kep(n.dri || 0, 0, 70) / 100;
      r.Cu = (lan ? 0.38 : 0.1) * (1 - dri) + 0.01;
      r.S = (lan ? 0.05 : 0.03) * (1 - 0.6 * dri);
      r.P = (lan ? 0.045 : 0.025) * (1 - 0.3 * dri);
      if (n.tuyen === 'eaf') {
        const x = kep(n.thoiOxy, 0, 100);
        r.C = Math.max(0.04, 0.55 * Math.pow(1 - x / 105, 1.3));
        r.P *= 1 - 0.55 * x / 100;
        r.oxit = Math.max(0, (x - 90) / 10) * 0.8;
        if (x > 96) ghi('thoi-qua');
      } else { r.C = 0.2; r.Mn = 0.4; }                           // lò cảm ứng: chỉ nấu chảy, không khử được tạp
    }
    if (r.T < 1600) ghi('thep-nguoi');
    if (r.T > 1720) ghi('thep-qua-nong');
    return r;
  }
  // Carbon giảm gần như thẳng theo lượng oxy, cuối mẻ chậm dần [QT]
  function duongCarbon(C0, x) {
    const x1 = 82, C1 = 0.35;
    if (x <= x1) return C0 + (C1 - C0) * x / x1;
    return Math.max(0.03, C1 * Math.exp(-(x - x1) / 6.5));
  }

  /* ---------- 2–3. TINH LUYỆN + PHA HỢP KIM ---------- */
  const GIA_HK = { C: 1, Si: 4, Mn: 4, Cr: 6, Ni: 32, Mo: 55, V: 60, Nb: 80, Ti: 20, W: 40, Mg: 200 };
  function tinhLuyen(r, t, hk, ghi) {
    const tp = { C: r.C, Si: r.Si, Mn: r.Mn, S: r.S, P: r.P, Cu: r.Cu, Cr: 0, Ni: 0, Mo: 0, V: 0, Nb: 0, Ti: 0, W: 0, Mg: 0 };
    let H = 5, N = 70, oxit = r.oxit, sach = 0;
    for (const k in hk) if (k in tp) tp[k] += Math.max(0, hk[k] || 0);
    if (t.lf > 0) { tp.S = Math.max(0.001, tp.S * Math.exp(-t.lf / 16)); oxit *= Math.exp(-t.lf / 25); sach += 0.3; }
    if (t.vd) {
      H = 1.5; N = 40; oxit *= 0.6; sach += 0.2;
      if (tp.C < 0.08 && tp.Cr < 3) tp.C = Math.max(0.003, tp.C * 0.15); // hút chân không kéo carbon xuống rất thấp
    }
    if (t.aod) { tp.C = Math.min(tp.C, 0.03 + (hk.C || 0)); tp.S = Math.max(0.002, tp.S * 0.3); tp.Cr *= 0.97; H = 3; N = 45; }
    else if (tp.Cr >= 10.5 && tp.C < 0.25) { tp.C = 0.25; ghi('khong-aod'); }  // [QT] thổi oxy thường thì crom cháy trước
    if (t.esr) { oxit *= 0.1; tp.S = Math.max(0.001, tp.S * 0.4); sach += 0.5; }
    if (tp.Mg > 0.015 && tp.S > 0.02) ghi('mg-bi-s-an');
    return { tp, H, N, oxit, sach: Math.min(1, sach) };
  }

  /* ---------- 4. PHÂN LOẠI VẬT LIỆU ---------- */
  function phanLoai(tp) {
    const Creq = tp.Cr + tp.Mo + 1.5 * tp.Si + 0.5 * tp.Nb, Nieq = tp.Ni + 30 * tp.C + 0.5 * tp.Mn;
    if (tp.C >= 2.1) return tp.Cr > 10 ? 'gang-trang' : 'gang';
    if (tp.Mn >= 9 && tp.C >= 0.8) return 'hadfield';
    if (tp.W + 2 * tp.Mo >= 10 && tp.C >= 0.65 && tp.Cr >= 3) return 'thep-gio';
    if (tp.Cr >= 10.5) {
      // Phải có đủ niken hoặc mangan; carbon một mình không giữ được austenit (thép dao 13Cr, 440C là mactenxit)
      if (tp.Ni + 0.5 * tp.Mn >= 5 && Nieq >= 22.8 - 0.82 * Creq && Nieq >= 1.1 * Creq - 13) return 'inox-austenit';
      return Nieq > 0.55 * Creq - 4.5 ? 'inox-mactenxit' : 'inox-ferit';
    }
    if (tp.Cr >= 6) return 'crom-chiu-nhiet';
    return 'thep-thuong';
  }

  /* ---------- 5. TỐC ĐỘ NGUỘI ---------- */
  const H_NGUOI = { nuoc: 5000, dau: 1200, 'khi-nen': 130, khi: 50 };
  // Tốc độ nguội ở lõi (°C/s) quanh 700 °C; d tính bằng mm. Gộp truyền nhiệt bề mặt và dẫn nhiệt trong thép.
  function tocDoNguoi(moiTruong, d) {
    if (moiTruong === 'lo') return 0.012;
    const R = d / 2000, rc = 5.07e6;
    return 680 / (rc * (R / 2) / H_NGUOI[moiTruong] + rc * R * R / (5.78 * 30));
  }

  /* ---------- 6. TỔ CHỨC VÀ ĐỘ CỨNG THÉP HỢP KIM THẤP (Blondeau – Maynier, theo sổ tay Gorni) ---------- */
  function Ms(tp) { return 539 - 423 * tp.C - 30.4 * tp.Mn - 12.1 * tp.Cr - 17.7 * tp.Ni - 7.5 * tp.Mo; } // Andrews 1965
  function Ac3(tp) { return 910 - 203 * Math.sqrt(tp.C) - 15.2 * tp.Ni + 44.7 * tp.Si + 104 * tp.V + 31.5 * tp.Mo + 13.1 * tp.W - 30 * tp.Mn - 11 * tp.Cr; }
  function Ac1(tp) { return 723 - 10.7 * tp.Mn - 16.9 * tp.Ni + 29.1 * tp.Si + 16.9 * tp.Cr + 6.4 * tp.W; }
  const nung = (tp) => Math.max(Ac3(tp), Ac1(tp) + 20);
  function PA(T, gio, tp) {
    const dH = tp.Mo >= 0.04 ? 418000 : 240000, K = T + 273;
    return 1 / (1 / K - 19.14 * lg(kep(gio, 0.05, 1)) / dH) - 273;
  }
  function lgV(tp, pa) {
    const { C, Mn, Ni, Cr, Mo } = tp;
    const v = {
      M: 9.81 - (4.62 * C + 1.05 * Mn + 0.54 * Ni + 0.5 * Cr + 0.66 * Mo + 0.00183 * pa),
      M90: 8.76 - (4.04 * C + 0.96 * Mn + 0.58 * Cr + 0.97 * Mo + 0.49 * Ni + 0.001 * pa),
      M50: 8.5 - (4.13 * C + 0.86 * Mn + 0.41 * Cr + 0.94 * Mo + 0.57 * Ni + 0.0012 * pa),
      B: 10.17 - (3.8 * C + 1.07 * Mn + 0.7 * Ni + 0.57 * Cr + 1.58 * Mo + 0.0032 * pa),
      B50: 8.74 - (2.23 * C + 0.86 * Mn + 0.59 * Cr + 1.6 * Mo + 0.56 * Ni + 0.0032 * pa),
      FP90: 7.51 - (1.38 * C + 0.35 * Mn + 0.11 * Cr + 2.31 * Mo + 0.93 * Ni + 0.0033 * pa),
      FP: 6.36 - (0.43 * C + 0.49 * Mn + 0.78 * Ni + 0.27 * Cr + 0.38 * Mo + 2 * Math.sqrt(Mo) + 0.0019 * pa),
    };
    // Giữ thứ tự tăng dần để nội suy (công thức hồi quy có thể chéo nhau ở thép ít hợp kim)
    v.M90 = Math.min(v.M90, v.M - 0.05); v.M50 = Math.min(v.M50, v.M90 - 0.1);
    v.M0 = Math.min(v.B, v.M50 - 0.15);
    v.F0 = Math.min(v.B, v.M90 - 0.05); v.B50 = Math.min(v.B50, v.F0 - 0.15); v.FP90 = Math.min(v.FP90, v.B50 - 0.15); v.FP = Math.min(v.FP, v.FP90 - 0.1);
    return v;
  }
  // Tỉ lệ pha theo tốc độ nguội v (°C/s)
  function pha(tp, v, T, gio) {
    const c = { ...tp, C: Math.min(tp.C, 0.65) };                 // ngoài 0,5 %C là ngoại suy
    const l = lg(v * 3600), g = lgV(c, PA(T, gio, tp));
    let M = noiSuy([[g.M0, 0], [g.M50, 0.5], [g.M90, 0.9], [g.M, 1]], l);
    let FP = noiSuy([[g.FP, 1], [g.FP90, 0.9], [g.B50, 0.5], [g.F0, 0]], l);
    if (M + FP > 1) FP = 1 - M;
    return { M, B: Math.max(0, 1 - M - FP), FP, lgV: g };
  }
  function doCung(tp, v) {
    const { C, Si, Mn, Ni, Cr, Mo, V } = tp, l = lg(v * 3600);
    return {
      M: Math.min(870, 127 + 949 * C + 27 * Si + 11 * Mn + 8 * Ni + 16 * Cr + 21 * l),
      B: kep(-323 + 185 * C + 330 * Si + 153 * Mn + 65 * Ni + 144 * Cr + 191 * Mo + (89 + 53 * C - 55 * Si - 22 * Mn - 10 * Ni - 20 * Cr - 33 * Mo) * l, 180, 420),
      FP: kep(42 + 223 * C + Si * Math.max(15, 53 - 19 * l) + 30 * Mn + 12.6 * Ni + 7 * Cr + 19 * Mo + (10 + 4 * Ni + 8 * Cr + 130 * V) * l, 70, 380),   // silic làm cứng ferit, không để phép ngoại suy ra số âm
    };
  }
  /* Ram: thông số Hollomon–Jaffe P = T(20 + lg t)/1000. Phần độ cứng còn lại hiệu chỉnh theo số đo
     thép 4140 (300–600 °C, 4 h: 51,2 / 44 / 38 / 32,3 HRC) và 5160 (177–232 °C, 2 × 1 h: 60 / 57,3 HRC). */
  const HJ = (T, h) => (T + 273) * (20 + lg(Math.max(h, 0.1))) / 1000;
  const RAM = [[7, 0.97], [9.1, 0.83], [10.25, 0.76], [11.8, 0.71], [13.86, 0.512], [15.92, 0.376], [17.98, 0.263], [20, 0.15], [22, 0.05]];
  function sauRam(HV0, tp, T, h) {
    const chong = Math.min(1, 0.6 * tp.Cr + 2 * tp.Mo + 5 * tp.V);  // [QT] Cr, Mo, V giữ độ cứng khi ram
    return 200 + (HV0 - 200) * noiSuy(RAM, HJ(T, h) + 0.6 * (1 - chong));
  }
  // Quy đổi độ cứng (bảng cho thép không hợp kim và hợp kim thấp)
  const HV_RM = [[60, 240], [75, 285], [100, 340], [160, 510], [188, 600], [213, 675], [238, 760], [260, 825], [294, 930], [327, 1025], [372, 1180], [412, 1340], [458, 1530], [498, 1695], [544, 1880], [595, 2075], [900, 2900]];
  const HV_HRC = [[160, 0], [196, 10], [238, 20], [286, 28], [336, 34], [392, 40], [446, 45], [513, 50], [595, 55], [697, 60], [746, 62], [800, 64], [865, 66], [900, 67]];
  const rm = (hv) => noiSuy(HV_RM, hv), hrc = (hv) => noiSuy(HV_HRC, hv);
  const hvTuRm = (r) => noiSuy(HV_RM.map(([a, b]) => [b, a]), r);
  const hvTuHrc = (h) => noiSuy(HV_HRC.map(([a, b]) => [b, a]), h);

  /* ---------- 7. CẢ MẺ ---------- */
  function tinh(me, sp) {
    const loi = [];
    const ghi = (ma) => { if (!loi.includes(ma)) loi.push(ma); };
    const d = sp.d;
    const n = nau(me.nau, ghi);
    const tl = tinhLuyen(n, me.tinh, me.hk, ghi), tp = tl.tp;
    const loai = phanLoai(tp);
    if (tp.Cr + tp.Ni + tp.Mo + tp.W + tp.Mn + tp.V + tp.Si > 45) ghi('qua-hop-kim');
    const gc = me.gc, nl = me.nl;
    const k = { nau: n, tp, H: tl.H, N: tl.N, loai, loi, Ms: Math.round(Ms(tp)), Ac3: Math.round(nung(tp)), Ac1: Math.round(Ac1(tp)) };

    /* Đúc */
    const kt = [];                                                 // khuyết tật thật: {ma, viTri, tu}
    if (me.duc.kieu === 'lien-tuc') {
      if (me.duc.tocDo > 3.5 || (n.T > 1720)) kt.push({ ma: 'nut-tam', viTri: 'trong' });
      if (loai === 'gang') ghi('gang-duc-lien-tuc');
    }
    if (me.duc.kieu === 'khuon-cat' && loai !== 'gang') ghi('duc-khuon-thep');
    if (tl.H > 2.5 && sp.dayHydro) kt.push({ ma: 'dom-hydro', viTri: 'trong' });
    if (tl.oxit > 0.5) kt.push({ ma: 'tap-chat', viTri: 'trong' });

    /* Gia công nóng */
    let hat = 22, daCan = gc.chinh !== 'khong';                     // cỡ hạt ferit µm [QT]
    const vi = Math.min(1, tp.Nb / 0.04 + tp.Ti / 0.03 + tp.V / 0.1);
    if (daCan) {
      if (loai === 'gang' || loai === 'gang-trang') { ghi('can-gang'); kt.push({ ma: 'vo-gang', viTri: 'be-mat' }); }
      if (tp.S > 0.05 || tp.Mn / Math.max(tp.S, 0.001) < 8) { ghi('gion-nong'); kt.push({ ma: 'rach-nong', viTri: 'be-mat' }); }
      if (tp.Cu > 0.32) { ghi('dong-gay-nut'); kt.push({ ma: 'nut-chan-chim', viTri: 'be-mat' }); }
      if (gc.Tkt > 1150) ghi('qua-nhiet');
      if (gc.Tkt < 780 && gc.chinh !== 'can-ks') { ghi('can-nguoi-qua'); kt.push({ ma: 'rach-nong', viTri: 'be-mat' }); }
      hat = 14 + 0.045 * Math.max(0, gc.Tkt - 850) - 0.06 * (gc.giam - 60);
      if (gc.chinh === 'can-ks') {
        if (gc.Tkt <= 880 && gc.Tkt >= 760 && gc.giam >= 60) hat = 13 - 8 * vi; else hat -= 2 * vi;
      } else hat -= 3 * vi;
      if (gc.giam < 40 && (gc.chinh === 'ren' || gc.chinh === 'can-nong')) ghi('bien-dang-it');
    } else if (loai !== 'gang') hat = 60;
    hat = kep(hat, 4, 120);

    const tinhTiep = { gang, 'gang-trang': gang, 'inox-austenit': inox, 'inox-ferit': inoxKhac, 'inox-mactenxit': crom, 'crom-chiu-nhiet': crom, hadfield, 'thep-gio': thepGio, 'thep-thuong': thep }[loai];
    const c = { pha: {}, HV: 150, Rm: 0, Re: 0, A: 0, KV: 0, chongGi: 0, benNong: 0 };
    tinhTiep();

    /* Hệ số sạch: lưu huỳnh, phốt pho, tạp chất kéo độ dai xuống [QT] */
    const heSach = kep(1.18 - 9 * tp.S - 6 * Math.max(0, tp.P - 0.015) - 0.25 * tl.oxit + 0.1 * tl.sach, 0.35, 1.3);
    c.KV = Math.min(280, c.KV * heSach);
    if (tp.P > 0.05 && loai !== 'gang') ghi('gion-nguoi');
    for (const x of kt) if (x.viTri === 'be-mat' || x.ma === 'nut-toi') c.KV *= 0.7;

    /* Khả năng hàn: carbon tương đương IIW */
    c.CEV = tp.C + tp.Mn / 6 + (tp.Cr + tp.Mo + tp.V) / 5 + (tp.Ni + tp.Cu) / 15;

    /* Giá: đơn vị "xu", tương đối, hư cấu */
    let gia = TUYEN[me.nau.tuyen].gia;
    if (me.nau.tuyen.startsWith('bf')) gia += 0.25 * (me.nau.coc - 100) + 0.12 * (me.nau.voi - 100);
    else gia += (me.nau.loaiPhe === 'lan' ? 0 : 12) + 0.25 * (me.nau.dri || 0);
    for (const e in me.hk) gia += (GIA_HK[e] || 0) * Math.max(0, me.hk[e] || 0);
    gia += me.tinh.lf * 0.25 + (me.tinh.vd ? 12 : 0) + (me.tinh.aod ? 25 : 0) + (me.tinh.esr ? 70 : 0);
    gia += { 'lien-tuc': 0, thoi: 10, 'khuon-cat': 12 }[me.duc.kieu];
    gia += { khong: 0, 'can-nong': 8, 'can-ks': 14, ren: 18, 'ep-dun': 22 }[gc.chinh];
    if (gc.nguoi !== 'khong') gia += 10;
    gia += { khong: 0, qtb: 2, u: 10, 'u-ktl': 8, 'thuong-hoa': 7, 'toi-ram': 14, patent: 10, 'hoa-tan': 10 }[nl.kieu];
    if ((nl.kieu === 'toi-ram' || nl.kieu === 'thuong-hoa') && nl.ram) gia += 5 * (nl.soRam || 1);
    if (nl.moiTruong === 'dau' && nl.kieu === 'toi-ram') gia += 3;

    Object.assign(k, {
      pha: c.pha, HV: Math.round(c.HV), HRC: Math.round(hrc(c.HV) * 10) / 10, Rm: Math.round(Math.min(3000, c.Rm)), Re: Math.round(Math.min(2800, c.Re)), A: Math.round(Math.max(0, c.A) * 10) / 10,
      KV: Math.round(Math.max(1, c.KV)), chongGi: Math.round(kep(c.chongGi, 0, 100)), benNong: Math.round(kep(c.benNong, 0, 100)),
      CEV: Math.round(c.CEV * 100) / 100, Ni: Math.round(tp.Ni * 100) / 100, gia: Math.round(gia), hat: Math.round(hat), khuyetTat: kt, C: Math.round(tp.C * 1000) / 1000, S: Math.round(tp.S * 10000) / 10000, vNguoi: c.v || null,
      cungNong: Math.round(kep(c.cungNong || 0, 0, 100)),
    });
    return k;

    /* ===== các nhóm vật liệu ===== */
    function gang() {
      const Sc = tp.C / (4.26 - (tp.Si + tp.P) / 3);
      const nhanh = me.duc.kieu !== 'khuon-cat';
      if (tp.Si < 1.1 || nhanh || loai === 'gang-trang') {          // nguội nhanh hoặc ít silic: carbon thành xementit
        c.pha = { Xe: 0.6, P: 0.4 }; c.HV = 520; c.Rm = 180; c.Re = 180; c.A = 0; c.KV = 2; ghi('gang-trang'); return;
      }
      if (tp.Mg >= 0.03 && tp.Mg <= 0.07 && tp.S <= 0.02) {         // graphit cầu
        c.pha = { GrC: 0.12, F: 0.45, P: 0.43 }; c.HV = 190; c.Rm = 520; c.Re = 340; c.A = 8; c.KV = 14; k.gangCau = true; return;
      }
      if (tp.Mg > 0.07) ghi('mg-qua');
      c.Rm = kep(1000 - 800 * Sc, 60, 400) * (d > 60 ? 0.85 : 1);  // quan hệ kinh nghiệm độ bền – độ bão hoà
      c.Re = c.Rm; c.HV = 110 + 0.4 * c.Rm; c.A = 0.4; c.KV = 4;
      c.pha = { GrT: 0.12, P: 0.75, F: 0.13 };
      if (Sc > 1.08) ghi('gang-qua-carbon');
    }
    function thep() {
      const coNung = ['u', 'thuong-hoa', 'toi-ram', 'patent', 'hoa-tan'].includes(nl.kieu);
      const Tn = nung(tp), gio = (nl.giu || 30) / 60;
      let mt = 'khi', T = 900, v;
      if (nl.kieu === 'u') mt = 'lo'; else if (nl.kieu === 'toi-ram' || nl.kieu === 'hoa-tan') mt = nl.moiTruong;
      if (coNung) {
        T = nl.T;
        if (T > Math.max(950, Tn + 110) && !(vi > 0.8 && T < 1100)) { ghi('qua-nhiet'); hat = Math.min(120, hat + (T - Tn - 90) * 0.35); }
        else hat = Math.max(8, Math.min(hat, 13));
        if (nl.T > 1300) ghi('chay-thep');
      }
      v = nl.kieu === 'khong' || nl.kieu === 'qtb' || nl.kieu === 'u-ktl' ? (d <= 6 && gc.nguoi !== 'keo' ? 0.03 : tocDoNguoi('khi', d)) : tocDoNguoi(mt, d);
      if (nl.kieu === 'patent') v = 25;
      c.v = v;
      let p;
      if (coNung && nl.kieu !== 'patent' && T < Tn - 5) {           // chưa đủ nóng: còn ferit cũ
        const day = kep((T - k.Ac1) / Math.max(20, Tn - k.Ac1), 0, 1);
        const q = pha(tp, v, Math.max(T, 760), gio);
        p = { M: q.M * day, B: q.B * day, FP: 1 - (q.M + q.B) * day, lgV: q.lgV };
        ghi('nung-thieu');
      } else p = pha(tp, v, kep(T, 780, 1150), gio);
      if (nl.kieu === 'patent') {                                   // tôi chì: giữ ở nhiệt độ bể để ra peclit thật mịn
        if (T < Tn - 5) ghi('nung-thieu');
        const b = nl.Tbe;
        p = b < 480 ? { M: 0, B: 1, FP: 0, lgV: p.lgV } : { M: 0, B: 0, FP: 1, lgV: p.lgV };
        if (b < 480) ghi('be-chi-nguoi');
      }
      k.lgV = p.lgV;
      const h = doCung(tp, v);
      let HVfp = h.FP, coRam = false;
      if (nl.kieu === 'patent') HVfp = (b => b < 480 ? h.B : 90 + 300 * tp.C + 40 * tp.Cr + (600 - kep(b, 520, 600)) * 0.35)(nl.Tbe);
      let HVm = h.M, HVb = h.B;
      if ((nl.kieu === 'toi-ram' || nl.kieu === 'thuong-hoa') && nl.ram) {
        coRam = true;
        if (nl.Tram > k.Ac1) { ghi('ram-qua-ac1'); HVm = HVb = h.FP; }
        else {
          const gioRam = nl.tRam * (nl.soRam || 1);
          HVm = sauRam(h.M, tp, nl.Tram, gioRam);
          HVb = Math.min(h.B, sauRam(h.B + 60, tp, nl.Tram, gioRam));
        }
      }
      /* Nứt khi tôi: nước + nhiều carbon, hợp kim [QT] */
      if (nl.kieu === 'toi-ram' && p.M > 0.3) {
        const nguyCo = tp.C + tp.Mn / 6 + tp.Cr / 6 + tp.Mo / 5;
        if ((mt === 'nuoc' && nguyCo > 0.62) || (mt === 'dau' && nguyCo > 1.45)) { ghi('nut-toi'); kt.push({ ma: 'nut-toi', viTri: 'be-mat' }); }
        if (!nl.ram) ghi('quen-ram');
      }
      if (nl.kieu === 'toi-ram' && p.M < 0.5) ghi(tp.C < 0.22 ? 'it-carbon-khong-toi' : 'toi-khong-thau');
      let HV = p.M * HVm + p.B * HVb + p.FP * HVfp;
      let Rm = rm(HV);
      /* Hạt mịn: 17,4·d^(-1/2) (Gladman – Pickering), so với hạt 20 µm; tiết pha vi hợp kim [QT] */
      const tangHat = 17.4 * (Math.pow(hat / 1000, -0.5) - Math.pow(0.02, -0.5)) * p.FP;
      const tietPha = 85 * vi * (p.FP + 0.3 * p.B) * (gc.chinh === 'can-ks' || gc.chinh === 'can-nong' ? 1 : 0.5);
      let tiRe = p.FP * (0.60 + 0.08 * (tp.C < 0.12)) + p.B * 0.72 + p.M * (coRam ? (nl.Tram >= 450 ? 0.89 : 0.84) : 0.7);
      let Re = Rm * tiRe + tangHat + tietPha; Rm += 0.55 * tangHat + 0.8 * tietPha;
      let A = p.FP * Math.max(6, 48 - 0.046 * Rm) + p.B * 14 + p.M * (coRam ? 15 * Math.pow(1000 / Math.max(500, Rm), 0.8) : 3);
      let KV = p.FP * 180 * Math.exp(-3.9 * tp.C) * Math.pow(20 / hat, 0.45) + p.B * 45 + p.M * (coRam ? kep(70 * Math.pow(1000 / Rm, 2), 6, 190) : 12 * Math.min(1.5, 0.4 / Math.max(0.1, tp.C)));
      if (hat > 13 && coNung) KV *= 1 - (p.M + p.B) * (1 - Math.pow(13 / hat, 0.45));   // [QT] quá nhiệt: hạt thô, thép tôi cũng kém dai
      if (coRam && p.M > 0.4 && nl.Tram >= 250 && nl.Tram <= 400 && tp.Si < 1.2) { KV *= 0.55; ghi('gion-ram'); }
      if (nl.kieu === 'patent' && p.FP === 1) { A = 12; KV = 15; Re = Rm * 0.7; }
      if (tp.Mn > 2.2) KV *= 0.6;

      /* Tôi mặt tự ram (QTB): vỏ mactenxit ram, lõi ferit – peclit */
      c.pha = { F: 0, P: 0, B: p.B, M: coRam ? 0 : p.M, Mr: coRam ? p.M : 0 };
      let fp = p.FP;
      if (nl.kieu === 'qtb') {
        const vo = kep(nl.phun / 100 * 0.42, 0, 0.42);
        const HVvo = kep(180 + 420 * tp.C + 25 * tp.Mn, 200, 330);
        HV = vo * HVvo + (1 - vo) * HV;
        Re = vo * rm(HVvo) * 0.9 + (1 - vo) * Re; Rm = vo * rm(HVvo) + (1 - vo) * Rm; A -= 14 * vo;
        if (nl.phun > 85) { ghi('phun-qua'); A -= 6; KV *= 0.7; }
        c.pha.Mr = vo; fp *= 1 - vo; c.pha.B *= 1 - vo; c.pha.M *= 1 - vo; k.vo = vo;
      }
      if (nl.kieu !== 'qtb') HV = hvTuRm(Rm);
      const P0 = kep((tp.C - 0.02) / 0.75, 0, 1); c.pha.P = fp * P0; c.pha.F = fp * (1 - P0);
      Object.assign(c, { HV, Rm, Re, A, KV, chongGi: 4 + 2 * Math.min(4, tp.Cr) });
      c.benNong = kep(10 + 12 * tp.Cr + 25 * tp.Mo + 60 * tp.V, 0, 60);

      /* Gia công nguội */
      if (gc.nguoi !== 'khong' && gc.giamNguoi > 0) lamNguoi();
      function lamNguoi() {
        const e = -Math.log(1 - kep(gc.giamNguoi, 0, 97) / 100);
        const sauCung = nl.kieu !== 'khong' && nl.kieu !== 'qtb' && !nl.truocNguoi;   // nhiệt luyện sau khi gia công nguội
        if (p.M > 0.4 && !sauCung) { ghi('gay-khi-keo'); kt.push({ ma: 'dut-day', viTri: 'be-mat' }); c.A = 0; c.KV = 2; return; }
        const beo = tp.C >= 0.6 && nl.kieu === 'patent' && nl.truocNguoi && p.FP === 1;
        const gioiHan = beo ? 2.9 : tp.C >= 0.6 ? 1.0 : tp.C > 0.15 ? 1.4 : 2.2;
        if (e > gioiHan) { ghi('gay-khi-keo'); kt.push({ ma: 'dut-day', viTri: 'be-mat' }); }
        k.eNguoi = e;
        if (sauCung) {
          if (nl.kieu === 'u-ktl') {
            if (nl.T < 580) { ghi('u-chua-ket-tinh'); cung(0.75); }
            else if (nl.T > k.Ac1 + 40) { ghi('u-hat-tho'); hat = 45; c.KV *= 0.7; c.A *= 0.9; c.Rm *= 0.95; k.nhan = 'da-cam'; }
            else { hat = kep(24 - 5 * e, 10, 24); c.A = Math.min(48, c.A * 1.08 + 100 * Math.max(0, 0.02 - tp.C)); c.Re *= 0.86; c.Rm *= 0.98; c.HV = hvTuRm(c.Rm); }
          }
          return;                                                   // các kiểu nung lại khác xoá hết biến cứng
        }
        cung(1);
        function cung(f) {
          if (beo) { const s = Math.exp(f * e / 4); c.Rm *= s; c.Re = c.Rm * 0.88; c.A = Math.max(2.5, 11 - 3.2 * e); }  // tăng bền theo exp(ε/4) cho peclit
          else { const t = f * 400 * Math.sqrt(e); c.Re += t; c.Rm = Math.max(c.Rm + 0.62 * t, c.Re * 1.03); c.A = Math.max(1.5, c.A * Math.exp(-2.2 * f * e)); }
          c.KV *= Math.exp(-0.5 * e); c.HV = hvTuRm(c.Rm);
        }
      }
      if (nl.kieu === 'u-ktl' && gc.nguoi === 'khong') ghi('u-ktl-thua');
    }
    function inox() {
      const hoaTan = (nl.kieu === 'hoa-tan' || nl.kieu === 'toi-ram') && nl.T >= 1010 && nl.T <= 1130 && nl.moiTruong !== 'lo' && nl.moiTruong !== 'khi';
      c.pha = hoaTan ? { A: 0.97, F: 0.03 } : { A: 0.92, F: 0.03, Cb: 0.05 };
      c.Rm = 560 + 300 * Math.max(0, tp.C - 0.03) + 60 * Math.max(0, tp.Mn - 1) * 0.2; c.Re = 235; c.A = 54; c.KV = 170;
      c.chongGi = noiSuy([[10.5, 45], [13, 60], [17, 82], [18, 90], [20, 95]], tp.Cr) + 3 * tp.Mo;
      if (!hoaTan) { c.chongGi -= tp.C > 0.03 ? 40 : 15; c.A -= 10; c.KV *= 0.6; ghi('nhay-cam-hoa'); }
      else if (tp.C > 0.08) { c.chongGi -= 200 * (tp.C - 0.08); }
      if (nl.kieu === 'toi-ram') { ghi('toi-inox'); if (nl.ram && nl.Tram >= 425 && nl.Tram <= 860) { c.chongGi -= 40; ghi('nhay-cam-hoa'); } }
      if (nl.T > 1150 && nl.kieu === 'hoa-tan') { ghi('qua-nhiet'); hat = 90; c.Re -= 25; }
      if (gc.nguoi !== 'khong' && gc.giamNguoi > 0 && !(hoaTan && !nl.truocNguoi)) {
        const e = -Math.log(1 - kep(gc.giamNguoi, 0, 90) / 100);
        c.Re += 750 * Math.sqrt(e); c.Rm = Math.max(c.Rm + 480 * e, c.Re * 1.08); c.A = Math.max(4, 54 * Math.exp(-1.8 * e)); c.KV *= Math.exp(-0.6 * e);
        c.pha = { A: 0.8, M: 0.2 };
      }
      c.HV = hvTuRm(c.Rm) * 0.98; c.benNong = 55;
    }
    function inoxKhac() {
      c.pha = { F: 0.95, Cb: 0.05 }; c.Rm = 470; c.Re = 290; c.A = 24; c.KV = 30; c.HV = 160; c.benNong = 30;
      c.chongGi = noiSuy([[10.5, 42], [13, 55], [17, 78], [20, 88]], tp.Cr) - (tp.C > 0.08 ? 25 : 0);
      ghi('thieu-niken');
    }
    // Thép 9–12 % Cr: nguội trong không khí đã ra mactenxit; bắt buộc ram cao
    function crom() {
      const nungDu = nl.kieu === 'thuong-hoa' || nl.kieu === 'toi-ram' || nl.kieu === 'hoa-tan';
      const inoxDao = loai === 'inox-mactenxit' && tp.C >= 0.25;       // thép dao không gỉ: dùng ở trạng thái cứng, ram thấp
      const HV0 = kep(330 + 750 * tp.C, 330, inoxDao ? 700 : 640);
      c.chongGi = noiSuy([[6, 12], [9, 25], [10.5, 42], [13, 60], [17, 72]], tp.Cr) - (inoxDao ? 12 * tp.C : 0);   // [QT] carbon giữ bớt crom trong carbide
      const hut = loai === 'inox-mactenxit' && (nl.kieu === 'hoa-tan' || tp.Ni > 2);   // định làm inox austenit mà thiếu niken
      if (hut) ghi('chua-ra-austenit');
      let HV = HV0, coRam = nungDu && nl.ram;
      if (!nungDu) { HV = HV0 * 0.9; ghi('chua-thuong-hoa'); }
      else {
        if (nl.T < (inoxDao ? 950 : 1000)) ghi('nung-thieu'); if (nl.T > 1100) { ghi('qua-nhiet'); hat = 60; }
        if (nl.kieu === 'toi-ram' && nl.moiTruong === 'nuoc') { ghi('nut-toi'); kt.push({ ma: 'nut-toi', viTri: 'be-mat' }); }
      }
      if (coRam) {
        if (nl.Tram > 815) { HV = HV0 * 0.95; coRam = false; ghi('ram-qua-ac1'); }
        else if (inoxDao) HV = HV0 * noiSuy([[100, 1], [200, 0.92], [450, 0.86], [540, 0.65], [600, 0.52], [650, 0.45], [750, 0.38]], nl.Tram);   // [QT] ram trên 450 °C thì mềm nhanh
        else HV = noiSuy([[200, HV0], [500, HV0 - 15], [600, HV0 - 60], [700, 272], [730, 248], [760, 224], [800, 200]], nl.Tram + 12 * lg(Math.max(0.5, nl.tRam)));
      } else if (nungDu && !hut) ghi('quen-ram');
      if (coRam && !inoxDao && nl.Tram < 730) ghi('ram-non');
      c.HV = HV; c.Rm = rm(HV) * 0.97; c.Re = c.Rm * (coRam ? 0.78 : 0.68); c.A = coRam ? 22 - 0.012 * Math.max(0, c.Rm - 600) : 7; c.KV = coRam ? noiSuy([[200, 170], [250, 110], [300, 45], [450, 12]], HV) : 9;
      if (hat === 60 && nungDu) c.KV *= 0.6;                         // [QT] quá nhiệt: hạt thô, kém dai
      c.pha = coRam ? { Mr: 0.98, Cb: 0.02 } : { M: 0.98, Cb: 0.02 };
      const congThuc = 0.32 * kep(tp.Mo / 0.9, 0, 1) + 0.24 * kep(tp.V / 0.2, 0, 1) + 0.24 * kep(tp.Nb / 0.07, 0, 1) + 0.2 * kep(tp.Cr / 8.5, 0, 1); // [QT]
      c.benNong = (30 + 65 * congThuc) * (coRam && nl.T >= 1040 && nl.Tram >= 720 ? 1 : 0.55);
      if (gc.nguoi !== 'khong' && gc.giamNguoi > 5) { c.Re *= 1.15; c.A *= 0.5; }
    }
    function hadfield() {
      const toi = (nl.kieu === 'hoa-tan' || nl.kieu === 'toi-ram') && nl.T >= 1000 && nl.moiTruong === 'nuoc';
      if (toi) { c.pha = { A: 1 }; c.HV = 210; c.Rm = 850; c.Re = 380; c.A = 40; c.KV = 130; }
      else { c.pha = { A: 0.8, Cb: 0.2 }; c.HV = 260; c.Rm = 500; c.Re = 400; c.A = 2; c.KV = 6; ghi('hadfield-carbide'); }
      if (gc.nguoi !== 'khong' && gc.giamNguoi > 0) { const e = gc.giamNguoi / 100; c.HV += 500 * Math.min(0.6, e); c.Re += 900 * e; c.Rm += 700 * e; c.A *= 1 - e; c.Re = Math.min(c.Re, c.Rm * 0.95); }
      c.chongGi = 5; c.benNong = 25;
    }
    function thepGio() {
      const du = nl.kieu === 'toi-ram' && nl.T >= 1150, lan = nl.ram ? (nl.soRam || 1) : 0;
      const dung = kep((tp.W + 2 * tp.Mo) / 16, 0.6, 1.05) * kep(tp.C / 0.82, 0.8, 1.03);
      let H;
      if (nl.kieu !== 'toi-ram') { H = 24; c.pha = { F: 0.75, Cb: 0.25 }; ghi('chua-toi-thep-gio'); }
      else {
        const goc = du ? 64 : noiSuy([[850, 48], [1000, 57], [1150, 62]], nl.T);
        H = goc;
        // Đường ram thép M2 (tôi khoảng 1.200 °C), đỉnh cứng thứ cấp quanh 540 °C
        if (lan) H = goc + (du ? noiSuy([[150, 0], [300, -3], [420, -2], [524, 1], [540, 1.2], [566, 0.6], [593, -1.5], [621, -6], [700, -22]], nl.Tram) : noiSuy([[150, 0], [300, -3], [500, -6], [600, -14]], nl.Tram));
        const duA = kep(0.25 - (nl.Tram >= 510 ? 0.1 * lan : 0.01 * lan), 0.02, 0.25);
        c.pha = { [lan ? 'Mr' : 'M']: 0.88 - duA, A: duA, Cb: 0.12 };
        if (nl.moiTruong === 'nuoc') { ghi('nut-toi'); kt.push({ ma: 'nut-toi', viTri: 'be-mat' }); }
        if (!lan) ghi('quen-ram'); else if (lan < 2) ghi('ram-chua-du-lan');
        if (!du) ghi('nung-thieu');
        if (nl.T > 1245) { ghi('chay-thep'); H -= 4; }
        if (nl.Tram >= 510 && nl.Tram <= 580 && du) k.cungThuCap = true;
      }
      H = kep(H * (0.55 + 0.45 * dung), 15, 67);
      c.HV = hvTuHrc(H); c.Rm = Math.min(2600, rm(c.HV)); c.Re = c.Rm * 0.9; c.A = 1; c.KV = nl.kieu === 'toi-ram' ? (lan >= 3 ? 17 : lan === 2 ? 14 : lan ? 8 : 4) : 20;
      if (me.tinh.esr) c.KV *= 1.25; else ghi('carbide-dai');
      c.cungNong = (du && lan ? 60 + 25 * kep((tp.W + 2 * tp.Mo) / 16, 0, 1.1) + 7 * kep(tp.V / 1.9, 0, 1.1) : 30) - Math.max(0, nl.Tram - 570) * 0.4 - (nl.Tram < 480 ? 20 : 0);
      c.benNong = c.cungNong; c.chongGi = 10;
    }
  }

  /* ---------- 8. KIỂM TRA KHÔNG PHÁ HUỶ ---------- */
  const NDT = {
    VT: { ten: 'Kiểm tra bằng mắt (VT)', thay: (x) => ['rach-nong', 'dut-day'].includes(x.ma), bai: '/phuong-phap/kiem-tra-bang-mat-vt/' },
    PT: { ten: 'Thẩm thấu (PT)', thay: (x) => x.viTri === 'be-mat', bai: '/phuong-phap/tham-thau-pt/' },
    MT: { ten: 'Hạt từ (MT)', thay: (x, k) => x.viTri === 'be-mat' && coTu(k), bai: '/phuong-phap/hat-tu-mt/' },
    UT: { ten: 'Siêu âm (UT)', thay: (x) => x.viTri === 'trong', bai: '/phuong-phap/sieu-am-ut/' },
  };
  const coTu = (k) => !['inox-austenit', 'hadfield'].includes(k.loai);

  /* ---------- 9. CHẤM ĐIỂM ---------- */
  function kiemTieuChi(tc, k) {
    const x = k[tc.khoa];
    if (tc.loai) return { dat: tc.loai.includes(x), giaTri: x };
    return { dat: (tc.min == null || x >= tc.min) && (tc.max == null || x <= tc.max), giaTri: x };
  }
  // ndt = {pp:'UT', ketLuan:'dat'|'loai'} hoặc null
  function cham(don, me, ndt) {
    const k = tinh(me, don.sanPham);
    const tieuChi = don.tieuChi.map((t) => ({ ...t, ...kiemTieuChi(t, k) }));
    let kPhu = null;
    if (don.phu) {                                                 // sản phẩm thứ hai từ cùng mẻ, chỉ khác nhiệt độ ram
      const T2 = me.nl[don.phu.truong] == null ? don.phu.macDinh : me.nl[don.phu.truong];
      kPhu = tinh({ ...me, nl: { ...me.nl, Tram: T2 } }, don.sanPham);
      for (const t of don.phu.tieuChi) tieuChi.push({ ...t, phu: true, ...kiemTieuChi(t, kPhu) });
    }
    const yc = don.yeuCauCongDoan;
    if (yc) tieuChi.push({ khoa: 'congDoan', ten: yc.chu, congDoan: true, dat: me.gc.nguoi === yc.nguoi && me.gc.giamNguoi >= yc.giamMin, giaTri: me.gc.giamNguoi });
    const soDat = tieuChi.filter((t) => t.dat).length, du = soDat === tieuChi.length;
    const reHon = k.gia <= don.nganSach, coKT = k.khuyetTat.length > 0;
    let sao, ndtDung = true, traHang = false;
    if (don.ndt) {
      const hop = ndt && don.ndt.hop.includes(ndt.pp);
      ndtDung = !!hop && ndt.ketLuan === (coKT ? 'loai' : 'dat');
      traHang = coKT && ndt && ndt.ketLuan === 'dat';
    } else traHang = coKT;
    if (coKT || soDat / tieuChi.length < 0.5) sao = 0;
    else if (!du) sao = 1;
    else sao = reHon && ndtDung && !k.loi.length ? 3 : 2;   // còn lỗi quy trình thì tối đa 2 sao
    return { k, kPhu, tieuChi, soDat, du, reHon, coKT, ndtDung, traHang, sao };
  }

  /* ---------- 10. THỢ CẢ MÁCH NƯỚC ----------
     So mẻ đang làm với khoảng giá trị còn thắng được quanh công thức mẫu, trả về việc nên sửa đầu tiên theo thứ tự trạm.
     Trả {tram, cho, khoa, huong, tu, den, chon} hoặc null khi mẻ đã đủ 3 sao (chưa tính bước NDT). */
  const NUM = [
    [0, 'nau', 'quang', 60, 140, 5], [0, 'nau', 'coc', 40, 140, 5], [0, 'nau', 'voi', 40, 160, 5], [0, 'nau', 'pheNoi', 0, 40, 1], [0, 'nau', 'phe', 5, 35, 1], [0, 'nau', 'thoiOxy', 0, 100, 1], [0, 'nau', 'dri', 0, 70, 5],
    [1, 'tinh', 'lf', 0, 60, 5], [2, 'hk'], [3, 'duc', 'tocDo', 1, 5, 0.5], [3, 'gc', 'giam', 10, 90, 5], [3, 'gc', 'Tkt', 700, 1200, 10], [3, 'gc', 'giamNguoi', 0, 97, 1],
    [4, 'nl', 'T', 400, 1300, 10], [4, 'nl', 'giu', 5, 120, 5], [4, 'nl', 'phun', 0, 100, 5], [4, 'nl', 'Tbe', 400, 700, 10], [4, 'nl', 'Tram', 100, 850, 10], [4, 'nl', 'Tram2', 100, 850, 10], [4, 'nl', 'tRam', 0.5, 6, 0.5],
  ];
  const CHON = [[0, 'nau', 'tuyen'], [0, 'nau', 'loaiPhe'], [1, 'tinh', 'vd'], [1, 'tinh', 'aod'], [1, 'tinh', 'esr'], [3, 'duc', 'kieu'], [3, 'gc', 'chinh'], [3, 'gc', 'nguoi'], [4, 'nl', 'kieu'], [4, 'nl', 'truocNguoi'], [4, 'nl', 'moiTruong'], [4, 'nl', 'ram'], [4, 'nl', 'soRam']];
  const lienQuan = (m, a, b) => {
    const t = m.nau.tuyen, k = m.nl.kieu;
    if (a === 'nau') return b === 'tuyen' || (b === 'quang' || b === 'coc' || b === 'voi' ? t.startsWith('bf') : b === 'pheNoi' ? t === 'bf' : b === 'phe' ? t === 'bf-bof' : b === 'thoiOxy' ? t === 'bf-bof' || t === 'eaf' : t === 'eaf' || t === 'if');
    if (a === 'duc') return b === 'kieu' || m.duc.kieu === 'lien-tuc';
    if (a === 'gc') return b === 'chinh' || b === 'nguoi' || (b === 'giamNguoi' ? m.gc.nguoi !== 'khong' : m.gc.chinh !== 'khong');
    if (a === 'nl') {
      if (b === 'kieu') return true;
      if (b === 'truocNguoi') return m.gc.nguoi !== 'khong' && k !== 'khong';
      if (b === 'phun') return k === 'qtb'; if (b === 'Tbe') return k === 'patent';
      if (b === 'T') return k !== 'khong' && k !== 'qtb'; if (b === 'giu') return ['u', 'thuong-hoa', 'toi-ram', 'patent', 'hoa-tan'].includes(k);
      if (b === 'moiTruong') return k === 'toi-ram' || k === 'hoa-tan'; if (b === 'ram') return k === 'toi-ram' || k === 'thuong-hoa';
      return (k === 'toi-ram' || k === 'thuong-hoa') && m.nl.ram;
    }
    return true;
  };
  const kho = {};
  const xong = (don, me) => { const r = cham(don, me, don.mauNdt || null); return r.du && r.reHon && !r.coKT && !r.k.loi.length; };
  function cuaSo(don, a, b, lo, hi, buoc) {                         // khoảng còn thắng khi mọi thứ khác theo công thức mẫu
    const khoa = don.id + a + b; if (kho[khoa]) return kho[khoa];
    const x0 = don.mau[a][b], dat = (x) => { const m = { ...don.mau, [a]: { ...don.mau[a], [b]: x } }; return xong(don, m); };
    let tu = x0, den = x0;
    while (tu - buoc >= lo - 1e-9 && dat(tu - buoc)) tu -= buoc; while (den + buoc <= hi + 1e-9 && dat(den + buoc)) den += buoc;
    return (kho[khoa] = [Math.max(lo, tu), Math.min(hi, den)]);
  }
  function thoCa(don, me, nguyenTo) {
    if (!don.mau || xong(don, me)) return null;
    const dung = don.mau;
    const viec = [];
    for (const [tram, a, b] of CHON) if (lienQuan(dung, a, b) && me[a][b] !== dung[a][b]) {
      const thu = { ...dung, [a]: { ...dung[a], [b]: me[a][b] } };
      viec.push({ tram, cho: a, khoa: b, chon: dung[a][b], nang: xong(don, thu) ? 0 : 1 });
    }
    const them = (tram, a, b, lo, hi, buoc) => {
      const [tu, den] = cuaSo(don, a, b, lo, hi, buoc), x = me[a][b] == null ? (b === 'Tram2' ? don.phu.macDinh : 0) : me[a][b], x0 = dung[a][b];
      const ngoai = x < tu - 1e-9 || x > den + 1e-9;
      if (ngoai || Math.abs(x - x0) > buoc * 0.6) viec.push({ tram, cho: a, khoa: b, huong: x < x0 ? 1 : -1, tu, den, nen: x0, nang: ngoai ? 1 : 0, lech: Math.abs(x - x0) / (hi - lo) });
    };
    for (const n of NUM) {
      if (n[1] === 'hk') { for (const e of nguyenTo) if (don.mo.hk.includes(e.id)) them(2, 'hk', e.id, 0, e.max, e.buoc); }
      else if (lienQuan(dung, n[1], n[2]) && dung[n[1]][n[2]] != null) them(...n);
    }
    // Chỗ chắc chắn sai trước, theo thứ tự trạm; hết chỗ sai thì chỉnh núm lệch xa mẫu nhất
    const thay = (v) => v.cho === 'hk' || v.chon !== undefined || lienQuan(me, v.cho, v.khoa);   // núm đang hiện trên màn hình
    const nang = viec.filter((v) => v.nang).sort((x, y) => x.tram - y.tram);
    if (nang.length) return nang.find(thay) || nang[0];
    // Không còn chỗ sai rõ: thử từng núm, chọn núm gỡ được nhiều tiêu chí và lỗi nhất
    const diem = (v) => {
      const r = cham(don, { ...me, [v.cho]: { ...me[v.cho], [v.khoa]: v.chon !== undefined ? v.chon : v.nen } }, don.mauNdt || null);
      return 10 * r.soDat - 4 * r.k.loi.length - 10 * r.k.khuyetTat.length + (r.reHon ? 5 : 0) + (v.lech || 0) + r.tieuChi.reduce((t, c) => t - (c.dat || typeof c.giaTri !== 'number' ? 0 : Math.min(3, 3 * Math.abs(c.giaTri - (c.min != null && c.giaTri < c.min ? c.min : c.max)) / Math.max(1e-6, Math.abs(c.min != null ? c.min : c.max)))), 0);
    };
    const con = viec.filter(thay).map((v) => [diem(v), v]).sort((x, y) => y[0] - x[0]).map((x) => x[1]);
    const v = con[0] || viec[0];
    return !v ? null : v.chon !== undefined ? v : { ...v, tu: v.nen, den: v.nen };
  }

  const MH = { thoCa, lienQuan, tinh, cham, nau, duongCarbon, tocDoNguoi, pha, doCung, sauRam, Ms, Ac1, Ac3: nung, rm, hrc, HJ, noiSuy, phanLoai, TUYEN, GIA_HK, NDT, coTu, H_NGUOI };
  goc.MH = MH;
  if (typeof module !== 'undefined') module.exports = MH;
})(typeof window !== 'undefined' ? window : globalThis);
