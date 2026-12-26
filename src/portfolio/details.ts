// The small printed album follows the day job, the coast and the game studio.
export function initAlbum() {
  const deck = document.querySelector<HTMLElement>('.prints')!;
  const flip = deck.querySelector<HTMLButtonElement>('.flip')!;
  const photos = [...deck.querySelectorAll<HTMLElement>('.print')].reverse();
  const label = document.querySelector<HTMLElement>('#photo-label')!;
  const counter = flip.querySelector<HTMLElement>('.counter')!;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;

  function show(index: number, animate = true) {
    current = (index + photos.length) % photos.length;
    photos.forEach((photo, i) => {
      photo.dataset.depth = String((i - current + photos.length) % photos.length);
      photo.setAttribute('aria-hidden', String(i !== current));
    });
    counter.textContent = current + 1 + ' / ' + photos.length;
    label.textContent =
      'Photo ' + (current + 1) + ' of ' + photos.length + '. ' + photos[current].querySelector('img')!.alt;
    if (animate && !reduced.matches) {
      const card = photos[current];
      card.animate(
        [
          { translate: '11% 0', opacity: 0.68 },
          { translate: '0 0', opacity: 1 },
        ],
        { duration: 460, easing: 'cubic-bezier(.18,.74,.22,1)' },
      );
    }
  }

  flip.addEventListener('click', () => show(current + 1));
  flip.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  show(0, false);
  flip.disabled = false;
}

export function initContact() {
  const email = document.querySelector<HTMLAnchorElement>('.email a')!;
  const copy = document.querySelector<HTMLButtonElement>('.email button')!;
  const icon = copy.querySelector('use')!;
  const result = document.querySelector<HTMLElement>('.copy-result')!;
  document.querySelector<HTMLElement>('[data-year]')!.textContent = new Date().getFullYear().toString();
  let timer = 0;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(email.textContent!.trim());
      result.textContent = 'Copied!';
      copy.dataset.copied = '';
      icon.setAttribute('href', '#done');
    } catch {
      // Selecting the address still works in insecure contexts and when
      // clipboard permission is denied.
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      result.textContent = 'Select Copy';
    }
    timer = window.setTimeout(() => {
      result.textContent = '';
      delete copy.dataset.copied;
      icon.setAttribute('href', '#copy');
    }, 2600);
  });
}
