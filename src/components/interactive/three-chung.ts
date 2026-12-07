// Phần dùng chung cho minh hoạ 3D (M07, M08): Three.js chỉ được nạp bằng import() động trong khoiTaoCanh.
import type { WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Object3D } from 'three';

export type T3 = typeof import('three');

export const CAM = '#E8772E';
export const TAN30 = Math.tan(Math.PI / 6); // vát mép 30° mỗi bên (góc vát tổng 60°), minh hoạ khái niệm
export const NUA_DAI = 125; // nửa chiều dài tấm theo trục x (mm)
export const rad = (d: number) => (d * Math.PI) / 180;
export const deg = (r: number) => (r * 180) / Math.PI;
export const so = (x: number, n = 1) => x.toFixed(n).replace('.', ',');

export function coWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!((window as any).WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch {
    return false;
  }
}

export interface Canh {
  THREE: T3;
  scene: Scene;
  camera: PerspectiveCamera;
  renderer: WebGLRenderer;
  /** Yêu cầu vẽ lại (gộp nhiều lần gọi thành một khung hình). */
  ve(): void;
  /** Chạy hoạt ảnh: buoc trả về true nếu còn tiếp tục. */
  chay(buoc: (dtMs: number) => boolean): void;
  xoay(dGoc: number): void;
  thuPhong(heSo: number): void;
  datLai(): void;
}

export interface CauHinhCanh {
  tam: [number, number, number];
  khoangCach: number; // khoảng cách camera ban đầu
  rongNhin: number; // bề rộng cảnh nhìn thấy ở khoảng cách ban đầu (mm)
  phuongVi?: number;
  nangGoc?: number;
}

export async function khoiTaoCanh(canvas: HTMLCanvasElement, cfg: CauHinhCanh): Promise<Canh> {
  const THREE = await import('three');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 1, 3000);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a97aa, 1.7));
  const den = new THREE.DirectionalLight(0xffffff, 1.5);
  den.position.set(120, 220, 160);
  scene.add(den);

  const az0 = cfg.phuongVi ?? 0.5, el0 = cfg.nangGoc ?? 0.45;
  let az = az0, el = el0, dist = cfg.khoangCach;
  let dirty = true, raf = 0, hienThi = false, last = 0;
  let anim: ((dt: number) => boolean) | null = null;

  function datCamera() {
    const tanH = cfg.rongNhin / 2 / cfg.khoangCach;
    camera.fov = Math.min(75, deg(2 * Math.atan(tanH / camera.aspect)));
    camera.updateProjectionMatrix();
    const ce = Math.cos(el);
    camera.position.set(
      cfg.tam[0] + dist * Math.sin(az) * ce,
      cfg.tam[1] + dist * Math.sin(el),
      cfg.tam[2] + dist * Math.cos(az) * ce
    );
    camera.lookAt(cfg.tam[0], cfg.tam[1], cfg.tam[2]);
  }

  function vong(t: number) {
    raf = 0;
    if (!hienThi || document.hidden) { last = 0; return; }
    const dt = last ? Math.min(t - last, 100) : 16;
    last = t;
    let tiep = false;
    if (anim) { tiep = anim(dt); if (!tiep) anim = null; }
    if (dirty || tiep) {
      datCamera();
      renderer.render(scene, camera);
      dirty = false;
    }
    if (tiep) raf = requestAnimationFrame(vong); else last = 0;
  }
  function ve() {
    dirty = true;
    if (!raf && hienThi && !document.hidden) raf = requestAnimationFrame(vong);
  }
  function chay(buoc: (dt: number) => boolean) { anim = buoc; last = 0; ve(); }

  // Dừng khi khuất màn hình, vẽ lại khi quay lại
  new IntersectionObserver((ds) => {
    hienThi = ds[ds.length - 1].isIntersecting;
    if (hienThi && (dirty || anim)) ve();
  }, { rootMargin: '50px' }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && (dirty || anim)) ve(); });

  new ResizeObserver(() => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    ve();
  }).observe(canvas);

  // Kéo xoay: cảm ứng chỉ xoay khi kéo ngang (touch-action: pan-y để vẫn cuộn dọc được)
  canvas.style.touchAction = 'pan-y';
  let ptr: { id: number; x: number; y: number; xoay: boolean } | null = null;
  canvas.addEventListener('pointerdown', (e) => { ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, xoay: false }; });
  canvas.addEventListener('pointermove', (e) => {
    if (!ptr || e.pointerId !== ptr.id) return;
    const dx = e.clientX - ptr.x, dy = e.clientY - ptr.y;
    const chuot = e.pointerType === 'mouse';
    if (!ptr.xoay) {
      if ((Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) || (chuot && Math.abs(dx) + Math.abs(dy) > 3)) {
        ptr.xoay = true;
        try { canvas.setPointerCapture(e.pointerId); } catch { /* bỏ qua */ }
      } else return;
    }
    az -= dx * 0.008;
    if (chuot) el = Math.max(0.05, Math.min(1.3, el + dy * 0.006));
    ptr.x = e.clientX; ptr.y = e.clientY;
    ve();
  });
  const nha = () => { ptr = null; };
  canvas.addEventListener('pointerup', nha);
  canvas.addEventListener('pointercancel', nha);
  canvas.addEventListener('wheel', (e) => {
    if (!(e.ctrlKey || e.metaKey)) return; // cuộn bình thường vẫn cuộn trang
    e.preventDefault();
    thuPhong(e.deltaY > 0 ? 1.1 : 0.9);
  }, { passive: false });
  canvas.addEventListener('keydown', (e) => {
    const k = e.key;
    if (k === 'ArrowLeft') xoay(-0.2); else if (k === 'ArrowRight') xoay(0.2);
    else if (k === '+' || k === '=') thuPhong(0.9); else if (k === '-') thuPhong(1.1);
    else return;
    e.preventDefault();
  });

  function xoay(d: number) { az += d; ve(); }
  function thuPhong(k: number) {
    dist = Math.max(cfg.khoangCach * 0.45, Math.min(cfg.khoangCach * 1.5, dist * k));
    ve();
  }
  function datLai() { az = az0; el = el0; dist = cfg.khoangCach; ve(); }

  return { THREE, scene, camera, renderer, ve, chay, xoay, thuPhong, datLai };
}

/** Giải phóng hình học và vật liệu của một nhóm đối tượng rồi gỡ khỏi cảnh. */
export function huyNhom(g: Object3D) {
  g.traverse((o: any) => {
    o.geometry?.dispose?.();
    const m = o.material;
    if (Array.isArray(m)) m.forEach((x) => x.dispose()); else m?.dispose?.();
  });
  g.removeFromParent();
}

/** Tấm thép dày T (mm) có mối hàn giáp mối chữ V ở giữa (x = 0); mặt trên y = 0, đáy y = -T. */
export function taoTamHan(THREE: T3, T: number, Z = 70): Group {
  const nhom = new THREE.Group();
  const wt = T * TAN30;
  const L = NUA_DAI;
  const them = (pts: [number, number][], mau: string, op: number, thuTu: number) => {
    const sh = new THREE.Shape();
    pts.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y)));
    sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: Z, bevelEnabled: false });
    g.translate(0, 0, -Z / 2);
    const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: mau, transparent: true, opacity: op, depthWrite: false }));
    m.renderOrder = thuTu;
    nhom.add(m);
    nhom.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: '#3E4A5E' })));
  };
  them([[-L, 0], [-wt, 0], [0, -T], [-L, -T]], '#C9D3E0', 0.4, 0);
  them([[wt, 0], [L, 0], [L, -T], [0, -T]], '#C9D3E0', 0.4, 0);
  them([[-wt, 0], [wt, 0], [0, -T]], '#5F86B8', 0.55, 1);
  return nhom;
}

/**
 * Đầu dò góc thực tế hơn: nêm nhựa (ví dụ Rexolite) + tinh thể áp điện (hoặc mảng phần tử) dán trên mặt nghiêng,
 * vỏ, đầu nối cáp. Góc tới trong nêm tính theo định luật Snell: sin(i) = (v_nêm / v_ngang_thép) · sin(góc khúc xạ).
 * Điểm ra tia (index point) ở gốc toạ độ x = 0 trên mặt tấm; tia trong thép đi về phía +x.
 */
export const V_NEM = 2330, V_NGANG = 3230; // m/s, giá trị gần đúng dùng cho minh hoạ
export function gocToi(gocKhucXa: number) { return Math.asin(Math.min(1, (V_NEM / V_NGANG) * Math.sin(rad(gocKhucXa)))); }

export function taoDauDoGoc(THREE: T3, gocKhucXa: number, n = 1): { nhom: Group; phanTu: Mesh[] } {
  const nhom = new THREE.Group();
  const i = gocToi(gocKhucXa);
  const dx = Math.sin(i), dy = -Math.cos(i); // hướng tia trong nêm (xuống, về phía trước)
  const ux = Math.cos(i), uy = Math.sin(i); // dọc mặt dán tinh thể
  const s = n > 1 ? 18 : 15; // quãng đường tia trong nêm từ tâm tinh thể tới điểm ra tia
  const hw = n > 1 ? 9 : 5.5; // nửa bề rộng tinh thể / mảng
  const cx = -s * dx, cy = -s * dy;
  const ftx = cx + (hw + 3) * ux, fty = cy + (hw + 3) * uy;
  const fbx = cx - (cy / uy) * ux;
  const Lf = 6, W = 20;
  const sh = new THREE.Shape();
  [[fbx, 0], [Lf, 0], [Lf, fty], [ftx, fty]].forEach(([x, y], k) => (k ? sh.lineTo(x, y) : sh.moveTo(x, y)));
  sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth: W, bevelEnabled: false });
  g.translate(0, 0, -W / 2);
  const nem = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: '#E2C88A', transparent: true, opacity: 0.55, depthWrite: false }));
  nem.renderOrder = 3;
  nhom.add(nem);
  nhom.add(new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: '#7A6232' })));
  const gocMat = Math.atan2(uy, ux);
  const tai = (k: number) => [cx - dx * k, cy - dy * k] as const; // điểm lùi ra phía sau mặt dán (pháp tuyến ngoài = -hướng tia)
  // tinh thể hoặc mảng phần tử
  const phanTu: Mesh[] = [];
  const buoc = (2 * hw) / n;
  for (let k = 0; k < n; k++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(n > 1 ? buoc * 0.8 : 2 * hw, 1.2, n > 1 ? 26 : 14),
      new THREE.MeshLambertMaterial({ color: n > 1 ? '#163A69' : '#C9A227' }));
    m.rotation.z = gocMat;
    const t = -hw + (k + 0.5) * buoc;
    const [px, py] = tai(0.6);
    m.position.set(px + ux * t, py + uy * t, 0);
    nhom.add(m);
    phanTu.push(m);
  }
  // khối giảm chấn + vỏ
  const voDay = n > 1 ? 14 : 11;
  const vo = new THREE.Mesh(new THREE.BoxGeometry(2 * hw + 4, voDay, n > 1 ? 22 : 18), new THREE.MeshLambertMaterial({ color: '#2B3445' }));
  vo.rotation.z = gocMat;
  const [vx, vy] = tai(1.2 + voDay / 2);
  vo.position.set(vx, vy, 0);
  nhom.add(vo);
  // đầu nối cáp (BNC/Lemo) hoặc cáp mảng
  const dn = new THREE.Mesh(new THREE.CylinderGeometry(n > 1 ? 4 : 2.6, n > 1 ? 4 : 2.6, 9, 16), new THREE.MeshLambertMaterial({ color: n > 1 ? '#1A1F2B' : '#B8BEC7' }));
  const [nx, ny] = tai(1.2 + voDay + 4.5);
  dn.position.set(nx, ny, 0);
  dn.rotation.z = Math.atan2(-dy, -dx) - Math.PI / 2;
  nhom.add(dn);
  // tia trong nêm (sóng dọc) từ tâm tinh thể tới điểm ra tia
  nhom.add(ongTia(THREE, [cx, cy], [0, 0], 0.45, new THREE.MeshBasicMaterial({ color: CAM, transparent: true, opacity: 0.6 })));
  // vạch điểm ra tia trên hai mặt bên của nêm
  for (const z of [W / 2 + 0.2, -W / 2 - 0.2]) {
    const v = new THREE.Mesh(new THREE.BoxGeometry(0.8, 4, 0.2), new THREE.MeshBasicMaterial({ color: '#7A3A0C' }));
    v.position.set(0, 2, z);
    nhom.add(v);
  }
  return { nhom, phanTu };
}

/** Ống trụ mảnh nối hai điểm trong mặt phẳng xy (z = 0). */
export function ongTia(THREE: T3, a: [number, number], b: [number, number], r: number, mat: any): Mesh {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 0.001;
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), mat);
  m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0);
  m.rotation.z = Math.atan2(dy, dx) - Math.PI / 2;
  return m;
}

/** Cắt đường gấp khúc tại mép tấm x = NUA_DAI. */
export function catTheoX(pts: [number, number][]): [number, number][] {
  const L = NUA_DAI;
  const out: [number, number][] = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const a = out[out.length - 1], b = pts[i];
    if (b[0] <= L) { out.push(b); continue; }
    if (a[0] < L) { const t = (L - a[0]) / (b[0] - a[0]); out.push([L, a[1] + t * (b[1] - a[1])]); }
    break;
  }
  return out;
}
