// Kiểm tra mô hình và dữ liệu: node tools/phu-thuy-hop-kim/kiem-tra.mjs [--xem]
import '../../public/tro-choi/phu-thuy-hop-kim/js/mo-hinh.js';
import '../../public/tro-choi/phu-thuy-hop-kim/js/du-lieu.js';
import { readFileSync } from 'node:fs';
const { MH, DL } = globalThis, xem = process.argv.includes('--xem');
let dat = 0; const hong = [];
const ktra = (ten, dk) => { if (dk) dat++; else hong.push(ten); };
const tom = (r) => r.tieuChi.map((t) => `${t.khoa}=${t.giaTri}${t.dat ? '' : '✗'}`).join(' ') + ` giá=${r.k.gia} lỗi=[${r.k.loi}] kt=[${r.k.khuyetTat.map((x) => x.ma)}] sao=${r.sao}`;

for (const d of DL.DON) {
  const r = MH.cham(d, d.mau, d.mauNdt || null);
  if (xem) console.log(`\n${d.id} (ngân sách ${d.nganSach})\n  mẫu: ${tom(r)}`);
  ktra(`${d.id}: mẫu phải 3 sao → ${tom(r)}`, r.sao === 3);
  ktra(`${d.id}: mẫu không được có lỗi → ${r.k.loi}`, r.k.loi.length === 0);
  for (const b of d.bay) {
    const s = MH.cham(d, b.me, d.mauNdt || null);
    if (xem) console.log(`  bẫy "${b.ten}": ${tom(s)}`);
    const dungLyDo = s.k.loi.includes(b.vi) || s.k.khuyetTat.some((x) => x.ma === b.vi) || s.tieuChi.some((t) => t.khoa === b.vi && !t.dat);
    ktra(`${d.id}: bẫy "${b.ten}" phải trượt vì ${b.vi} → ${tom(s)}`, s.sao <= 1 && dungLyDo);
  }
  const bd = MH.cham(d, d.batDau, null); if (xem) console.log(`  bắt đầu: ${tom(bd)}`);
  ktra(`${d.id}: trạng thái bắt đầu chưa được thắng`, bd.sao <= 1);
  // Công thức mẫu chỉ dùng thứ đã mở
  ktra(`${d.id}: mẫu dùng mục chưa mở`, d.mo.tuyen.includes(d.mau.nau.tuyen) && d.mo.duc.includes(d.mau.duc.kieu) && d.mo.chinh.includes(d.mau.gc.chinh) && d.mo.nguoi.includes(d.mau.gc.nguoi) && d.mo.nl.includes(d.mau.nl.kieu)
    && Object.entries(d.mau.hk).every(([e, v]) => !v || d.mo.hk.includes(e)) && Object.entries(d.mau.tinh).every(([e, v]) => !v || d.mo.tinh.includes(e)));
}
/* Thợ cả: làm theo từng lời mách từ trạng thái đầu (và từ mẻ ngẫu nhiên) phải tới 3 sao */
const theoThoCa = (d, m) => {
  for (let i = 0; i < 45; i++) {
    const v = MH.thoCa(d, m, DL.NT); if (!v) return i;
    if (!DL.THO_CA[v.cho === 'duc' && v.khoa === 'kieu' ? 'kieu_duc' : v.khoa] && v.cho !== 'hk') return -1;
    const x = m[v.cho][v.khoa] ?? 0;
    m[v.cho][v.khoa] = 'chon' in v ? v.chon : v.tu === v.den ? v.tu : x < v.tu ? v.tu : x > v.den ? v.den : (v.tu + v.den) / 2;   // người chơi chỉ nhích vừa vào khoảng
  }
  return -1;
};
const tronBay = (d) => d.bay.map((b) => structuredClone(b.me));
for (const d of DL.DON) {
  const n = theoThoCa(d, structuredClone(d.batDau)); if (xem) console.log(`thợ cả ${d.id}: ${n} bước`);
  ktra(`${d.id}: nghe thợ cả từ đầu không tới 3 sao`, n > 0);
  tronBay(d).forEach((m, i) => ktra(`${d.id}: nghe thợ cả từ bẫy ${i + 1} không tới 3 sao`, theoThoCa(d, m) > 0));
  const q = DL.CAU_HOI[d.id]; ktra(`${d.id}: câu hỏi`, q && q[1].length === 3 && q[2] < 3 && q[3]);
}
/* Thành phần 304 trong lời gợi ý phải ra austenit */
{ const d = DL.DON.find((x) => x.id === 'bon-inox'); for (const Cr of [18, 18.5, 19, 20]) for (const Ni of [8, 9, 10]) for (const Mn of [0, 1]) { const m = structuredClone(d.mau); Object.assign(m.hk, { Cr, Ni, Mn, Si: 0 }); const k = MH.tinh(m, d.sanPham); ktra(`304 Cr ${Cr} Ni ${Ni} Mn ${Mn} → ${k.loai}`, k.loai === 'inox-austenit'); } }
/* Đối chiếu số đo thật */
const tp4140 = { C: 0.41, Si: 0.25, Mn: 0.8, Cr: 1.05, Ni: 0, Mo: 0.2, V: 0, W: 0 };
for (const [T, that] of [[300, 51.2], [400, 44], [500, 38], [600, 32.3]]) {
  const h = MH.hrc(MH.sauRam(MH.doCung(tp4140, 12).M, tp4140, T, 4));
  ktra(`4140 ram ${T} °C: tính ${h.toFixed(1)}, đo ${that}`, Math.abs(h - that) < 1.5);
}
/* Đúng chiều vật lý */
const D = (id) => DL.DON.find((d) => d.id === id), t = (d, sua) => { const m = structuredClone(d.mau); sua(m); return MH.tinh(m, d.sanPham); };
const truc = D('truc-may'), cap = D('day-cap'), ong = D('ong-dau');
const day = (ds, dau) => ds.every((x, i) => !i || dau * (x - ds[i - 1]) > 0);
ktra('Ram càng nóng độ bền càng giảm', day([450, 500, 550, 600, 650].map((T) => t(truc, (m) => { m.nl.Tram = T; }).Rm), -1));
ktra('Nguội càng nhanh càng cứng (chưa ram)', day(['lo', 'khi', 'dau', 'nuoc'].map((x) => t(truc, (m) => { m.nl.moiTruong = x; m.nl.ram = false; }).HV), 1));
ktra('Kéo càng nhiều càng bền', day([40, 60, 75, 85].map((x) => t(cap, (m) => { m.gc.giamNguoi = x; }).Rm), 1));
ktra('Kéo càng nhiều càng kém dẻo', day([40, 60, 75, 85].map((x) => t(cap, (m) => { m.gc.giamNguoi = x; }).A), -1));
ktra('Hạt mịn vừa bền vừa dai', (() => { const a = t(ong, () => {}), b = t(ong, (m) => { m.gc.Tkt = 1050; m.hk.Nb = 0; m.hk.Ti = 0; }); return a.Re > b.Re && a.KV > b.KV; })());
ktra('Lò thùng càng lâu lưu huỳnh càng thấp', day([0, 10, 20, 40].map((x) => t(ong, (m) => { m.tinh.lf = x; }).S), -1));
ktra('Thổi oxy: carbon giảm dần', day([0, 20, 40, 60, 80, 90, 98].map((x) => MH.duongCarbon(4.3, x)), -1));
/* Lỗi đã gặp ở QA vòng 2: thép dao inox, silic, quá nhiệt */
const thuMe = (hk, nl, tinh = {}) => MH.tinh(DL.me0({ nau: { tuyen: 'eaf', thoiOxy: 90, loaiPhe: 'sach' }, tinh: { lf: 30, ...tinh }, hk: { Mn: 0.5, ...hk }, gc: { chinh: 'can-nong', giam: 75, Tkt: 950 }, nl }), { d: 12 });
const dao = { kieu: 'toi-ram', T: 1050, moiTruong: 'dau', ram: true, Tram: 200, tRam: 2 };
for (const [C, Cr] of [[0.45, 13], [1, 17.5], [0.3, 17.5]]) { const k = thuMe({ C, Cr, Si: 0.4 }, dao, { aod: true }); ktra(`Inox ${Cr}Cr ${C}C tôi ra mactenxit cứng`, k.loai === 'inox-mactenxit' && k.HRC > 48); }
const ramDao = [200, 450, 540, 650].map((Tram) => thuMe({ C: 0.45, Cr: 13, Si: 0.4 }, { ...dao, Tram }, { aod: true }).HRC);
ktra('Inox dao ram càng nóng càng mềm', ramDao.every((x, i) => !i || x < ramDao[i - 1]));
ktra('Silic không làm thép mềm đi', thuMe({ C: 0.1, Si: 2 }, { kieu: 'khong' }).Rm > thuMe({ C: 0.1, Si: 0 }, { kieu: 'khong' }).Rm);
const toiRam = (T) => thuMe({ C: 0.4, Cr: 1, Mo: 0.2, Si: 0.3 }, { ...dao, T, Tram: 600 }).KV;
ktra('Tôi quá nhiệt thì kém dai', toiRam(1200) < 0.7 * toiRam(860));

/* Mọi mã lỗi đều có lời giải thích; không có mã thừa */
const maNguon = readFileSync(new URL('../../public/tro-choi/phu-thuy-hop-kim/js/mo-hinh.js', import.meta.url), 'utf8');
const ma = new Set([...maNguon.matchAll(/ghi\(([^;]*?)\);/g)].flatMap((x) => [...x[1].matchAll(/'([a-z0-9-]+)'/g)].map((y) => y[1])));
for (const m of ma) ktra(`Thiếu giải thích lỗi ${m}`, DL.LOI[m]);
for (const m in DL.LOI) ktra(`Mã lỗi thừa ${m}`, ma.has(m));
for (const [, m] of maNguon.matchAll(/ma: '([^']+)'/g)) ktra(`Thiếu tên khuyết tật ${m}`, DL.KHUYET_TAT[m]);
/* Chữ: NFC, chính tả thống nhất */
const chu = readFileSync(new URL('../../public/tro-choi/phu-thuy-hop-kim/js/du-lieu.js', import.meta.url), 'utf8');
ktra('Dữ liệu là NFC', chu === chu.normalize('NFC'));
ktra('Viết "thuỷ, huỷ, hoá, khoẻ"', !/thủy|hủy|hóa|khỏe|tòa/i.test(chu));
/* Thử ngẫu nhiên: không NaN, không ném lỗi */
const chon = (a) => a[Math.floor(Math.random() * a.length)], so = (a, b) => a + Math.random() * (b - a);
let xau = 0;
for (let i = 0; i < 20000; i++) {
  const d = chon(DL.DON), hk = {}; for (const e of DL.NT) hk[e.id] = Math.random() < 0.6 ? 0 : so(0, e.max);
  const m = DL.me0({ nau: { tuyen: chon(Object.keys(MH.TUYEN)), quang: so(60, 140), coc: so(50, 160), voi: so(30, 180), pheNoi: so(0, 40), thoiOxy: so(0, 100), phe: so(5, 35), loaiPhe: chon(['sach', 'lan']), dri: so(0, 70) },
    tinh: { lf: so(0, 60), vd: Math.random() < 0.5, aod: Math.random() < 0.3, esr: Math.random() < 0.3 }, hk, duc: { kieu: chon(['lien-tuc', 'thoi', 'khuon-cat']), tocDo: so(1, 5) },
    gc: { chinh: chon(['khong', 'can-nong', 'can-ks', 'ren', 'ep-dun']), giam: so(10, 90), Tkt: so(700, 1200), nguoi: chon(['khong', 'can-nguoi', 'keo']), giamNguoi: so(0, 97) },
    nl: { kieu: chon(['khong', 'qtb', 'u', 'u-ktl', 'thuong-hoa', 'toi-ram', 'patent', 'hoa-tan']), T: so(400, 1300), giu: so(5, 120), moiTruong: chon(['nuoc', 'dau', 'khi', 'lo']), ram: Math.random() < 0.6, Tram: so(100, 850), tRam: so(0.5, 6), soRam: chon([1, 2, 3]), phun: so(0, 100), Tbe: so(400, 700), truocNguoi: Math.random() < 0.5 } });
  try { const k = MH.tinh(m, d.sanPham); for (const x of ['HV', 'HRC', 'Rm', 'Re', 'A', 'KV', 'chongGi', 'benNong', 'CEV', 'gia', 'hat', 'cungNong']) if (!Number.isFinite(k[x]) || k[x] < 0) throw new Error(x + '=' + k[x]); if (k.Re > k.Rm * 1.02) throw new Error(`Re ${k.Re} > Rm ${k.Rm} ${k.loai} ${m.nl.kieu} ${m.gc.nguoi}`); const tong = Object.values(k.pha).reduce((a, b) => a + b, 0); if (Math.abs(tong - 1) > 0.02) throw new Error('tổng pha ' + tong + ' ' + k.loai + m.nl.kieu); }
  catch (e) { if (xau++ < 5) hong.push('ngẫu nhiên: ' + e.message); }
}
ktra('Thử ngẫu nhiên 20.000 mẻ', xau === 0);
console.log(`Đạt ${dat}, hỏng ${hong.length}`); hong.forEach((h) => console.log('  ✗ ' + h));
process.exit(hong.length ? 1 : 0);
