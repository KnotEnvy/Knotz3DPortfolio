/** Coastal drive on the K-01 CRT. Art is drawn at native pixel resolution. */
export const width = 320;
export const height = 236;
export const horizon = 130;
export type Brush = CanvasRenderingContext2D;

export function layer(w = width, h = height): Brush {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  return ctx;
}

function rand(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function rect(c: Brush, color: string | CanvasGradient, x: number, y: number, w: number, h = 1) {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function gradient(c: Brush, y0: number, y1: number, stops: readonly string[]) {
  const fill = c.createLinearGradient(0, y0, 0, y1);
  stops.forEach((color, i) => fill.addColorStop(i / (stops.length - 1), color));
  return fill;
}

function nightSky() {
  const c = layer();
  const r = rand(703);
  const sky = gradient(c, 0, 114, ['#221957', '#6b3989', '#c84a7d', '#ff715b', '#ff9b40', '#ffd572']);
  rect(c, sky, 0, 0, width, 143);
  const glow = c.createRadialGradient(160, 84, 30, 160, 84, 125);
  glow.addColorStop(0, '#ffb139');
  glow.addColorStop(0.55, '#ff772633');
  glow.addColorStop(1, '#ff694900');
  rect(c, glow, 0, 0, width, 126);
  for (let i = 0; i < 126; i++) {
    const x = Math.floor(r() * 320);
    const y = Math.floor(r() * 54);
    if (i % 18 === 0) {
      rect(c, '#ffbaa8', x - 1, y, 3);
      rect(c, '#ffc796', x, y - 1, 1, 3);
    }
    rect(c, ['#ffc2a1', '#ffe7cf', '#cd8ca8', '#c5769a'][i % 4], x, y, 1);
  }

  // Each bank of clouds has flat-bottomed, sunlit steps and trailing wisps.
  function cloud(x: number, y: number, size: number, ink: string, edge: string) {
    for (let i = 0; i < size; i++) {
      const u = i / size;
      const h = Math.round(
        (Math.sin(u * Math.PI) ** 2 * (0.56 + 0.22 * Math.sin(0.35 * i)) +
          0.2 * Math.cos(19 * u) +
          0.09 * r()) *
          size *
          0.13,
      );
      if (h < 1) continue;
      rect(c, ink, x + i, y - h, 1, h);
      rect(c, edge, x + i, y, 1);
    }
    for (let i = 0; i < 4; i++) rect(c, edge, x - 10 + r() * size, y + 2 + r() * 3, 4 + r() * 26);
  }
  cloud(-43, 33, 124, '#633175', '#b54e8c');
  cloud(206, 27, 78, '#753977', '#d05b8d');
  cloud(256, 43, 132, '#743268', '#ed5b82');
  cloud(-15, 59, 119, '#af356c', '#ff8d72');
  cloud(82, 47, 44, '#e06772', '#ff9171');
  cloud(225, 57, 80, '#d74468', '#ff8559');
  cloud(192, 71, 148, '#e75858', '#ffa357');
  cloud(39, 77, 105, '#ed6054', '#ffb35e');
  const sun = gradient(c, 42, 111, ['#ffffcf', '#fff08f', '#ffc34c', '#ff7637']);
  for (let i = -37; i <= 37; i++) {
    if ((i >= -6 && i % 6 === 0) || (i > 8 && i % 6 === 1) || (i > 18 && i % 6 === 2)) continue;
    const x = Math.round(Math.sqrt(37 * 37 - i * i));
    rect(c, sun, 160 - x, 77 + i, 2 * x);
  }
  const horizonGlow = gradient(c, 90, 123, ['#ffb54d00', '#ffed8b']);
  rect(c, horizonGlow, 0, 90, width, 32);

  // Hotel towers on both shores. Keep the water and the sun unobstructed.
  function buildings(side: number, count: number, near: boolean) {
    let dx = -5;
    const base = near ? 123 : 116;
    const buildings = near ? ['#35205a', '#241a48', '#392057'] : ['#ad4264', '#ba4d62', '#ce5460'];
    for (let i = 0; i < count && dx < (near ? 114 : 143); i++) {
      const w = Math.floor(4 + r() * (near ? 15 : 9));
      const h = Math.floor((r() * (near ? 38 : 21) + 9) * (1 - dx / 162));
      const x = side === 1 ? dx : width - dx - w;
      const y = base - h;
      const col = buildings[i % buildings.length];
      rect(c, col, x, y, w, h + 1);
      if (w > 6 && i % 3 !== 0) {
        rect(c, col, x + 2, y - 3, w - 4, 4);
        rect(c, col, x + Math.floor(w / 2), y - 7, 1, 6);
        rect(c, '#ffb665', x + Math.floor(w / 2), y - 8, 1);
      }
      if (near) {
        rect(c, '#71346b', side === 1 ? x + w - 2 : x, y, 2, h);
        for (let j = 2; j < h; j += 4)
          for (let k = 2; k < w - 2; k += 3) {
            rect(c, r() > 0.7 ? '#ffaf51' : '#7b467e', x + k, y + j, 1 + r());
          }
      }
      dx += w + Math.floor(r() * 3);
    }
  }
  for (const near of [false, true]) for (const dir of [-1, 1]) buildings(dir, 32, near);

  rect(c, gradient(c, 116, 181, ['#f67062', '#97416b', '#341e55', '#181432']), 0, 116, width, 77);
  for (let i = 0; i < 500; i++) {
    const x = r() * width;
    const y = 116 + r() * 48;
    const color =
      Math.abs(x - 160) < 48 * (1 - (y - 116) / 78) ? '#ffd36c' : i % 2 ? '#ff967d99' : '#55245a77';
    rect(c, color, x, y, 1 + r() * 14);
  }
  return c.canvas;
}

// Pixel fronds drawn one leaflet at a time. The horizon stays legible between them.
function palm(seed: number, tall: number, lean: number) {
  const r = rand(seed);
  const c = layer(160, tall + 62);
  const ink = '#17132f';
  for (let i = 0; i < tall; i++) {
    const y = i / tall;
    const w = 3 + 4 * y;
    const x = 80 + lean * y * y - w * 0.5;
    rect(c, ink, x, 58 + i, w);
    if (i % 8 === 1) rect(c, '#442049', x, 58 + i, w * 0.7);
    if (i % 8 === 2) rect(c, ink, x - 1, 58 + i, w + 2);
  }
  for (const dir of [-1, 1]) {
    for (let i = 0; i < 7; i++) {
      const a = -0.98 + i * 0.34 + r() * 0.13;
      const len = 35 + Math.cos(a) * 19 + r() * 8;
      const fall = 14 + r() * 14;
      for (let j = 0; j < len; j++) {
        const u = j / len;
        const x = 80 + dir * Math.cos(a) * len * u;
        const y = 58 + (0.93 * Math.sin(a) * len + fall * (u - 0.43)) * u;
        rect(c, ink, x - 1, y - 1, 3 - u, 3 - u);
        if ((j % 2 === 0 || r() > 0.76) && j < len - 1) {
          const l = 1 + Math.sin(u * Math.PI) * (3 + r() * 10);
          const up = r() > 0.78 ? -0.43 : 1;
          for (let t = 0; t < l; t++) {
            rect(
              c,
              ink,
              x + dir * t * (0.63 - Math.sin(a) * up),
              y + t * (up * 0.9 + Math.sin(a) * 0.42),
              t < l * 0.45 ? 2 : 1,
            );
          }
        }
      }
    }
  }
  return c.canvas;
}

const asphalt = '#211936';
export function makeScenery() {
  const sky = nightSky();
  const trees = [palm(51, 116, -19), palm(35, 128, 25)];
  const ground = layer();
  for (let y = horizon; y < height; y++) {
    const d = (y - horizon) / (height - horizon);
    const w = 9 + 252 * d;
    rect(ground, '#241333', 160 - w - 26, y, w * 2 + 52);
    rect(ground, d < 0.15 ? '#a64b69' : d < 0.4 ? '#73305c' : '#592756', 160 - w, y, w * 2);
    rect(ground, asphalt, 160 - w * 0.885, y, w * 1.77);
    rect(ground, '#6e2c52', 160 - w * 0.27, y, w * 0.54);
    rect(ground, '#3b2046', 160 - w * 0.24, y, w * 0.48);
    if (d < 0.42) rect(ground, 'rgba(255,100,65,' + (0.48 - 1.13 * d) + ')', 160 - w * 0.8, y, w * 1.6);
    for (const dir of [-1, 1]) {
      rect(ground, '#ff9855', 160 + dir * w * 0.88 - d * 3, y, 1 + d * 4);
      rect(ground, '#6c3254', 160 + dir * w * 0.62 - d * 9, y, d * 9);
    }
  }
  return (c: Brush, t: number, idle: boolean) => {
    c.drawImage(sky, 0, 0);
    for (let k = 0; k < 4; k++) {
      const x = Math.round(174 + ((20 * k + t * 2) % 61));
      const y = Math.round(43 + k * 4 + 4 * Math.sin(t * 0.6 + k));
      const flap = Math.round(Math.sin(k + t * 3));
      rect(c, '#371337', x, y, 2);
      for (const dir of [-1, 1]) {
        rect(c, '#371337', x + dir * 1.5, y - 1, 2);
        rect(c, '#371337', x + dir * 3, y - 1 - flap, 2);
      }
    }
    const offsets = [0, 1, 2, 3];
    for (const k of offsets) {
      const size = [1, 0.72, 0.42, 0.32][k];
      const tr = trees[k % 2];
      const ypos = [189, 195, 158, 154][k];
      for (let i = 0; i < 2; i++) {
        const x = i === 0 ? [22, 62, 99, 114][k] : [290, 267, 238, 214][k];
        c.drawImage(
          i === 0 ? tr : trees[1 - (k % 2)],
          Math.round(x - 80 * size),
          Math.round(ypos - tr.height * size),
          Math.round(160 * size),
          Math.round(size * tr.height),
        );
      }
    }
    c.drawImage(ground.canvas, 0, 0);
    for (const dir of [-1, 1]) {
      for (let i = 0; i < 11; i++) {
        const v = ((i + t * (idle ? 1.75 : 4.6)) % 11) / 11;
        const p = v ** 2.45;
        const x = 160 + dir * (9 + 258 * p);
        const y = horizon + 106 * p;
        rect(c, '#19112e', x - 3 * p, y - 4 - 21 * p, 1 + 8 * p, 5 + 20 * p);
        rect(c, '#ff7845', x - 2 * p, y - 3 - 20 * p, 1 + 5 * p, 1 + 5 * p);
      }
      for (let y = horizon; y < height; y++) {
        const d = (y - horizon) / (height - horizon);
        const u = d ** 0.41 * 9 - t * (idle ? 1.52 : 4.8);
        const half = 9 + 252 * d;
        const x = 160 + dir * (half + 8);
        const dy = 3 + 16 * d;
        rect(c, '#1e1630', x - 2 - 5 * d, y - dy, 5 + 10 * d, 3 + 5 * d);
        rect(c, '#d75d62', x - 2 - 4 * d, y - dy, 5 + 8 * d, 1 + 1 * d);
        if (u - Math.floor(u) > 0.6) {
          rect(c, '#ffce96', 160 + dir * half * 0.295 - 3 * d, y, 1 + 5 * d);
          rect(c, '#f64342', 160 + dir * half * 0.95 - 8 * d, y, 2 + 14 * d);
        }
      }
    }
  };
}

// A hand-pixelled coupe. The windscreen reflects the last light on the water.
export function coupe(body = '#f43732', trim = '#ff8847', shadow = '#9e1741') {
  const c = layer(84, 40);
  const dark = '#140e26';
  const mirror = '#ffd888';
  rect(c, '#0b091e88', 0, 34, 84, 4);
  rect(c, dark, 5, 32, 74, 6);
  for (const x of [6, 64]) rect(c, '#0f0b1d', x, 23, 14, 16);
  rect(c, dark, 18, 0, 48, 1);
  for (let i = 0; i < 15; i++) {
    const x = 19 - Math.floor(i * 0.67);
    rect(c, dark, x - 2, i + 1, 88 - x * 2);
    rect(c, i === 0 ? mirror : trim, x, i + 1, 84 - x * 2);
    if (i > 1) {
      rect(c, dark, x + 2, i + 1, 80 - x * 2);
      rect(c, i % 3 ? '#392344' : '#a45175', x + 4, i + 1, 76 - x * 2);
      if (i % 3) rect(c, '#703354', x + 4, i + 1, (14 - i) * 1.28);
    }
  }
  rect(c, dark, 3, 14, 78, 19);
  rect(c, body, 5, 15, 74, 15);
  rect(c, trim, 6, 15, 72, 2);
  rect(c, mirror, 8, 15, 68);
  rect(c, shadow, 5, 25, 74, 5);
  rect(c, dark, 8, 19, 68, 9);
  rect(c, body, 5, 28, 74, 2);
  rect(c, shadow, 7, 31, 70, 2);
  rect(c, dark, 7, 33, 70, 3);
  rect(c, '#534157', 22, 33, 40, 2);
  for (const x of [1, 75]) {
    rect(c, dark, x, 9, 8, 6);
    rect(c, body, x, 9, 7, 3);
    rect(c, trim, x, 9, 7);
  }
  for (const x of [9, 20, 54, 65]) {
    rect(c, '#ff1250', x, 20, 10, 6);
    rect(c, '#ff5224', x + 1, 20, 8, 5);
    rect(c, '#ffefad', x + 1, 21, 8, 2);
    rect(c, '#ef522d', x + 1, 25, 8);
  }
  for (const x of [11, 65]) {
    rect(c, '#8b7381', x, 32, 8, 3);
    rect(c, '#3a2543', x + 1, 33, 6, 2);
  }
  rect(c, '#fdda94', 35, 21, 14, 5);
  rect(c, '#a34a52', 36, 23, 10);
  rect(c, '#f13b38', 32, 30, 20);
  return c.canvas;
}

const glyphs: Record<string, number[]> = {
  P: [30, 17, 17, 30, 16, 16, 16],
  R: [30, 17, 17, 30, 20, 18, 17],
  E: [31, 16, 16, 30, 16, 16, 31],
  S: [15, 16, 16, 14, 1, 1, 30],
  T: [31, 4, 4, 4, 4, 4, 4],
  A: [14, 17, 17, 31, 17, 17, 17],
  G: [15, 16, 16, 23, 17, 17, 15],
  O: [14, 17, 17, 17, 17, 17, 14],
  '1': [4, 12, 4, 4, 4, 4, 14],
  '2': [14, 17, 1, 2, 4, 8, 31],
  '3': [30, 1, 1, 14, 1, 1, 30],
  '!': [4, 4, 4, 4, 4, 0, 4],
  ' ': [0, 0, 0, 0, 0, 0, 0],
};

export function pixelText(c: Brush, msg: string, mid: number, y: number, scale: number, color = '#fff9cd') {
  const x0 = Math.floor(mid - (msg.length * 6 - 1) * scale * 0.5);
  for (const dy of [2, 0]) {
    c.fillStyle = dy ? '#3b1333' : color;
    for (let i = 0; i < msg.length; i++) {
      glyphs[msg[i]]?.forEach((row, j) => {
        for (let k = 0; k < 5; k++) {
          if (row & (16 >> k)) c.fillRect(x0 + (i * 6 + k) * scale, y + j * scale + dy, scale + 0.5, scale);
        }
      });
    }
  }
}

export function makeAttract() {
  const background = makeScenery();
  const car = coupe();
  return (c: Brush, time: number, steer = 0) => {
    background(c, time, true);
    const x = Math.round(120 + 4 * Math.sin(time * 0.8) + steer * 44);
    c.drawImage(car, x, 156);
    rect(c, '#180f2be6', 65, 199, 190, 28);
    pixelText(c, 'PRESS START', 164, 205, 2.1, '#fffde9');
    const nudge = Math.round(2.5 * Math.sin(time * 4));
    for (let j = 0; j < 6; j++) {
      rect(c, '#ff641f', 77 + nudge + j * 1.25, 206 + j, 2, 12 - j * 2);
    }
  };
}
