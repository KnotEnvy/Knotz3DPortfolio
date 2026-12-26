import { initGalleries } from './gallery';

function initDispatch(section: HTMLElement) {
  const time = section.querySelector<HTMLElement>('[data-start]')!;
  const message = section.querySelector<HTMLElement>('.proposal')!;
  const approve = section.querySelector<HTMLButtonElement>('[data-approve]')!;
  const dismiss = section.querySelector<HTMLButtonElement>('[data-decline]')!;
  const picker = section.querySelector<HTMLFieldSetElement>('.checkout')!;
  const track = section.querySelector<HTMLElement>('.schedule-track')!;
  const arrival = 15;
  const booked = 10;
  const duration = 2;
  const format = (hour: number) => (hour === 12 ? 'noon' : hour < 12 ? hour + ' AM' : hour - 12 + ' PM');
  const choice = () => Number(picker.querySelector<HTMLInputElement>('input:checked')!.value);

  function preview(start: number, state: 'proposed' | 'conflict' | 'booked') {
    section.dataset.schedule = state;
    // The sample timeline spans six hours, from 10 AM through 4 PM.
    track.style.setProperty('--offset', ((start - booked) / 6) * 100 + '%');
  }

  function propose() {
    const start = choice();
    const finish = start + duration;
    const conflict = finish > arrival;
    preview(start, conflict ? 'conflict' : 'proposed');
    approve.disabled = conflict;
    message.textContent = conflict
      ? 'That clean would end at ' +
        format(finish) +
        ', after the 3 PM check-in. Pick an earlier checkout or dismiss the request.'
      : 'The crew is free at ' +
        format(start) +
        '. They can finish by ' +
        format(finish) +
        ', before the 3 PM check-in. Move the job?';
  }

  function reset() {
    time.textContent = format(booked);
    picker.disabled = false;
    picker.querySelector('input')!.checked = true;
    approve.textContent = 'Approve change';
    approve.onclick = () => resolve(true);
    dismiss.hidden = false;
    propose();
  }

  function resolve(accepted: boolean) {
    const start = accepted ? choice() : booked;
    preview(start, 'booked');
    time.textContent = format(start);
    message.textContent = accepted
      ? 'Approved. The crew’s schedule now shows a clean from ' +
        format(start) +
        ' to ' +
        format(start + duration) +
        '.'
      : 'Dismissed. The crew’s schedule still shows a 10 AM start.';
    picker.disabled = true;
    dismiss.hidden = true;
    approve.disabled = false;
    approve.textContent = 'Try again';
    approve.onclick = reset;
    approve.focus({ preventScroll: true });
  }

  picker.onchange = propose;
  dismiss.onclick = () => resolve(false);
  reset();
  section.hidden = false;
}

function initTypeSample(section: HTMLElement) {
  const controls = section.querySelector<HTMLElement>('.type-controls')!;
  const fields = controls.querySelectorAll('input');
  const [headline, position, brightness] = fields;
  const layer = section.querySelector<HTMLElement>('.sample-art span')!;
  const image = section.querySelector('img')!;
  // Measure the actual line breaks, including fallback glyphs. Scaling around
  // the slider's anchor leaves room for the headline at either end of its travel.
  const fit = new ResizeObserver(() => {
    const height = layer.offsetHeight;
    const scale = height ? Math.min(1, (image.offsetHeight * 0.74) / height) : 1;
    layer.style.setProperty('--fit', String(scale));
  });
  fit.observe(image);
  fit.observe(layer);
  function draw() {
    layer.textContent = headline.value;
    layer.style.setProperty('--position', position.value + '%');
    image.style.filter = 'brightness(' + brightness.value + '%)';
  }
  controls.addEventListener('input', draw);
  controls.querySelector<HTMLButtonElement>('[data-reset]')!.onclick = () => {
    fields.forEach((input) => {
      input.value = input.defaultValue;
    });
    draw();
  };
  draw();
  section.hidden = false;
}

function initFighter(host: HTMLElement) {
  const canvas = host.querySelector('canvas')!;
  const help = host.nextElementSibling!.querySelector<HTMLElement>('[data-fighter-help]')!;
  let closed = false;
  let release: (() => void) | undefined;
  function fallback() {
    help.textContent = 'Static preview · 3D unavailable';
    help.hidden = false;
  }
  const observer = new IntersectionObserver(
    async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // Check the actual drawing surface first. Readers without WebGL need
      // neither the Three.js chunks nor the model file.
      const context = canvas.getContext('webgl2', {
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
      if (!context) return fallback();
      release = () => context.getExtension('WEBGL_lose_context')?.loseContext();
      try {
        const { mountFighter } = await import('./fighter');
        if (!closed) release = mountFighter(host, canvas, context, help);
      } catch {
        release();
        release = undefined;
        fallback();
      }
    },
    { rootMargin: '250px' },
  );
  observer.observe(host);
  addEventListener('pagehide', (event) => {
    if (event.persisted) return;
    closed = true;
    observer.disconnect();
    release?.();
  });
}

initGalleries();
document.querySelectorAll<HTMLElement>('.dispatch-demo').forEach(initDispatch);
document.querySelectorAll<HTMLElement>('.type-demo').forEach(initTypeSample);
document.querySelectorAll<HTMLElement>('.fighter-host').forEach(initFighter);

// Leave the public site or source link first in static HTML. Promote a demo
// only once its local controls have successfully mounted.
const example = document.querySelector<HTMLAnchorElement>('.demo-action');
if (example && document.querySelector(example.hash + ':not([hidden])')) {
  const external = document.querySelector<HTMLAnchorElement>('.case-brief a')!;
  external.className = 'quiet-link';
  document.querySelector('.related')!.prepend(external);
  example.hidden = false;
}
