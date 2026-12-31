// Máy đếm lượt xem cho ndtvn.com (Cloudflare Worker + D1).
// POST /dem  {p: đường dẫn, s: mã phiên ngẫu nhiên, n: 1 nếu chỉ là nhịp "đang xem"}
// GET  /thong-ke  → số liệu tổng hợp 30 ngày + 20 trang xem nhiều nhất
const NGUON = ['https://ndtvn.com', 'https://www.ndtvn.com', 'http://localhost:4321'];
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|curl|wget|python|monitor/i;
const PHUT_DANG_XEM = 5;

// Kho D1: có liên kết DEM thì dùng kho chung my-webs-traffic-db, bảng mang tiền tố ndtvn_;
// chưa có thì dùng kho riêng cũ (DB). Gỡ liên kết DEM là quay về kho cũ.
const kho = (env) => !env.DEM ? env.DB : {
  prepare: (s) => env.DEM.prepare(s.replace(/\b(FROM|INTO|UPDATE|EXISTS)\s+(luot_trang|luot_ngay|dang_xem|khach_ngay)\b/g, '$1 ndtvn_$2')),
  batch: (x) => env.DEM.batch(x),
};

const ngayVN = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);

function cors(req) {
  const o = req.headers.get('Origin');
  return {
    'Access-Control-Allow-Origin': NGUON.includes(o) ? o : NGUON[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
  };
}
const json = (req, data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...cors(req) } });

async function soLieu(db, p) {
  const nay = Date.now(), ngay = ngayVN();
  const [a, b, c, d] = await db.batch([
    db.prepare('SELECT so FROM luot_trang WHERE duong_dan = ?').bind(p),
    db.prepare('SELECT so FROM luot_trang WHERE duong_dan = ?').bind('*'),
    db.prepare('SELECT so FROM luot_ngay WHERE ngay = ?').bind(ngay),
    db.prepare('SELECT COUNT(*) AS so FROM dang_xem WHERE luc > ?').bind(nay - PHUT_DANG_XEM * 60e3),
  ]);
  const so = (r) => r.results[0]?.so ?? 0;
  return { trang: so(a), tong: so(b), homNay: so(c), dangXem: Math.max(1, so(d)) };
}

async function dem(req, env) {
  let body;
  try { body = await req.json(); } catch { return json(req, { loi: 'du-lieu' }, 400); }
  if (!NGUON.includes(req.headers.get('Origin'))) return json(req, { loi: 'nguon' }, 403);
  let p = String(body.p || '/').toLowerCase().slice(0, 120);
  if (!/^\/(?!\/)[a-z0-9\-\/]*$/.test(p)) p = '/khac/';
  const s = String(body.s || '').slice(0, 40).replace(/[^\w-]/g, '');
  if (!s) return json(req, { loi: 'phien' }, 400);
  const db = kho(env), nay = Date.now(), ngay = ngayVN();
  const laBot = BOT.test(req.headers.get('User-Agent') || '');
  const lenh = [db.prepare('INSERT INTO dang_xem (phien, luc) VALUES (?, ?) ON CONFLICT(phien) DO UPDATE SET luc = excluded.luc').bind(s, nay)];
  if (!body.n && !laBot) {
    lenh.push(
      db.prepare('INSERT INTO luot_trang (duong_dan, so) VALUES (?, 1) ON CONFLICT(duong_dan) DO UPDATE SET so = so + 1').bind(p),
      db.prepare("INSERT INTO luot_trang (duong_dan, so) VALUES ('*', 1) ON CONFLICT(duong_dan) DO UPDATE SET so = so + 1"),
      db.prepare('INSERT INTO luot_ngay (ngay, so) VALUES (?, 1) ON CONFLICT(ngay) DO UPDATE SET so = so + 1').bind(ngay),
      db.prepare('INSERT OR IGNORE INTO khach_ngay (ngay, phien) VALUES (?, ?)').bind(ngay, s),
      db.prepare('UPDATE luot_ngay SET khach = (SELECT COUNT(*) FROM khach_ngay WHERE ngay = ?) WHERE ngay = ?').bind(ngay, ngay),
    );
  }
  if (laBot) lenh.shift();
  if (Math.random() < 0.05) {
    lenh.push(db.prepare('DELETE FROM dang_xem WHERE luc < ?').bind(nay - 30 * 60e3));
    lenh.push(db.prepare('DELETE FROM khach_ngay WHERE ngay < ?').bind(ngay));
  }
  if (lenh.length) await db.batch(lenh);
  return json(req, await soLieu(db, p));
}

async function thongKe(req, env) {
  const db = kho(env);
  const [ngay, trang] = await db.batch([
    db.prepare('SELECT ngay, so, khach FROM luot_ngay ORDER BY ngay DESC LIMIT 30'),
    db.prepare("SELECT duong_dan, so FROM luot_trang WHERE duong_dan != '*' ORDER BY so DESC LIMIT 20"),
  ]);
  return json(req, { ...(await soLieu(db, '*')), theoNgay: ngay.results, trangNhieuNhat: trang.results });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(req) });
    try {
      if (url.pathname === '/dem' && req.method === 'POST') return await dem(req, env);
      if (url.pathname === '/thong-ke' && req.method === 'GET') return await thongKe(req, env);
    } catch (e) {
      return json(req, { loi: 'may-chu' }, 500);
    }
    return json(req, { loi: 'khong-co' }, 404);
  },
};
