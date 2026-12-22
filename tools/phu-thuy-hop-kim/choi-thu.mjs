// Chơi thử cả 10 đơn qua giao diện: node tools/phu-thuy-hop-kim/choi-thu.mjs [--anh]
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire('/'), { chromium } = require('playwright');
const GOC = fileURLToPath(new URL('../../public', import.meta.url)), anh = process.argv.includes('--anh'), ANH = '/tmp/anh';
if (anh) await mkdir(ANH, { recursive: true });
const LOAI = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const may = createServer(async (q, a) => {
  try { let p = normalize(decodeURIComponent(q.url.split('?')[0])); if (p.endsWith('/')) p += 'index.html'; const d = await readFile(join(GOC, p)); a.writeHead(200, { 'content-type': LOAI[extname(p)] || 'application/octet-stream' }); a.end(d); } catch { a.writeHead(404); a.end(); }
}).listen(0); await new Promise((r) => may.once('listening', r));
const URL_ = `http://127.0.0.1:${may.address().port}/tro-choi/phu-thuy-hop-kim/`;
const br = await chromium.launch(); let hong = 0; const bao = (x) => { hong++; console.log('  HỎNG ' + x); };

const chi = (process.argv.find((x) => x.startsWith('--rong=')) || '').slice(7); // --rong=390: chỉ chạy một cỡ màn hình
for (const [w, h] of [[1366, 800], [390, 844], [360, 740]].filter((x) => !chi || String(x[0]) === chi)) {
  console.log(`\n== ${w}×${h}`);
  const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 800, isMobile: w < 800 }), t = await ctx.newPage();
  await t.route('**/static.cloudflareinsights.com/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
  t.on('console', (m) => m.type() === 'error' && bao(`console: ${m.text()}`)); t.on('pageerror', (e) => bao(`lỗi trang: ${e.message}`));
  const soat = async (o) => {
    const x = await t.evaluate(() => {
      const w = document.documentElement.clientWidth, thua = [...document.querySelectorAll('body *')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && b.right > w + 1 && !e.closest('.an') && getComputedStyle(e).visibility !== 'hidden'; }).slice(0, 3).map((e) => e.className || e.tagName);
      const nho = [...document.querySelectorAll('button,input,a')].filter((e) => { const b = e.getBoundingClientRect(); return b.width && !e.closest('p,.ray') && (b.height < 43.5 || b.width < 40); }).slice(0, 3).map((e) => `${e.className}|${e.textContent.slice(0, 16)}`);
      return { tran: document.documentElement.scrollWidth - w, thua, nho };
    });
    if (x.tran > 0 || x.thua.length) bao(`${o}: tràn ngang ${x.tran}px ${x.thua}`); if (x.nho.length) bao(`${o}: vùng chạm nhỏ ${x.nho}`);
  };
  const chup = async (ten, cho = 900) => { if (!anh) return; await t.waitForTimeout(cho); await t.screenshot({ path: `${ANH}/${w}-${ten}.png` }); };
  await t.goto(URL_); await t.waitForSelector('.khuon'); await t.click('[data-l="tieng"]'); await soat('trang đầu'); await chup('dau');
  const dons = await t.evaluate(() => DL.DON.map((d) => ({ id: d.id, mau: d.mau, ndt: d.mauNdt || null }))), sao = [];
  for (const [i, d] of dons.entries()) {
    if (!(await t.$(`.khuon [data-x="${d.id}"]:not([disabled])`))) { bao(`${d.id}: đơn chưa mở`); break; }
    await t.click(`.khuon [data-x="${d.id}"]`); await t.waitForSelector('.phieu'); await soat(`${d.id} phiếu`); if (i === 6) await chup('phieu');
    await t.click('[data-l="vao"]:not([data-x])'); await t.waitForSelector('.choi');
    if (i === 0) { await chup('huong-dan', 500); for (let k = 0; k < 4; k++) await t.click('.chi [data-l="hd"]:last-child'); if (await t.$('.chi')) bao('hướng dẫn không đóng'); }
    await t.evaluate((m) => PTHK.datMe(m), d.mau);
    for (let b = 0; b < 14; b++) {
      const s = await t.evaluate(() => { const x = PTHK.trangThai(); return { manh: x.manh, tram: x.tram, con: x.con }; }); if (s.manh !== 'choi') break;
      await t.waitForTimeout(60); await soat(`${d.id} trạm ${s.tram}.${s.con}`); await chup(`${String(i + 1).padStart(2, '0')}-${d.id}-${s.tram}${s.con}`, s.tram === 0 ? 1800 : 500);
      if (i === 1 && s.tram === 0 && s.con === 1) { // bấm Thổi rồi Dừng bằng nút thật
        await t.evaluate(() => { const m = structuredClone(DL.DON[1].mau); m.nau.thoiOxy = 0; PTHK.datMe(m); }); await t.click('[data-l="thoi"]'); await t.waitForTimeout(2200); await chup('02-dang-thoi', 0); await t.click('[data-l="thoi"]');
        const x = await t.evaluate(() => PTHK.trangThai().me.nau.thoiOxy); if (x < 15 || x > 60) bao(`nút Thổi dừng ở ${x} %`); await t.evaluate(() => PTHK.datMe(DL.DON[1].mau));
      }
      if (anh && i === 2 && s.tram === 4) { await t.click('[data-l="nung"]'); await chup('03-nung', 1100); await chup('03-nhung', 900); await t.waitForTimeout(1500); }
      if (s.tram === 5) {
        if (await t.$('[data-l="het"]')) { await t.click('[data-l="may"][data-x="va"]'); await t.click('[data-l="het"]'); }
        if (d.ndt && s.con === 1) { await t.click(`[data-l="pp"][data-x="${d.ndt.pp}"]`); if (d.ndt.pp === 'UT') { await t.focus('#r-x'); for (let k = 0; k < 100; k++) await t.keyboard.press('ArrowRight'); } await soat(`${d.id} NDT`); await chup(`${String(i + 1).padStart(2, '0')}-${d.id}-ndt`, 3500); await t.click(`[data-l="kl"][data-x="${d.ndt.ketLuan}"]`); }
      }
      await t.click('[data-l="toi"]');
    }
    await t.waitForSelector('.kq'); await t.click('[data-l="gkt"]'); await soat(`${d.id} kết quả`); if (anh) { await t.evaluate(() => scrollTo(0, 0)); await chup(`${String(i + 1).padStart(2, '0')}-${d.id}-kq`, 2600); }
    const s = await t.evaluate((id) => PTHK.trangThai().sao[id], d.id); sao.push(s); if (s !== 3) bao(`${d.id}: được ${s} sao`);
    await t.click('.kq [data-l="ve"]'); await t.waitForSelector('.khuon');
  }
  console.log('  sao: ' + sao.join(' '));
  // làm hỏng: gang trắng phải thua, có nút về trạm
  await t.click('.khuon [data-x="nap-ho-ga"]'); await t.click('[data-l="vao"]:not([data-x])'); await t.evaluate(() => PTHK.datMe(DL.DON[0].bay[1].me)); for (let k = 0; k < 9 && await t.$('.choi'); k++) await t.click('[data-l="toi"]');
  await soat('hỏng'); await chup('hong', 3000); if (!(await t.$('.loi [data-l="sua"]'))) bao('màn thua thiếu nút sửa'); await t.click('.loi [data-l="sua"]'); await t.waitForSelector('.choi'); await t.click('.hud [data-l="ve"]'); await t.waitForSelector('.khuon');
  // hydro nằm trong thép: máy siêu âm phải thấy, kết luận loại thì được về trạm tinh luyện
  await t.click('.khuon [data-x="ong-dau"]'); await t.click('[data-l="vao"]:not([data-x])'); await t.evaluate(() => PTHK.datMe(DL.DON[6].bay[0].me)); await t.click('.ray [data-x="5"]'); await t.click('[data-l="con"][data-x="1"]'); await t.click('[data-l="pp"][data-x="UT"]'); await t.focus('#r-x'); for (let k = 0; k < 28; k++) await t.keyboard.press('ArrowRight');
  if (!/xung lạ/.test(await t.getAttribute('#cv', 'aria-label'))) bao('siêu âm không thấy khuyết tật'); await chup('ndt-loi', 300); await t.click('[data-l="kl"][data-x="loai"]'); await t.waitForSelector('dialog .chinh'); await soat('hộp thoại loại'); await t.click('dialog .chinh'); if (await t.evaluate(() => PTHK.trangThai().tram) !== 1) bao('loại xong không về trạm tinh luyện'); await t.click('.hud [data-l="ve"]'); await t.waitForSelector('.khuon');
  // mức Kỹ sư: chưa thử thì chưa biết
  await t.click('[data-l="muc"][data-x="ky-su"]'); await t.click('.khuon [data-x="truc-may"]'); await t.click('[data-l="vao"]:not([data-x])'); const che = await t.textContent('.bao ul'); if (!/Chưa thử/.test(che)) bao('mức Kỹ sư lộ kết quả'); await t.click('.ray [data-x="5"]'); await t.click('[data-l="may"][data-x="keo"]'); await t.waitForTimeout(3500); await chup('ky-su', 0); if (!/MPa/.test(await t.textContent('.bao ul'))) bao('thử kéo xong không hiện số'); await t.click('.hud [data-l="ve"]'); await t.waitForSelector('.khuon'); await t.click('[data-l="muc"][data-x="tap-su"]');
  // lò tự do, sổ phép
  await t.click('.dau [data-l="tu-do"]'); await t.waitForSelector('.choi'); await t.evaluate(() => PTHK.datMe(DL.DON[4].mau)); for (let k = 0; k < 14 && await t.$('.choi'); k++) { await soat('tự do ' + k); await t.click('[data-l="toi"]'); }
  await t.waitForSelector('.bang'); await soat('ra lò'); await chup('ra-lo'); await t.click('[data-l="sua"]'); await t.click('.hud [data-l="so"]'); await t.waitForSelector('dialog.so'); for (const k of ['lo', 'nt', 'cd', 'pha', 'vl']) { await t.click(`dialog.so [data-t="${k}"]`); await soat('sổ ' + k); await chup('so-' + k, 700); } await t.click('dialog.so [data-dong]');
  await t.reload(); const giu = await t.evaluate(() => Object.keys(PTHK.trangThai().sao).length); if (giu !== 10) bao(`tải lại chỉ còn ${giu} đơn`); await chup('dau-xong');
  await ctx.close();
}
{ // giảm chuyển động: cảnh tĩnh vẫn vẽ, không lỗi
  const c = await br.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }), t = await c.newPage(); t.on('pageerror', (e) => bao(`giảm chuyển động: ${e.message}`)); await t.route('**/static.cloudflareinsights.com/**', (r) => r.abort());
  await t.goto(URL_); await t.click('.khuon [data-x="nap-ho-ga"]'); await t.click('[data-l="vao"]'); await t.waitForTimeout(200); const v = await t.evaluate(() => { const c = document.querySelector('#cv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 400) n += d[i] > 200; return n; }); if (v < 20) bao('giảm chuyển động: cảnh trống'); await c.close();
}
await br.close(); may.close(); console.log(hong ? `\nCòn ${hong} chỗ hỏng` : '\nChơi thử đạt, không lỗi'); process.exit(hong ? 1 : 0);
