import { coupe, height, horizon, layer, makeScenery, pixelText, rect, width, type Brush } from './art';

const duration = 30;
const travelTime = 2.35;
const recordKey = 'knotz.coast.best';
const cardWidth = 66;
const cardHeight = 32;
const orange = '#ff652a';
type Phase = 'countdown' | 'drive' | 'paused' | 'end';

interface Gate {
  at: number;
  lane: number;
  car: number;
  variant: number;
  passed?: boolean;
}

function makeCourse(): Gate[] {
  const course: Gate[] = [];
  let lane = 0;
  for (let at = 2.7; at < duration - 0.2; at += 1.5 - at / 45) {
    // Prize lanes change by at most one lane. A perfect run is always possible.
    const dir = lane === 0 ? (Math.random() < 0.5 ? -1 : 1) : -lane;
    if (!course.length || Math.random() < 0.8) lane += dir;
    const choices = [-1, 0, 1].filter((x) => x !== lane);
    course.push({
      at,
      lane,
      car: choices[Math.floor(Math.random() * 2)],
      variant: course.length % 2,
    });
  }
  return course;
}

function makeToken() {
  const c = layer(26, 26);
  const rows = [1, 1, 2, 2, 3, 3, 4, 10, 12, 12, 11, 10, 9, 8, 7, 7, 8, 8, 8, 9, 9, 9];
  for (let i = 0; i < rows.length; i++) {
    const w = rows[i];
    rect(c, '#691a32', 12 - w, i + 2, w * 2 + 1, 2);
    if (i > 0 && i < 21) rect(c, i > 14 ? '#ff9936' : '#ffdb48', 12 - w + 1, i + 2, w * 2 - 1);
    if (i > 15) rect(c, '#691a32', 12 - (i - 16), i + 2, (i - 16) * 2 + 2, 2);
    if (i > 16) c.clearRect(13 - (i - 17), i + 2, (i - 17) * 2, 3);
  }
  rect(c, '#fffeb5', 6, 10, 8, 2);
  rect(c, '#fffeb5', 11, 6, 2, 8);
  return c.canvas;
}

// Short UI effects only. No sound is played before the visitor opts in.
function makeEffects() {
  let audio: AudioContext | undefined;
  let on = false;
  function tone(from: number, to: number, length: number) {
    if (!on || !audio || audio.state === 'closed') return;
    const osc = audio.createOscillator(),
      gain = audio.createGain();
    const start = audio.currentTime;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(from, start);
    osc.frequency.exponentialRampToValueAtTime(to, start + length * 0.7);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.13, start + 0.009);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(audio.destination);
    osc.start(start);
    osc.stop(start + length + 0.01);
  }
  return {
    toggle() {
      try {
        audio ??= new AudioContext();
        if (audio.state === 'suspended') void audio.resume().catch(() => {});
        on = !on;
        tone(560, 850, 0.1);
      } catch {
        on = false;
      }
      return on;
    },
    tone,
    dispose() {
      void audio?.close().catch(() => {});
    },
  };
}

function drawLife(ctx: Brush, x: number) {
  const rows = ['01100110', '11111111', '11111111', '11111111', '01111110', '00111100', '00011000'];
  rows.forEach((row, y) =>
    [...row].forEach((v, i) => {
      if (v === '1') rect(ctx, '#ff5535', x + i * 2, 11 + y * 2, 2, 2);
    }),
  );
}

export function playCoast(dialog: HTMLDialogElement) {
  if (dialog.open) return;
  const canvas = dialog.querySelector('canvas')!;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  const status = dialog.querySelector<HTMLElement>('.game-status')!;
  const overlay = dialog.querySelector<HTMLElement>('.game-cover')!;
  const overTitle = overlay.querySelector<HTMLElement>('h3')!;
  const overCopy = overlay.querySelector<HTMLElement>('p')!;
  const play = overlay.querySelector<HTMLButtonElement>('button')!;
  const sound = dialog.querySelector<HTMLButtonElement>('[data-sfx]')!;
  const pause = dialog.querySelector<HTMLButtonElement>('[data-pause]')!;
  const close = dialog.querySelector<HTMLButtonElement>('[data-close]')!;
  const effects = makeEffects();
  const controls = new AbortController();
  const { signal } = controls;
  const scenery = makeScenery();
  const token = makeToken();
  const car = coupe();
  const rivals = [coupe('#3788d3', '#70edfa', '#27368d'), coupe('#8b56e7', '#d5c6fd', '#562988')];
  let phase: Phase = 'countdown';
  let lastPhase: Phase = 'countdown';
  let now = -3,
    clock = 0,
    frame = 0,
    prevTime = 0;
  let lane = 0,
    laneVisual = 0,
    lives = 3,
    stars = 0,
    passes = 0,
    best = 0;
  let ding = -100,
    damage = -100,
    atX = 0;
  let course = makeCourse();
  const score = () => stars * 100 + passes * 25;
  try {
    best = Number(localStorage.getItem(recordKey)) || 0;
  } catch {
    /* Ephemeral run */
  }

  function next() {
    phase = 'countdown';
    now = -3;
    clock = 0;
    lane = 0;
    laneVisual = 0;
    lives = 3;
    stars = 0;
    passes = 0;
    damage = ding = -100;
    prevTime = performance.now();
    course = makeCourse();
    status.textContent = 'Get ready. Collect stars and dodge cars for 30 seconds.';
    overlay.hidden = true;
    pause.disabled = false;
    pause.textContent = 'Pause';
    canvas.focus({ preventScroll: true });
  }
  function finish() {
    phase = 'end';
    pause.disabled = true;
    const win = lives > 0;
    const record = score() > best;
    best = Math.max(score(), best);
    try {
      localStorage.setItem(recordKey, String(best));
    } catch {
      /* Private mode */
    }
    effects.tone(win ? 480 : 185, win ? 1150 : 52, 0.36);
    overlay.hidden = false;
    overTitle.textContent = win ? 'Finish line!' : 'Out of hearts';
    overCopy.textContent = score() + ' pts  ·  ' + (record ? 'New best!' : 'Best ' + best);
    play.textContent = 'Play again';
    status.textContent = overTitle.textContent + ' ' + overCopy.textContent;
    play.focus({ preventScroll: true });
  }
  function togglePause() {
    if (phase === 'end') return;
    if (phase === 'paused') {
      phase = lastPhase;
      overlay.hidden = true;
      pause.textContent = 'Pause';
      prevTime = performance.now();
      status.textContent = 'Resumed';
      canvas.focus({ preventScroll: true });
      frame = requestAnimationFrame(tick);
    } else {
      lastPhase = phase;
      phase = 'paused';
      overlay.hidden = false;
      overTitle.textContent = 'Paused';
      overCopy.textContent = score() + ' pts  ·  ' + Math.ceil(duration - Math.max(0, now)) + 's left';
      play.textContent = 'Resume';
      pause.textContent = 'Resume';
      status.textContent = 'Game paused';
      play.focus({ preventScroll: true });
      cancelAnimationFrame(frame);
    }
  }

  function steer(dir: number) {
    if (phase !== 'drive' && phase !== 'countdown') return;
    lane = Math.max(-1, Math.min(1, lane + dir));
    effects.tone(220, 155, 0.05);
  }
  function run(dt: number) {
    const previous = now;
    now += dt;
    clock += dt * (1 + Math.max(0, now / duration) * 0.52);
    laneVisual += (lane - laneVisual) * (1 - Math.exp(-dt * 22));
    if (phase === 'countdown' && now >= 0) {
      phase = 'drive';
      status.textContent = 'Go!';
      effects.tone(420, 920, 0.15);
    } else if (now < 0 && Math.ceil(-previous) !== Math.ceil(-now)) {
      effects.tone(330, 310, 0.09);
    }
    for (const gate of course) {
      if (!gate.passed && now >= gate.at) {
        gate.passed = true;
        const current = Math.round(laneVisual);
        if (gate.car === current) {
          damage = now;
          lives--;
          effects.tone(195, 52, 0.25);
        } else {
          passes++;
          if (gate.lane === current) {
            ding = now;
            atX = 160 + current * 106;
            stars++;
            effects.tone(640, 1350, 0.16);
          }
        }
        status.textContent = score() + ' points. ' + lives + ' hearts.';
      }
    }
    if (now >= duration || lives === 0) finish();
  }

  function draw() {
    scenery(ctx, clock, false);
    for (const gate of course.slice().reverse()) {
      if (now < gate.at - travelTime || now > gate.at + 0.38) continue;
      const progress = 1 + (now - gate.at) / travelTime;
      const scale = 0.115 + 0.885 * progress ** 3;
      const y = horizon - 6 + scale * 78;
      const w = Math.round(scale * cardWidth);
      const h = Math.round(scale * cardHeight);
      const x = 160 + gate.car * scale * 106;
      if (!gate.passed || now - damage > 0.39) {
        ctx.drawImage(rivals[gate.variant], Math.round(x - w * 0.5), Math.round(y - h), w, h);
      }
      if (!gate.passed || now - ding > 0.39) {
        const size = Math.round(29 * scale);
        const starX = 160 + gate.lane * scale * 106;
        ctx.drawImage(
          token,
          Math.round(starX - size / 2),
          Math.round(y - size + Math.sin(now * 7) * 2),
          size,
          size,
        );
      }
    }
    const x = Math.round(160 + laneVisual * 106 - cardWidth * 0.5);
    ctx.drawImage(car, x, 174, cardWidth, cardHeight);
    if (now - damage < 0.28)
      rect(ctx, 'rgba(255,45,15,' + 0.27 * (1 - (now - damage) / 0.28) + ')', 0, 0, width, height);
    if (now - ding < 0.5) {
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fffb9e';
      ctx.font = 'bold 14px monospace';
      ctx.fillText('+125', atX, Math.round(166 - (now - ding) * 55));
    }
    rect(ctx, '#100c22db', 0, 0, width, 34);
    rect(ctx, orange, 0, 32, width * Math.min(1, Math.max(0, now / duration)), 2);
    for (let i = 0; i < lives; i++) drawLife(ctx, 12 + 21 * i);
    ctx.fillStyle = '#fff9e7';
    ctx.font = 'bold 16px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(Math.ceil(duration - Math.max(0, now)) + 's', 160, 23);
    ctx.textAlign = 'right';
    ctx.fillText(String(score()).padStart(5, '0'), width - 12, 23);
    if (now < 0.5) {
      pixelText(ctx, now < 0 ? String(Math.ceil(-now)) : 'GO!', 160, 63, 5, '#231636');
    }
  }

  function tick(t: number) {
    if (phase === 'paused' || phase === 'end' || !dialog.open) return;
    run(Math.max(0, Math.min((t - prevTime) * 0.001, 0.12)));
    prevTime = t;
    draw();
    if (overlay.hidden) frame = requestAnimationFrame(tick);
  }

  dialog.addEventListener(
    'keydown',
    (e) => {
      if (e.altKey || e.metaKey || e.ctrlKey) return;
      const key = e.key.toLowerCase();
      if (key === 'arrowleft' || key === 'a' || key === 'arrowright' || key === 'd') {
        e.preventDefault();
        if (!e.repeat) steer(key === 'arrowleft' || key === 'a' ? -1 : 1);
      } else if (key === 'p' || (key === ' ' && e.target === canvas)) {
        e.preventDefault();
        if (!e.repeat) togglePause();
      }
    },
    { signal },
  );
  dialog.querySelectorAll<HTMLButtonElement>('[data-direction]').forEach((button) => {
    button.addEventListener('click', () => steer(Number(button.dataset.direction)), { signal });
  });
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      const bounds = canvas.getBoundingClientRect();
      steer(e.clientX - bounds.left < bounds.width / 2 ? -1 : 1);
    },
    { signal },
  );
  pause.addEventListener('click', togglePause, { signal });
  play.addEventListener(
    'click',
    () => {
      if (phase === 'end') {
        next();
        frame = requestAnimationFrame(tick);
      } else togglePause();
    },
    { signal },
  );
  function autoPause() {
    if (phase === 'drive' || phase === 'countdown') togglePause();
  }
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.hidden) autoPause();
    },
    { signal },
  );
  window.addEventListener('blur', autoPause, { signal });
  sound.hidden = !window.AudioContext;
  sound.setAttribute('aria-pressed', 'false');
  sound.textContent = 'Sound off';
  sound.addEventListener(
    'click',
    () => {
      const on = effects.toggle();
      sound.setAttribute('aria-pressed', String(on));
      sound.textContent = on ? 'Sound on' : 'Sound off';
    },
    { signal },
  );
  close.addEventListener('click', () => dialog.close(), { signal });
  dialog.addEventListener(
    'close',
    () => {
      controls.abort();
      effects.dispose();
      cancelAnimationFrame(frame);
    },
    { once: true },
  );
  dialog.showModal();
  next();
  draw();
  frame = requestAnimationFrame(tick);
}
