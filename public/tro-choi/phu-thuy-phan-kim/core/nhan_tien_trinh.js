/* nhan_tien_trinh.js — nhận tiến trình chơi từ địa chỉ cũ phankim.hlvsuckhoe.com.
   Trang cũ chuyển hướng kèm "#luu=<JSON đã mã hoá URL>". Phần sau dấu # không gửi lên máy chủ.
   Chỉ nạp khi địa chỉ mới chưa có kết quả nào, và chỉ nhận đúng các trường, đúng kiểu dữ liệu. */
(function () {
  'use strict';
  var KEY = 'hocvien-phan-kim-v2', DAU = '#luu=';
  if (location.hash.indexOf(DAU) !== 0) return;
  var laNhom = function (v) { return !!v && typeof v === 'object' && !Array.isArray(v); };
  var coKetQua = function (s) { return laNhom(s) && (Object.keys(s.best || {}).length > 0 || Object.keys(s.read || {}).length > 0 || s.quiz > 0); };
  var maHopLe = function (k) { return /^[\w-]{1,40}$/.test(k) && k !== '__proto__'; };
  try {
    var s = JSON.parse(decodeURIComponent(location.hash.slice(DAU.length)));
    var cu = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (laNhom(s) && !coKetQua(cu)) {
      var sach = { best: {}, read: {} };
      ['agreed', 'unlockAll', 'finaleSeen', 'adult'].forEach(function (k) { if (typeof s[k] === 'boolean') sach[k] = s[k]; });
      if (typeof s.name === 'string') sach.name = s.name.slice(0, 40);
      if (Number.isFinite(s.quiz)) sach.quiz = s.quiz;
      if (laNhom(s.read)) Object.keys(s.read).filter(maHopLe).forEach(function (k) { sach.read[k] = 1; });
      if (laNhom(s.best)) Object.keys(s.best).filter(maHopLe).forEach(function (k) {
        var b = s.best[k], m = {};
        if (!laNhom(b) || !Number.isFinite(b.xp)) return;
        Object.keys(b).filter(maHopLe).forEach(function (t) {
          if (Number.isFinite(b[t])) m[t] = b[t];
          else if (typeof b[t] === 'string') m[t] = b[t].replace(/[<>&"']/g, '').slice(0, 60);
        });
        sach.best[k] = m;
      });
      localStorage.setItem(KEY, JSON.stringify(sach));
    }
  } catch (e) { /* dữ liệu hỏng hoặc trình duyệt chặn lưu: chơi từ đầu */ }
  history.replaceState(null, '', location.pathname + location.search);
})();
