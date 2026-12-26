import { AudioEngine } from '../core/Audio';
import { save } from '../core/Save';
import { el, icons } from './dom';
import { buildBrief, showBrief } from './Brief';

const title = document.querySelector<HTMLElement>('.boot')!;
const skip = document.querySelector<HTMLAnchorElement>('.skip')!;
const launch = document.querySelector<HTMLButtonElement>('#launch')!;
const guide = document.querySelector<HTMLButtonElement>('#guide')!;
const sound = title.querySelector<HTMLButtonElement>('.boot__sound')!;
const status = title.querySelector<HTMLElement>('.boot__hint')!;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(pointer: coarse)').matches;
const canvas = document.getElementById('stage') as HTMLCanvasElement;
const progress = save.load();

function syncSound(): void {
  sound.setAttribute('aria-pressed', String(!progress.muted));
  sound.replaceChildren(
    el('span', { html: progress.muted ? icons.mute : icons.sound }),
    progress.muted ? 'Sound off' : 'Sound on',
  );
}

function openGuide(message?: string): void {
  title.hidden = true;
  if (message) {
    document.querySelector('.brief')?.remove();
    document.body.append(buildBrief(undefined, message));
  }
  showBrief(true);
}

// Unlock sound in the click handler, before the asynchronous game import.
// Browsing the guide or returning to the portfolio should always be silent.
async function start(): Promise<void> {
  if (launch.disabled) return;
  launch.disabled = guide.disabled = sound.disabled = true;
  skip.hidden = true;
  title.hidden = false;
  showBrief(false);
  status.textContent = 'Preparing flight…';
  const audio = new AudioEngine();
  try {
    audio.setMuted(progress.muted);
    audio.setMusic(progress.music);
    if (!progress.muted) audio.unlock();
    const { App } = await import('../main');
    const app = new App(audio);
    app.start();
    window.SIGNAL = app;
    title.remove();
    skip.hidden = false;
  } catch (err) {
    console.error('SIGNAL could not start', err);
    audio.dispose();
    openGuide('The game could not start on this device. All six field notes are available below.');
  }
}

function supportsGame(): boolean {
  try {
    return !!canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  } catch {
    return false;
  }
}

if (supportsGame()) {
  document.body.append(buildBrief(() => {
    if (window.SIGNAL) window.SIGNAL.setBrief(false);
    else void start();
  }, reduce ? 'The game includes rapid movement, camera shake and flashes. You can read all six notes here without playing.' : undefined));
  if (progress.seenIntro) launch.textContent = 'Resume flight';
  status.textContent = touch
    ? 'Drag to steer and fire  ·  Hold Boost to accelerate'
    : 'Mouse or WASD to steer  ·  Click or Space to fire  ·  Shift to boost';
  title.querySelector<HTMLElement>('.boot__actions')!.hidden = false;
  syncSound();
  sound.hidden = false;
  sound.addEventListener('click', () => {
    progress.muted = !progress.muted;
    save.write(progress);
    syncSound();
  });
  launch.addEventListener('click', start);
  guide.addEventListener('click', () => openGuide());
  skip.hidden = false;
  skip.addEventListener('click', (e) => {
    e.preventDefault();
    if (window.SIGNAL) window.SIGNAL.setBrief(true);
    else openGuide();
  });
  if (reduce || location.hash === '#brief') openGuide();
} else {
  openGuide('This game requires WebGL 2. You can still read all six field notes below.');
}
