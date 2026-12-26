import { el, hex } from './dom';
import { sectors } from '../data/sectors';

/** A motion-free version of every note, independent of Three.js. */
export function buildBrief(launch?: () => void, message?: string): HTMLElement {
  return el('main', { class: 'brief', id: 'brief' }, [
    el('nav', { class: 'brief__nav', 'aria-label': 'Field notes' }, [
      el('a', { class: 'exit', text: '← Portfolio', href: './#signal' }),
      launch ? el('button', {
        class: 'btn btn--primary',
        type: 'button',
        text: 'Launch game',
        onclick: launch,
      }) : null,
    ]),
    el('div', { class: 'brief__wrap' }, [
      el('p', { class: 'brief__label', text: 'SIGNAL  /  Jay W. Snyder' }),
      el('h1', { tabindex: '-1', text: 'Field notes' }),
      el('p', { class: 'brief__intro', text: 'A look inside my Three.js rail shooter, from the first bend in the track to the last beat of the score.' }),
      message ? el('p', { class: 'brief__notice', text: message }) : null,
      ...sectors.map((s) => el('article', { style: `--accent:${hex(s.color)}` }, [
        el('div', {}, [
          el('p', { class: 'brief__label', text: `${s.code}  /  ${s.name}` }),
          el('h2', { text: s.subtitle }),
        ]),
        el('div', {}, [
          el('p', { class: 'brief__lead', text: s.note }),
          el('p', { text: s.detail }),
          el('p', { text: s.bonus }),
        ]),
      ])),
      el('a', { class: 'exit', href: './#signal', text: '← Back to portfolio' }),
    ]),
  ]);
}

export function showBrief(on: boolean): void {
  document.documentElement.classList.toggle('brief-mode', on);
  window.scrollTo(0, 0);
  if (on) {
    const button = document.querySelector<HTMLButtonElement>('.brief button');
    if (button && window.SIGNAL) button.textContent = 'Resume flight';
    document.querySelector<HTMLElement>('.brief h1')?.focus({ preventScroll: true });
  }
}
