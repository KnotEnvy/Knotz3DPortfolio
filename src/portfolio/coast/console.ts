import { height, makeAttract, width } from './art';
import { screen, lamp } from './projection.json';

// Map a flat pixel canvas to the four corners of the photographed CRT.
// The projection comes directly from the render camera (see scripts/art/console.py).
function placeScreen(canvas: HTMLElement, w: number, h: number) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = screen.map(([x, y]) => [x * w, y * h]);
  const ax = x1 - x2,
    bx = x3 - x2,
    cx = x0 - x1 + x2 - x3;
  const ay = y1 - y2,
    by = y3 - y2,
    cy = y0 - y1 + y2 - y3;
  const det = ax * by - ay * bx;
  if (!det) return;
  const p = (cx * by - cy * bx) / det,
    q = (cy * ax - cx * ay) / det;
  const matrix = [
    (x1 - x0 + p * x1) / width,
    (y1 - y0 + p * y1) / width,
    0,
    p / width,
    (x3 - x0 + q * x3) / height,
    (y3 - y0 + q * y3) / height,
    0,
    q / height,
    0,
    0,
    1,
    0,
    x0,
    y0,
    0,
    1,
  ];
  canvas.style.transform = 'matrix3d(' + matrix.join(',') + ')';
}

export function initConsole() {
  const cabinet = document.querySelector<HTMLElement>('.cabinet')!;
  const crt = cabinet.querySelector<HTMLElement>('.crt')!;
  const canvas = crt.querySelector('canvas')!;
  const context = canvas.getContext('2d');
  if (!context) return false;
  const c = context;
  c.imageSmoothingEnabled = false;
  let draw: ReturnType<typeof makeAttract> | undefined;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const lampEl = cabinet.querySelector<HTMLElement>('.led')!;
  lampEl.style.left = lamp[0] * 100 + '%';
  lampEl.style.top = lamp[1] * 100 + '%';

  new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    placeScreen(crt, width, height);
  }).observe(cabinet);
  let inView = false;
  let frameId = 0;
  let t = 0,
    prev = 0,
    until = 4.8;
  let lean = 0,
    target = 0;
  const lever = cabinet.querySelector<HTMLElement>('.lever')!;

  // The attract sequence settles to a still frame. Pointing into the cabinet
  // steers both the car and a real pivot, rendered at 17 angles in Blender.
  function tick(now: number) {
    frameId = 0;
    const moving = lean !== target;
    if (moving || now - prev >= 48) {
      const dt = Math.min(0.08, (now - prev) / 1000);
      t += dt;
      prev = now;
      lean += (target - lean) * (1 - Math.exp(-dt * 13));
      if (Math.abs(lean - target) < 0.006) lean = target;
      if (moving) {
        const position = Math.round(8 + lean * 8);
        lever.style.backgroundPositionX = (position / 16) * 100 + '%';
        lever.classList.toggle('tilting', position !== 8);
      }
      // A complete static screen is already in the hardware poster. Build
      // the pixel layers only when the display is in view and can animate.
      if (!draw) {
        draw = makeAttract();
        crt.classList.add('live');
      }
      draw(c, t, lean);
    }
    if (t < until || lean !== target) frameId = requestAnimationFrame(tick);
  }
  function refresh() {
    cancelAnimationFrame(frameId);
    frameId = 0;
    if (motion.matches) {
      target = lean = 0;
      lever.classList.remove('tilting');
      draw?.(c, 0);
    } else if (
      inView &&
      !document.hidden &&
      !document.querySelector('dialog[open]') &&
      (t < until || lean !== target)
    ) {
      frameId = requestAnimationFrame(tick);
    }
  }
  cabinet.addEventListener('pointermove', (event) => {
    if (motion.matches || event.pointerType === 'touch') return;
    const rect = cabinet.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    target = Math.max(-1, Math.min(1, (x - 0.515) * 3.4));
    until = t + 3;
    if (!frameId) refresh();
  });
  cabinet.addEventListener('pointerleave', () => {
    target = 0;
    if (!frameId) refresh();
  });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    refresh();
  }).observe(cabinet);
  document.addEventListener('visibilitychange', refresh);
  motion.addEventListener('change', refresh);
  document.querySelectorAll('dialog').forEach((el) => {
    new MutationObserver(refresh).observe(el, { attributes: true, attributeFilter: ['open'] });
  });
  return true;
}
