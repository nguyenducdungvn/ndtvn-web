/* Phù Thuỷ Hợp Kim · bút vẽ chung: màu kim loại nóng, xưởng đêm, tia lửa, tổ chức tế vi, hình sản phẩm.
   Cảnh vẽ trong hệ đơn vị cao 400, rộng thay đổi theo màn hình. */
(function (goc) {
  'use strict';
  const { PI, sin, cos, max, min, abs, floor, random, hypot } = Math, TAU = PI * 2;
  const kep = (x, a = 0, b = 1) => max(a, min(b, x));
  const so = (x, n = 0) => (x == null || !isFinite(x)) ? '–' : Number(x).toLocaleString('vi-VN', { minimumFractionDigits: 0, maximumFractionDigits: n });
  const bam = (n) => { let x = sin(n * 127.1 + 11.7) * 43758.5453; return x - floor(x); };

  /* Màu bức xạ theo °C: đỏ sẫm 700, đỏ cam 900, vàng 1.150, trắng vàng trên 1.400 */
  const NHIET = [[20, 126, 136, 140], [420, 98, 92, 92], [560, 92, 50, 42], [650, 118, 30, 20], [750, 156, 32, 16], [850, 200, 48, 18], [950, 236, 78, 24], [1050, 250, 118, 34], [1150, 255, 164, 56], [1300, 255, 206, 104], [1450, 255, 234, 168], [1650, 255, 248, 222]];
  function rgb(T) {
    if (T <= 20) return [126, 136, 140];
    for (let i = 1; i < NHIET.length; i++) if (T <= NHIET[i][0]) {
      const a = NHIET[i - 1], b = NHIET[i], k = (T - a[0]) / (b[0] - a[0]);
      return [1, 2, 3].map((j) => Math.round(a[j] + (b[j] - a[j]) * k));
    }
    return [255, 248, 222];
  }
  const nhiet = (T, a = 1) => { const c = rgb(T); return `rgba(${c[0]},${c[1]},${c[2]},${a})`; };
  const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const tron = (a, b, k) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
  const sang = (T) => kep((T - 520) / 700);

  function chu(g, txt, x, y, o = {}) {
    const { px = 13, can = 'left', mau = '#f3e6d8', dam = 400, vien = true } = o;
    g.font = `${dam} ${px / g.S}px "Be Vietnam Pro",system-ui,sans-serif`; g.textAlign = can; g.textBaseline = 'middle';
    if (vien) { g.lineWidth = 4 / g.S; g.lineJoin = 'round'; g.strokeStyle = 'rgba(20,13,11,.86)'; g.strokeText(txt, x, y); }
    g.fillStyle = mau; g.fillText(txt, x, y);
  }
  const rong = (g, txt, px, dam = 400) => { g.font = `${dam} ${px / g.S}px "Be Vietnam Pro",system-ui,sans-serif`; return g.measureText(txt).width; };
  function hop(g, x, y, w, h, r = 6, mau) { g.beginPath(); g.roundRect(x, y, w, h, r); if (mau) { g.fillStyle = mau; g.fill(); } }
  function duong(g, ds, dong) { g.beginPath(); ds.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if (dong) g.closePath(); }
  function net(g, ds, mau, w = 2, dash) { duong(g, ds); g.strokeStyle = mau; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.setLineDash(dash || []); g.stroke(); g.setLineDash([]); }
  function tronDay(g, x, y, r, mau) { g.beginPath(); g.arc(x, y, max(0, r), 0, TAU); g.fillStyle = mau; g.fill(); }
  function bauDuc(g, x, y, a, b, mau, goc = 0) { g.beginPath(); g.ellipse(x, y, max(0, a), max(0, b), goc, 0, TAU); if (mau) { g.fillStyle = mau; g.fill(); } }
  function ngang(g, x0, x1, ...mau) { const q = g.createLinearGradient(x0, 0, x1, 0); mau.forEach((m, i) => q.addColorStop(i / (mau.length - 1), m)); return q; }
  function doc(g, y0, y1, ...mau) { const q = g.createLinearGradient(0, y0, 0, y1); mau.forEach((m, i) => q.addColorStop(i / (mau.length - 1), m)); return q; }

  // Quầng sáng của kim loại nóng
  function quang(g, x, y, r, T, a = 0.5) {
    const q = g.createRadialGradient(x, y, 0, x, y, r), c = rgb(max(T, 700));
    q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(0.35, `rgba(${c},${a * 0.35})`); q.addColorStop(1, `rgba(${c},0)`);
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore();
  }
  const VO = ['#231a17', '#5a463c', '#33261f', '#1c1412'];       // vỏ máy bằng sắt trong tối
  const LANH = ['#3b4245', '#a9b6ba', '#6d797d', '#33393b'];     // thép nguội sáng bóng

  /* Xưởng đêm: nền lưu sẵn, chỉ ánh kim loại thay đổi */
  const khoNen = new Map();
  function xuong(g, W, H, den = {}) {
    const khoa = Math.round(W) + 'x' + g.S.toFixed(2);
    let n = khoNen.get(khoa);
    if (!n) {
      n = document.createElement('canvas'); n.width = Math.ceil(W * g.S * g.P); n.height = Math.ceil(H * g.S * g.P);
      const b = n.getContext('2d'); b.scale(g.S * g.P, g.S * g.P);
      b.fillStyle = doc(b, 0, H, '#120d10', '#231915', '#2c1f19'); b.fillRect(0, 0, W, H);
      for (let i = 0, x = -20; x < W; i++, x += 118) {             // cửa sổ mái nhìn ra trời đêm
        b.fillStyle = doc(b, 26, 92, '#2b3a4d', '#46505a'); b.globalAlpha = 0.5; b.fillRect(x + 26, 28, 66, 58); b.globalAlpha = 1;
        b.fillStyle = '#1a1312'; for (let j = 1; j < 4; j++) b.fillRect(x + 26 + j * 16.5 - 1.5, 28, 3, 58); b.fillRect(x + 26, 55, 66, 3);
        if (bam(i + 3) > 0.45) { b.fillStyle = 'rgba(245,230,200,.55)'; b.fillRect(x + 34 + bam(i) * 44, 34 + bam(i + 9) * 16, 1.8, 1.8); }
      }
      b.strokeStyle = '#17100f'; b.lineWidth = 7; b.beginPath(); b.moveTo(0, 12); b.lineTo(W, 12); b.moveTo(0, 104); b.lineTo(W, 104); b.stroke();
      b.lineWidth = 3.5; b.beginPath(); for (let x = -30; x < W + 60; x += 59) { b.moveTo(x, 104); b.lineTo(x + 29.5, 12); b.lineTo(x + 59, 104); } b.stroke();
      for (let x = 40; x < W; x += 236) { b.fillStyle = ngang(b, x, x + 26, '#1a1210', '#33251f', '#140e0c'); b.fillRect(x, 100, 26, 270); b.fillStyle = '#1b1311'; b.fillRect(x - 5, 100, 36, 9); }
      b.fillStyle = 'rgba(14,10,9,.55)'; for (let i = 0; i < W / 70; i++) { const h = 24 + bam(i * 3) * 66; b.fillRect(i * 70 + bam(i) * 24, 352 - h, 40 + bam(i + 5) * 40, h); }
      b.fillStyle = doc(b, 350, H, '#1d1512', '#120d0b'); b.fillRect(0, 350, W, 50);
      b.strokeStyle = 'rgba(255,220,190,.05)'; b.lineWidth = 1.5; for (let x = -W; x < 2 * W; x += 70) { b.beginPath(); b.moveTo(W / 2 + (x - W / 2) * 0.62, 350); b.lineTo(x, H); b.stroke(); }
      if (khoNen.size > 5) khoNen.clear(); khoNen.set(khoa, n);
    }
    g.drawImage(n, 0, 0, W, H);
    if (den.T) {
      const a = (den.a == null ? 0.42 : den.a) * sang(den.T), Ta = min(1110, den.T); // ánh hắt lên tường ngả cam
      quang(g, den.x, den.y, den.r || 330, Ta, a);
      const c = rgb(max(Ta, 700)), q = g.createRadialGradient(den.x, 0, 0, den.x, 0, 260);
      g.save(); g.translate(0, 374); g.scale(1, 0.1); q.addColorStop(0, `rgba(${c},${a * 0.9})`); q.addColorStop(1, `rgba(${c},0)`); g.globalCompositeOperation = 'lighter'; g.fillStyle = q; g.fillRect(den.x - 260, -260, 520, 520); g.restore();
    }
  }

  /* Hạt: tia lửa, bọt, khói, viên phép */
  function tha(s, o) { (s.hat = s.hat || []).push({ vx: 0, vy: 0, g: 0, r: 2, doi: 1, tuoi: 0, ...o }); if (s.hat.length > 260) s.hat.shift(); }
  function hat(g, s, dt, loai) {
    if (!s.hat) return;
    s.hat = s.hat.filter((p) => {
      if (loai && p.loai !== loai) return true;
      p.tuoi += dt; if (p.tuoi > p.doi) { if (p.het) p.het(p); return false; }
      p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.san && p.y > p.san) { p.y = p.san; if (p.nay) { p.vy *= -0.35; p.vx *= 0.6; } else { if (p.cham) p.cham(p); return false; } }
      const k = 1 - p.tuoi / p.doi;
      if (p.T) { const c = nhiet(p.T * (0.62 + 0.38 * k), min(1, k * 1.6)); if (p.vet) net(g, [[p.x, p.y], [p.x - p.vx * 0.035, p.y - p.vy * 0.035]], c, p.r); else tronDay(g, p.x, p.y, p.r * (p.to ? 1 + (1 - k) * p.to : 1), c); }
      else if (p.vong) { g.beginPath(); g.arc(p.x, p.y, p.r * (0.6 + 0.4 * (1 - k)), 0, TAU); g.strokeStyle = p.mau; g.lineWidth = 1.6; g.globalAlpha = min(1, k * 2); g.stroke(); g.globalAlpha = 1; }
      else { g.globalAlpha = min(p.mo || 1, k * 2 * (p.mo || 1)); if (p.vuong) { g.save(); g.translate(p.x, p.y); g.rotate(p.x * 0.05 + p.tuoi * 3); g.fillStyle = p.mau; g.fillRect(-p.r, -p.r * 0.7, p.r * 2, p.r * 1.4); g.restore(); } else tronDay(g, p.x, p.y, p.r * (p.to ? 1 + (1 - k) * p.to : 1), p.mau); g.globalAlpha = 1; }
      return true;
    });
  }
  const deu = (s, k, dt, nhip) => { s[k] = (s[k] || 0) + dt * nhip; const n = floor(s[k]); s[k] -= n; return n; };
  function tiaLua(s, x, y, n = 8, T = 1450, suc = 150) { for (let i = 0; i < n; i++) { const a = -PI * random(), v = suc * (0.3 + random()); tha(s, { x, y, vx: cos(a) * v, vy: sin(a) * v, g: 320, r: 1 + random() * 1.5, doi: 0.5 + random() * 0.7, T, vet: true, san: 384, nay: true }); } }
  function khoi(s, x, y, mau = 'rgba(210,190,175,.22)', n = 1, r = 9) { for (let i = 0; i < n; i++) tha(s, { x: x + (random() - 0.5) * 24, y, vx: (random() - 0.5) * 16, vy: -36 - random() * 34, r: r * (0.6 + random() * 0.7), to: 2.2, doi: 1.6 + random(), mau, mo: 0.5 }); }

  // Lưỡi lửa mềm bằng vài đường cong chồng nhau
  function lua(g, x, y, w, h, t, T = 1250) {
    g.save(); g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 4; i++) {
      const k = 1 - i * 0.22, hh = h * k * (0.86 + 0.14 * sin(t * (9 + i * 3) + i)), ww = w * k, l = sin(t * 7 + i * 2) * w * 0.18;
      g.beginPath(); g.moveTo(x - ww, y); g.bezierCurveTo(x - ww * 0.9, y - hh * 0.5, x - ww * 0.2 + l, y - hh * 0.55, x + l, y - hh); g.bezierCurveTo(x + ww * 0.3 + l, y - hh * 0.6, x + ww * 0.9, y - hh * 0.45, x + ww, y); g.closePath();
      g.fillStyle = doc(g, y, y - hh, nhiet(T + i * 90, 0.5), nhiet(T - 220 + i * 90, 0.28), nhiet(850, 0)); g.fill();
    }
    g.restore();
  }
  // Dòng kim loại chảy, mép sáng lõi trắng
  function dong(g, ds, w, T, t = 0) {
    net(g, ds, nhiet(T - 260, 0.55), w * 1.9); net(g, ds, nhiet(T - 60), w); net(g, ds, nhiet(T + 130), w * 0.5);
    g.lineDashOffset = -t * 110; net(g, ds, 'rgba(255,255,246,.85)', w * 0.2, [w * 1.4, w * 3.4]); g.lineDashOffset = 0;
  }
  // Phôi nóng dạng khối chữ nhật có cạnh sáng
  function phoi(g, x, y, w, h, T, o = {}) {
    const c = T < 480; hop(g, x, y, w, h, o.r == null ? 3 : o.r);
    g.fillStyle = c ? doc(g, y, y + h, '#c9d3d6', '#7c888c', '#454d50') : doc(g, y, y + h, nhiet(T + 130), nhiet(T), nhiet(T - 130)); g.fill();
    if (!c && T > 640) quang(g, x + w / 2, y + h / 2, max(w, h) * 0.8, T, 0.2 * sang(T));
  }
  function nut(g, x, y, r, mau = '#7a6455') { tronDay(g, x, y, r, mau); tronDay(g, x - r * 0.3, y - r * 0.3, r * 0.4, 'rgba(255,230,205,.4)'); }

  /* ===== TỔ CHỨC TẾ VI ===== : ảnh vuông cạnh n điểm, lưu lại theo khoá */
  const khoTV = new Map();
  function teVi(pha, hatUm = 15, o = {}) {
    const n = o.n || 260, bep = o.bep || 1, min_ = !!o.min;
    const khoa = JSON.stringify([Object.entries(pha).map(([k, v]) => k + Math.round(v * 40)), Math.round(hatUm), n, bep.toFixed(1), min_]);
    if (khoTV.has(khoa)) return khoTV.get(khoa);
    const cv = document.createElement('canvas'); cv.width = cv.height = n; const g = cv.getContext('2d'), im = g.createImageData(n, n), D = im.data;
    const oN = kep(7.5 * Math.pow(hatUm / 5, 0.62), 7, 52) * n / 260;
    const nen = ['F', 'P', 'B', 'M', 'Mr', 'A', 'Xe'].filter((k) => pha[k] > 0.005), tong = nen.reduce((a, k) => a + pha[k], 0) || 1;
    const gocMau = { F: [226, 211, 184], P: [122, 104, 88], B: [104, 122, 126], M: [150, 84, 62], Mr: [176, 124, 70], A: [176, 200, 176], Xe: [240, 234, 220] };
    const chon = (h) => { let a = 0; for (const k of nen) { a += pha[k] / tong; if (h <= a) return k; } return nen[nen.length - 1] || 'F'; };
    const manh = new Uint8Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const u = x / (oN * bep), v = y * bep / oN, i0 = floor(u), j0 = floor(v); let d1 = 9, d2 = 9, id = 0;
      for (let j = j0 - 1; j <= j0 + 1; j++) for (let i = i0 - 1; i <= i0 + 1; i++) {
        const q = i * 57 + j * 131 + 7, a = i + 0.12 + 0.76 * bam(q), b = j + 0.12 + 0.76 * bam(q + 0.5), d = hypot(u - a, v - b);
        if (d < d1) { d2 = d1; d1 = d; id = q; } else if (d < d2) d2 = d;
      }
      const h = bam(id * 1.7 + 3), ph = chon(h), bien = (d2 - d1) * oN; let c = gocMau[ph], s = 0.93 + 0.14 * bam(id + 9);
      const th = bam(id + 21) * PI, p = x * cos(th) + y * sin(th);
      if (ph === 'P') { const b = min_ ? 1.9 : 0.95 + 0.4 * bam(id + 4); const w = sin(p * b + sin((x * sin(th) - y * cos(th)) * 0.07) * 1.4); s *= w > 0.1 ? 1.42 : 0.72; }
      else if (ph === 'M' || ph === 'Mr' || ph === 'B') { s *= 0.86 + 0.16 * sin(p * 0.6 + 3 * sin(p * 0.13)); manh[y * n + x] = ph === 'B' ? 2 : 1; }
      else if (ph === 'A' && bam(id + 33) > 0.35) { const w = (p / oN) % 1; if (abs(w) > 0.35 && abs(w) < 0.62) s *= 0.84; }
      if (bien < (pha.Xe > 0.1 && ph !== 'Xe' ? 2.6 : 1.25)) { s = pha.Xe > 0.1 ? 1.5 : 0.42; if (ph === 'M' || ph === 'Mr') s = 0.75; }
      s += (bam(x * 3.1 + y * 7.7) - 0.5) * 0.05;
      const k = (y * n + x) * 4; D[k] = c[0] * s; D[k + 1] = c[1] * s; D[k + 2] = c[2] * s; D[k + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    let sd = 5; const R = () => bam(++sd), f = n / 260;
    // kim mactenxit, bainit đan chéo
    if (pha.M > 0.02 || pha.Mr > 0.02 || pha.B > 0.02) for (let i = 0; i < 1500 * f * f; i++) {
      const x = R() * n, y = R() * n, m = manh[floor(y) * n + floor(x)]; if (!m) continue;
      const a = floor(R() * 3) * PI / 3 + 0.35 + (R() - 0.5) * 0.24, l = (m === 2 ? 5 + R() * 7 : 9 + R() * 22) * f, ram = pha.Mr > 0.02;
      g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, 0, l, (m === 2 ? 0.9 : 0.8 + R() * 1.2) * f, 0, 0, TAU);
      g.fillStyle = R() > 0.42 ? (m === 2 ? 'rgba(32,44,50,.6)' : ram ? 'rgba(74,42,18,.52)' : 'rgba(58,22,16,.62)') : (ram ? 'rgba(236,196,140,.42)' : m === 2 ? 'rgba(190,206,206,.4)' : 'rgba(240,186,160,.5)'); g.fill(); g.restore();
    }
    if (pha.GrT) for (let i = 0; i < 26; i++) { let x = R() * n, y = R() * n, a = R() * TAU; const cong = (R() - 0.5) * 0.5; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 7; j++) { a += cong; x += cos(a) * 8 * f; y += sin(a) * 8 * f; g.lineTo(x, y); } g.strokeStyle = '#1d1816'; g.lineWidth = (1.6 + R() * 3) * f; g.lineCap = 'round'; g.stroke(); }
    if (pha.GrC) for (let i = 0; i < 17; i++) { const x = ((i % 5) + 0.15 + 0.7 * R()) * n / 4.6, y = (floor(i / 5) + 0.15 + 0.7 * R()) * n / 3.7, r = (7 + R() * 8) * f; tronDay(g, x, y, r * 1.75, '#e4d6bd'); tronDay(g, x, y, r, '#1b1715'); g.strokeStyle = 'rgba(150,140,130,.5)'; g.lineWidth = 0.8; for (let j = 0; j < 6; j++) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + cos(j) * r * 0.85, y + sin(j) * r * 0.85); g.stroke(); } }
    if (pha.Cb) for (let i = 0; i < 1300 * pha.Cb * f * f; i++) { const x = R() * n, y = R() * n, r = (0.9 + R() * R() * 4.6) * f; bauDuc(g, x, y, r * 1.25, r, '#f6f0e2', R() * 3); g.strokeStyle = 'rgba(40,30,34,.85)'; g.lineWidth = 0.9; g.stroke(); }
    if (khoTV.size > 70) khoTV.delete(khoTV.keys().next().value); khoTV.set(khoa, cv); return cv;
  }
  function kinh(g, x, y, r, anh, o = {}) {                      // vành kính hiển vi
    g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = '#0d0908'; g.fill(); g.clip(); if (o.cu) g.drawImage(o.cu, x - r, y - r, 2 * r, 2 * r); if (o.k != null) g.globalAlpha = o.k; g.drawImage(anh, x - r, y - r, 2 * r, 2 * r); g.globalAlpha = 1;
    const q = g.createRadialGradient(x - r * 0.25, y - r * 0.3, r * 0.4, x, y, r); q.addColorStop(0, 'rgba(255,255,255,.07)'); q.addColorStop(0.7, 'rgba(20,10,6,0)'); q.addColorStop(1, 'rgba(20,10,6,.62)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore();
    g.beginPath(); g.arc(x, y, r + 5, 0, TAU); g.lineWidth = 10; g.strokeStyle = ngang(g, x - r, x + r, '#2b211d', '#a08a78', '#3a2c26', '#1b1412'); g.stroke();
    g.beginPath(); g.arc(x, y, r + 10, 0, TAU); g.lineWidth = 1.5; g.strokeStyle = '#120c0a'; g.stroke();
  }

  /* ===== HÌNH SẢN PHẨM ===== vẽ quanh (0,0), khung khoảng 100 × 70 */
  function sanPham(g, id, T = 20, o = {}) {
    const lanh = T < 480, k1 = lanh ? '#c3ced2' : nhiet(T + 160), k2 = lanh ? '#7f8c91' : nhiet(T), k3 = lanh ? '#434b4e' : nhiet(T - 160);
    const N = (a, b) => ngang(g, a, b, k3, k1, k2, k3), D = (a, b) => doc(g, a, b, k1, k2, k3);
    g.save(); g.lineJoin = 'round';
    switch (id) {
      case 'nap-ho-ga':
        bauDuc(g, 0, 8, 46, 22, k3); bauDuc(g, 0, 0, 46, 22, D(-22, 22)); g.strokeStyle = k3; g.lineWidth = 2; bauDuc(g, 0, 0, 38, 17.5); g.stroke(); bauDuc(g, 0, 0, 16, 7); g.stroke();
        for (let i = 0; i < 12; i++) { const a = i * TAU / 12; net(g, [[cos(a) * 19, sin(a) * 8.6], [cos(a) * 34, sin(a) * 15.6]], k3, 2.4); } bauDuc(g, -26, 0, 3.4, 1.8, '#17100e'); bauDuc(g, 26, 0, 3.4, 1.8, '#17100e'); break;
      case 'thep-cay':
        for (let i = 0; i < 3; i++) { const y = -18 + i * 17; hop(g, -50, y, 100, 11, 5, D(y, y + 11)); for (let j = 0; j < 11; j++) net(g, [[-45 + j * 9, y + 9.5], [-40 + j * 9, y + 1.5]], k3, 2); } break;
      case 'truc-may':
        [[-50, 18, 9], [-32, 26, 14], [-6, 34, 19], [28, 22, 11]].forEach(([x, w, h]) => { g.fillStyle = D(-h, h); g.fillRect(x, -h, w, h * 2); }); g.fillStyle = k3; g.fillRect(-44, -3, 9, 5); g.fillRect(33, -4, 12, 6); break;
      case 'ton-xe':
        g.beginPath(); g.moveTo(-48, 20); g.quadraticCurveTo(-44, -20, -8, -22); g.quadraticCurveTo(38, -24, 48, 4); g.lineTo(48, 14); g.quadraticCurveTo(30, 2, 0, 4); g.quadraticCurveTo(-30, 6, -40, 24); g.closePath(); g.fillStyle = D(-22, 22); g.fill(); net(g, [[-34, 4], [-22, -10], [4, -13], [36, -6]], 'rgba(255,255,255,.5)', 2); break;
      case 'day-cap':
        for (let i = 0; i < 5; i++) { bauDuc(g, 0, 16 - i * 8, 40, 13); g.strokeStyle = i % 2 ? k2 : k1; g.lineWidth = 6; g.stroke(); g.strokeStyle = k3; g.lineWidth = 1; bauDuc(g, 0, 19 - i * 8, 40, 13); g.stroke(); } net(g, [[40, -14], [46, 6], [44, 26]], k1, 4); break;
      case 'dao-lo-xo':
        g.beginPath(); g.moveTo(-50, -14); g.lineTo(18, -14); g.lineTo(18, 2); g.quadraticCurveTo(-30, 4, -50, -14); g.fillStyle = D(-14, 3); g.fill(); hop(g, 18, -15, 30, 11, 4, '#6b4630');
        g.strokeStyle = k2; g.lineWidth = 4.5; g.beginPath(); for (let i = 0; i <= 64; i++) { const x = -36 + i * 1.12, y = 20 + 10 * sin(i * 0.62); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); break;
      case 'ong-dau': case 'ong-hoi': {
        const r = id === 'ong-hoi' ? 24 : 21, l = id === 'ong-hoi' ? 11 : 16; g.fillStyle = D(-r, r); g.fillRect(-42, -r, 84, r * 2); bauDuc(g, -42, 0, 9, r, D(-r, r)); bauDuc(g, 42, 0, 9, r, k1); bauDuc(g, 42, 0, 9 * l / r, l, '#130d0b');
        if (id === 'ong-hoi') { for (const x of [-22, 12]) { g.fillStyle = k3; g.fillRect(x, -r - 5, 7, r * 2 + 10); } } break;
      }
      case 'bon-inox':
        hop(g, -30, -30, 60, 54, 12, N(-30, 30)); bauDuc(g, 0, -28, 24, 6, k1); net(g, [[-20, 24], [-24, 36]], k2, 4); net(g, [[20, 24], [24, 36]], k2, 4); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(-19, -20, 4, 36); hop(g, 10, 4, 12, 9, 2, k3); break;
      case 'mui-khoan':
        g.save(); g.rotate(-0.5); hop(g, 18, -8, 34, 16, 2, D(-8, 8)); g.beginPath(); g.moveTo(-52, 0); g.lineTo(-42, -9); g.lineTo(18, -9); g.lineTo(18, 9); g.lineTo(-42, 9); g.closePath(); g.fillStyle = D(-9, 9); g.fill();
        for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-40 + i * 15, 9); g.quadraticCurveTo(-28 + i * 15, 4, -30 + i * 15, -9); g.strokeStyle = k3; g.lineWidth = 5; g.stroke(); } g.restore(); break;
      default: phoi(g, -46, -14, 92, 28, T);
    }
    g.restore();
  }
  function banh(g, x, y, r, goc = 0) { tronDay(g, x, y, r, '#171210'); tronDay(g, x, y, r * 0.62, '#9aa3a6'); for (let i = 0; i < 5; i++) net(g, [[x, y], [x + cos(goc + i * TAU / 5) * r * 0.58, y + sin(goc + i * TAU / 5) * r * 0.58]], '#4a4442', r * 0.14); tronDay(g, x, y, r * 0.18, '#2a2422'); }

  goc.VE = { kep, so, bam, rgb, nhiet, hexRgb, tron, sang, chu, rong, hop, duong, net, tronDay, bauDuc, ngang, doc, quang, VO, LANH, xuong, tha, hat, deu, tiaLua, khoi, lua, dong, phoi, nut, teVi, kinh, sanPham, banh, TAU };
})(window);
