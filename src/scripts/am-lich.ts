// Âm lịch Việt Nam theo thuật toán của Hồ Ngọc Đức (https://www.informatik.uni-leipzig.de/~duc/amlich/),
// múi giờ cố định UTC+7. Đúng cho các năm 1900–2199.
const TZ = 7;
const PI = Math.PI;
const INT = Math.floor;

export function jdTuNgay(dd: number, mm: number, yy: number): number {
  const a = INT((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  let jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
  if (jd < 2299161) jd = dd + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
  return jd;
}

function soc(k: number): number {
  const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 = C1 + 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
  const deltat = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
    : -0.000278 + 0.000265 * T + 0.000262 * T2;
  return Jd1 + C1 - deltat;
}
const ngaySoc = (k: number) => INT(soc(k) + 0.5 + TZ / 24);

function kinhDoMatTroi(jdn: number): number {
  const T = (jdn - 2451545.0) / 36525, T2 = T * T, dr = PI / 180;
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
  let L = (L0 + DL) * dr;
  L = L - PI * 2 * INT(L / (PI * 2));
  return L; // radian, 0..2π
}
const cungMatTroi = (jd: number) => INT((kinhDoMatTroi(jd - 0.5 - TZ / 24) / PI) * 6);

function thang11Am(yy: number): number {
  const off = jdTuNgay(31, 12, yy) - 2415021;
  const k = INT(off / 29.530588853);
  let nm = ngaySoc(k);
  if (cungMatTroi(nm) >= 9) nm = ngaySoc(k - 1);
  return nm;
}
function lechThangNhuan(a11: number): number {
  const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0, i = 1, arc = cungMatTroi(ngaySoc(k + i));
  do { last = arc; i++; arc = cungMatTroi(ngaySoc(k + i)); } while (arc != last && i < 14);
  return i - 1;
}

export interface NgayAm { ngay: number; thang: number; nam: number; nhuan: boolean; jd: number; }

export function duongSangAm(dd: number, mm: number, yy: number): NgayAm {
  const jd = jdTuNgay(dd, mm, yy);
  const k = INT((jd - 2415021.076998695) / 29.530588853);
  let dauThang = ngaySoc(k + 1);
  if (dauThang > jd) dauThang = ngaySoc(k);
  let a11 = thang11Am(yy), b11 = a11, namAm: number;
  if (a11 >= dauThang) { namAm = yy; a11 = thang11Am(yy - 1); }
  else { namAm = yy + 1; b11 = thang11Am(yy + 1); }
  const ngay = jd - dauThang + 1;
  const diff = INT((dauThang - a11) / 29);
  let nhuan = false, thang = diff + 11;
  if (b11 - a11 > 365) {
    const lech = lechThangNhuan(a11);
    if (diff >= lech) { thang = diff + 10; if (diff == lech) nhuan = true; }
  }
  if (thang > 12) thang -= 12;
  if (thang >= 11 && diff < 4) namAm -= 1;
  return { ngay, thang, nam: namAm, nhuan, jd };
}

export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];

export const canChiNam = (y: number) => `${CAN[(y + 6) % 10]} ${CHI[(y + 8) % 12]}`;
export const canChiThang = (m: number, y: number) => `${CAN[(y * 12 + m + 3) % 10]} ${CHI[(m + 1) % 12]}`;
export const canChiNgay = (jd: number) => `${CAN[(jd + 9) % 10]} ${CHI[(jd + 1) % 12]}`;
/** Giờ âm theo giờ đồng hồ (0–23) tại Việt Nam. Giờ Tý (23h–1h) tính can theo ngày kế tiếp. */
export function canChiGio(jd: number, gio: number): string {
  const chi = INT(((gio + 1) % 24) / 2);
  const jdGio = gio === 23 ? jd + 1 : jd;
  return `${CAN[((jdGio - 1) * 2 + chi) % 10]} ${CHI[chi]}`;
}

/** Ngày giờ hiện tại theo giờ Việt Nam, không phụ thuộc múi giờ máy người xem. */
export function bayGioVN(now = new Date()) {
  const t = new Date(now.getTime() + TZ * 3600_000);
  return { nam: t.getUTCFullYear(), thang: t.getUTCMonth() + 1, ngay: t.getUTCDate(),
    gio: t.getUTCHours(), phut: t.getUTCMinutes(), thu: t.getUTCDay() };
}
