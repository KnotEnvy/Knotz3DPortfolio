import { initAlbum, initContact } from './details';
import { initConsole } from './coast/console';

const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/New_York',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
});
function updateTime() {
  const now = new Date();
  document.querySelectorAll<HTMLTimeElement>('[data-local-time]').forEach((el) => {
    el.textContent = clock.format(now);
    el.dateTime = now.toISOString();
  });
}
updateTime();
setInterval(updateTime, 15_000);

const menu = document.querySelector<HTMLButtonElement>('.menu-toggle')!;
function setMenu(expanded: boolean) {
  menu.setAttribute('aria-expanded', String(expanded));
  menu.setAttribute('aria-label', expanded ? 'Close menu' : 'Open menu');
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target as Node)) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', (event) => {
  if (!(event.target as Element).closest('.mast')) setMenu(false);
});
matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));
initAlbum();
initContact();
const canPlay = initConsole();

const game = document.querySelector<HTMLDialogElement>('#game')!;
const gameError = document.querySelector<HTMLDialogElement>('.game-error')!;
let launching = false;
document.querySelectorAll<HTMLButtonElement>('[data-play]').forEach((button) => {
  if (!canPlay) return;
  if (button.classList.contains('cabinet')) {
    button.setAttribute('aria-label', 'Play me! Start Coast Run, a pixel-art driving game');
  }
  button.disabled = false;
  button.hidden = false;
  button.addEventListener('click', async () => {
    if (launching) return;
    launching = true;
    button.setAttribute('aria-busy', 'true');
    try {
      const { playCoast } = await import('./coast/run');
      playCoast(game);
    } catch {
      if (game.open) game.close();
      gameError.showModal();
    } finally {
      launching = false;
      button.removeAttribute('aria-busy');
    }
  });
});

// A click outside the dialog closes it. A drag out of the viewer does not.
for (const dialog of document.querySelectorAll('dialog')) {
  let outside = false;
  function isBackdrop(e: MouseEvent) {
    const r = dialog.getBoundingClientRect();
    return (
      e.target === dialog &&
      (e.clientX < r.left || e.clientY < r.top || e.clientX > r.right || e.clientY > r.bottom)
    );
  }
  dialog.addEventListener('pointerdown', (e) => {
    outside = isBackdrop(e);
  });
  dialog.addEventListener('click', (e) => {
    if (outside && isBackdrop(e)) dialog.close();
  });
}

const filters = document.querySelector<HTMLElement>('.filters')!;
const tiles = Array.from(document.querySelectorAll<HTMLElement>('.project-tile'));
const filterButtons = Array.from(filters.querySelectorAll('button'));
const filterStatus = document.querySelector<HTMLElement>('.filter-result')!;
function filterProjects(button: HTMLButtonElement) {
  const category = button.textContent!.trim();
  for (const el of filterButtons) el.setAttribute('aria-pressed', String(button === el));
  let count = 0;
  for (const tile of tiles) {
    tile.hidden = category !== 'All' && !tile.dataset.tags?.split(' ').includes(category);
    if (!tile.hidden) count++;
  }
  filterStatus.textContent = category + ' · ' + count + ' projects';
  history.replaceState({ ...history.state, category }, '');
}
for (const button of filterButtons) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    filterProjects(button);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      tiles
        .filter((t) => !t.hidden)
        .forEach((tile, i) =>
          tile.animate(
            [
              { opacity: 0.4, transform: 'translateY(10px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 330, delay: i * 30, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
          ),
        );
    }
  });
}
const selected = filterButtons.find((b) => b.textContent === history.state?.category);
if (selected) filterProjects(selected);
filters.hidden = false;
