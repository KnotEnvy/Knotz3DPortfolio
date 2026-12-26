// Both the Foundry Bay comparison and the field app use the same controls.
const lightbox = document.querySelector<HTMLDialogElement>('.lightbox')!;
const enlarged = new Image();
lightbox.querySelector('.lightbox-frame')!.prepend(enlarged);
const description = lightbox.querySelector<HTMLElement>('[role=status]')!;
const [previous, next] = lightbox.querySelectorAll<HTMLButtonElement>('.image-nav button');
let move: (by: number) => void;

lightbox.querySelector<HTMLButtonElement>('.close')!.onclick = () => lightbox.close();
previous.onclick = () => move(-1);
next.onclick = () => move(1);
lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') move(-1);
  if (event.key === 'ArrowRight') move(1);
});
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('close', () => enlarged.removeAttribute('src'));

// Leave pinch zoom and vertical scrolling to the browser. Only a deliberate
// horizontal, single-finger swipe should change the active image.
function swipeOn(element: HTMLElement, change: (direction: number) => void) {
  let start: PointerEvent | undefined;
  let skipClick = false;
  element.addEventListener('pointerdown', (event) => {
    skipClick = false;
    start = event.isPrimary && event.pointerType === 'touch' ? event : undefined;
  });
  element.addEventListener('pointercancel', () => {
    start = undefined;
  });
  element.addEventListener('pointerup', (event) => {
    if (start?.pointerId !== event.pointerId) return;
    const dx = start.clientX - event.clientX;
    const dy = start.clientY - event.clientY;
    start = undefined;
    if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    skipClick = true;
    change(Math.sign(dx));
  });
  element.addEventListener('click', (event) => {
    if (skipClick && event.detail) event.stopImmediatePropagation();
  });
}
swipeOn(enlarged, (by) => {
  if (!next.hidden) move(by);
});

function gallery(deck: HTMLElement, picker?: HTMLElement | null) {
  const images = [
    ...deck.querySelectorAll<HTMLImageElement>(deck.classList.contains('cover') ? '.key-art' : 'img'),
  ];
  const buttons = picker ? [...picker.querySelectorAll('button')] : [];
  const multi = images.length > 1;
  let active = 0;
  const expand = document.createElement('button');
  expand.type = 'button';
  expand.className = 'expand';
  expand.setAttribute('aria-haspopup', 'dialog');
  expand.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#expand"/></svg>';
  deck.classList.add('zoomable');
  deck.append(expand);

  function choose(index: number, focus = false) {
    active = (index + images.length) % images.length;
    images.forEach((image, i) => {
      image.hidden = i !== active;
      buttons[i]?.setAttribute('aria-pressed', String(i === active));
    });
    const photo = images[active];
    expand.setAttribute('aria-label', 'Enlarge image. ' + photo.alt);
    if (focus) buttons[active]?.focus({ preventScroll: true });
    if (lightbox.open) {
      enlarged.alt = photo.alt;
      const src = deck.classList.contains('cover') ? photo.src : photo.currentSrc || photo.src;
      if (enlarged.src !== src) enlarged.src = src;
      description.textContent = (multi ? active + 1 + ' / ' + images.length + ' · ' : '') + photo.alt;
    }
  }

  if (multi) swipeOn(deck, (by) => choose(active + by));
  deck.addEventListener('click', () => {
    previous.hidden = next.hidden = !multi;
    move = (delta) => choose(active + delta);
    expand.focus({ preventScroll: true });
    lightbox.showModal();
    choose(active);
  });

  choose(0);
  if (!picker) return;
  buttons.forEach((button, i) => button.addEventListener('click', () => choose(i)));
  picker.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') choose(active - 1, true);
    if (event.key === 'ArrowRight') choose(active + 1, true);
  });
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      for (const image of images) image.loading = 'eager';
    },
    { rootMargin: '360px' },
  );
  observer.observe(deck);
  picker.hidden = false;
}

export function initGalleries() {
  document.querySelectorAll<HTMLElement>('.switcher').forEach((group) => {
    gallery(
      group.querySelector<HTMLElement>('.scene-deck')!,
      group.querySelector<HTMLElement>('.scene-picker'),
    );
  });
  const cover = document.querySelector<HTMLElement>('article > .cover');
  if (cover) gallery(cover);
  document.querySelectorAll<HTMLImageElement>('.story figure > img').forEach((image) => {
    const deck = document.createElement('div');
    image.before(deck);
    deck.append(image);
    gallery(deck);
  });
}
