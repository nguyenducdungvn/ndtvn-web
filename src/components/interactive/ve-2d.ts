// Canvas 2D nét trên mọi mật độ điểm ảnh; toạ độ vẽ tính theo px CSS.
export function canvas2D(cv: HTMLCanvasElement, cao: (rong: number) => number, ve: (g: CanvasRenderingContext2D, W: number, H: number) => void) {
  const g = cv.getContext('2d')!;
  const lam = () => {
    const W = cv.clientWidth; if (!W) return;
    const H = cao(W), k = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(W * k), h = Math.round(H * k);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; cv.style.height = H + 'px'; }
    g.setTransform(k, 0, 0, k, 0, 0);
    g.clearRect(0, 0, W, H);
    ve(g, W, H);
  };
  new ResizeObserver(lam).observe(cv);
  document.fonts?.ready.then(lam);
  return lam;
}
export const PHONG = '"Be Vietnam Pro", system-ui, sans-serif';
