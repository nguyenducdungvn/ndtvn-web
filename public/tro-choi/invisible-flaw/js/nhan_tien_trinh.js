/* nhan_tien_trinh.js — nhận tiến trình chơi từ địa chỉ cũ hvflaw.hlvsuckhoe.com.
   Trang cũ chuyển hướng kèm "#luu=<JSON đã mã hoá URL>". Phần sau dấu # không gửi lên máy chủ.
   Chỉ nạp khi trình duyệt chưa có tiến trình ở địa chỉ mới, để không ghi đè. */
(function () {
  'use strict';
  const KEY = 'invisible-flaw-v1', DAU = '#luu=';
  if (!location.hash.startsWith(DAU)) return;
  const laNhom = v => !!v && typeof v === 'object' && !Array.isArray(v);
  try {
    const s = JSON.parse(decodeURIComponent(location.hash.slice(DAU.length)));
    const cu = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (laNhom(s) && !(cu && cu.name)) {
      const sach = {};
      if (typeof s.name === 'string') sach.name = s.name.slice(0, 30);
      for (const k of ['money', 'rep', 'runs']) if (Number.isFinite(s[k])) sach[k] = s[k];
      for (const k of ['certs', 'done', 'atlas', 'cards', 'acad']) if (laNhom(s[k])) sach[k] = s[k];
      if (Array.isArray(s.log)) sach.log = s.log;
      localStorage.setItem(KEY, JSON.stringify(sach));
    }
  } catch (e) { /* dữ liệu hỏng hoặc trình duyệt chặn lưu: chơi từ đầu */ }
  history.replaceState(null, '', location.pathname + location.search);
})();
