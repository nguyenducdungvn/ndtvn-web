/* Phù Thuỷ Hợp Kim · âm thanh tổng hợp bằng WebAudio, không tệp âm. Mặc định tắt. */
(function (goc) {
  'use strict';
  let ac = null, chinh = null, on = null, bat = false, nen = null, tenNen = '', hen = 0;
  function dung() {
    if (ac) return true; const K = goc.AudioContext || goc.webkitAudioContext; if (!K) return false;
    ac = new K(); chinh = ac.createGain(); chinh.gain.value = 0.5; chinh.connect(ac.destination);
    on = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = on.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return true;
  }
  function on_(kieu, f, q, a, dai, f2) {                         // tiếng ồn lọc: lửa, xèo, va đập
    const s = ac.createBufferSource(), l = ac.createBiquadFilter(), v = ac.createGain(), t = ac.currentTime; s.buffer = on; s.loop = true; l.type = kieu; l.frequency.setValueAtTime(f, t); l.Q.value = q;
    if (dai) { if (f2) l.frequency.exponentialRampToValueAtTime(f2, t + dai); v.gain.setValueAtTime(a, t); v.gain.exponentialRampToValueAtTime(0.0008, t + dai); } else { v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(a, t + 0.5); }
    s.connect(l).connect(v).connect(chinh); s.start(t, Math.random()); if (dai) s.stop(t + dai + 0.05); return { s, v };
  }
  function not(f, a, dai, tre = 0, dang = 'sine', f2) { const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + tre; o.type = dang; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dai); v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(a, t + 0.012); v.gain.exponentialRampToValueAtTime(0.0006, t + dai); o.connect(v).connect(chinh); o.start(t); o.stop(t + dai + 0.05); }
  const TIENG = {
    bam: () => not(420, 0.07, 0.07, 0, 'triangle'), tha: () => { not(240 + Math.random() * 120, 0.16, 0.18, 0, 'sine', 90); on_('bandpass', 2600, 1, 0.05, 0.16); },
    bua: () => { not(150, 0.5, 0.22, 0, 'sine', 48); not(1180, 0.11, 0.5, 0, 'triangle'); not(1910, 0.06, 0.34, 0, 'triangle'); on_('lowpass', 900, 1, 0.3, 0.14); },
    can: () => on_('lowpass', 260, 2, 0.4, 0.6, 120), xeo: () => { on_('highpass', 1800, 0.6, 0.34, 2.6, 5200); on_('bandpass', 700, 1, 0.22, 1.2, 240); },
    dut: () => { not(900, 0.2, 0.09, 0, 'square', 160); on_('highpass', 1200, 1, 0.4, 0.2); }, sao: (i = 0) => [784, 988, 1319].slice(0, 2 + i).forEach((f, j) => not(f * (1 + i * 0.12), 0.16, 0.9, j * 0.08)),
    phep: () => [523, 659, 784, 1047].forEach((f, j) => not(f, 0.1, 0.8, j * 0.07, 'triangle')), hong: () => { not(196, 0.2, 0.5, 0, 'sawtooth', 98); not(147, 0.16, 0.7, 0.16, 'sawtooth', 73); },
  };
  const NEN = { lua: ['lowpass', 210, 0.7, 0.34], ho: ['bandpass', 130, 5, 0.5], gio: ['bandpass', 900, 0.7, 0.2], soi: ['lowpass', 420, 2, 0.2], xuong: ['lowpass', 120, 0.7, 0.16] };
  function dungNen() { if (nen) { const n = nen; nen = null; try { n.v.gain.cancelScheduledValues(ac.currentTime); n.v.gain.setTargetAtTime(0, ac.currentTime, 0.14); n.s.stop(ac.currentTime + 0.9); } catch (e) { /* đã dừng */ } } clearInterval(hen); }
  function datNen(ten) { if (ten === tenNen && nen) return; tenNen = ten; if (!bat || !ac) return; dungNen(); if (!NEN[ten]) return; nen = on_(...NEN[ten]); if (ten === 'ho') hen = setInterval(() => { if (!document.hidden) on_('highpass', 2400, 1, 0.05 + Math.random() * 0.08, 0.05 + Math.random() * 0.06); }, 95); }
  goc.AMTHANH = {
    dat(b) { bat = b; if (b && dung()) { ac.resume(); const n = tenNen; tenNen = ''; datNen(n || 'xuong'); } else if (ac) dungNen(); },
    phat(ten, x) { if (bat && dung()) { if (ac.state === 'suspended') ac.resume(); try { TIENG[ten](x); } catch (e) { /* mất tiếng còn hơn hỏng cuộc chơi */ } } }, nen: datNen,
  };
  document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : bat && ac.resume(); });
})(window);
