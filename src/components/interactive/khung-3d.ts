// Nối khung Khung3D.astro với cảnh Three.js (three chỉ tải khi minh hoạ sắp vào màn hình).
import { coWebGL, khoiTaoCanh } from './three-chung';
import type { Canh, CauHinhCanh, T3 } from './three-chung';

export async function ganKhung3D(goc: HTMLElement, cfg: CauHinhCanh): Promise<Canh | null> {
  const khung = goc.querySelector<HTMLElement>('.khung-3d')!;
  const xoay = goc.querySelector<HTMLElement>('.dk-xoay')!;
  const hong = () => {
    khung.classList.add('khong-webgl');
    khung.querySelector<HTMLElement>('.du-phong')!.hidden = false;
    xoay.hidden = true;
    return null;
  };
  if (!coWebGL()) return hong();
  let canh: Canh;
  try { canh = await khoiTaoCanh(khung.querySelector('canvas')!, cfg); } catch { return hong(); }
  const nut = (n: string, f: () => void) => xoay.querySelector(`[data-n="${n}"]`)!.addEventListener('click', f);
  nut('trai', () => canh.xoay(-0.3)); nut('phai', () => canh.xoay(0.3));
  nut('vao', () => canh.thuPhong(0.85)); nut('ra', () => canh.thuPhong(1.18)); nut('lai', () => canh.datLai());
  return canh;
}

/** Gọi khởi tạo khi phần tử sắp vào màn hình. */
export function khiSapThay(chon: string, f: (goc: HTMLElement) => void) {
  const io = new IntersectionObserver((ds) => ds.forEach((d) => {
    if (d.isIntersecting) { io.unobserve(d.target); f(d.target as HTMLElement); }
  }), { rootMargin: '300px' });
  document.querySelectorAll<HTMLElement>(chon).forEach((el) => io.observe(el));
}

/** Nhóm nút chọn một (aria-pressed). Trả về hàm đọc giá trị đang chọn. */
export function nhomNut(goc: HTMLElement, ten: string, khiDoi: () => void): () => string {
  const ds = [...goc.querySelectorAll<HTMLButtonElement>(`[data-nhom="${ten}"] button`)];
  ds.forEach((b) => b.addEventListener('click', () => {
    ds.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    khiDoi();
  }));
  return () => ds.find((b) => b.getAttribute('aria-pressed') === 'true')!.dataset.v!;
}

/** Thanh hình trụ nối hai điểm bất kỳ trong không gian. */
export function thanhNoi(THREE: T3, a: number[], b: number[], r: number, mat: any, r2 = r) {
  const A = new THREE.Vector3(...(a as [number, number, number])), B = new THREE.Vector3(...(b as [number, number, number]));
  const d = B.clone().sub(A), L = d.length() || 0.001;
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, L, 14), mat);
  m.position.copy(A).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return m;
}

/** Nhãn chữ ngắn luôn quay về người xem. */
export function nhanChu(THREE: T3, chu: string, co = 7, nen = '#1A1F2B') {
  const c = document.createElement('canvas'); c.width = c.height = 96;
  const g = c.getContext('2d')!;
  g.fillStyle = nen; g.beginPath(); g.arc(48, 48, 44, 0, 7); g.fill();
  g.fillStyle = '#fff'; g.font = '600 56px "Be Vietnam Pro", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(chu, 48, 52);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false }));
  s.scale.set(co, co, 1); s.renderOrder = 20;
  return s;
}

export const itDong = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
