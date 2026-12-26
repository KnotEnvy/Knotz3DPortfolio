import { el, icons } from './dom';
import { ACHIEVEMENTS, type GameState } from '../game/GameState';

export interface CompleteHandlers {
  close(): void;
  restart(): void;
}

export class Complete {
  readonly root: HTMLElement;
  private stats: HTMLElement;
  private closeBtn: HTMLButtonElement;

  constructor(parent: HTMLElement, private state: GameState, private handlers: CompleteHandlers) {
    this.stats = el('div', { class: 'finale__stats' });

    this.closeBtn = el('button', {
      class: 'btn',
      type: 'button',
      text: 'Keep flying',
      onclick: () => this.hide(),
    });

    this.root = el(
      'div',
      { class: 'finale', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Run complete', 'aria-hidden': 'true' },
      [
        el('div', { class: 'finale__card' }, [
          el('div', { class: 'finale__tag' }, [el('span', { html: icons.trophy }), el('span', { text: 'Transmission complete' })]),
          el('h2', { class: 'finale__title', text: 'Uplink established.' }),
          el('p', {
            class: 'finale__copy',
            text: 'You reached the last gate. Your next flight skips the fights at every gate you cleared. To fight them again, reset your progress in the pause menu.',
          }),
          this.stats,
          el('div', { class: 'finale__actions' }, [
            el('a', { class: 'btn btn--primary', href: './#signal', text: '← Back to portfolio' }),
            el('button', {
              class: 'btn',
              type: 'button',
              text: 'Fly it again',
              onclick: () => this.handlers.restart(),
            }),
            this.closeBtn,
          ]),
        ]),
      ],
    );

    parent.append(this.root);
    this.root.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const first = this.root.querySelector('a')!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        this.closeBtn.focus();
      } else if (!e.shiftKey && document.activeElement === this.closeBtn) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  show(): void {
    const mins = Math.floor((performance.now() - this.state.startedAt) / 60000);
    const secs = Math.floor(((performance.now() - this.state.startedAt) % 60000) / 1000);
    const rows: [string, string][] = [
      ['Rank', this.state.rank],
      ['XP', String(this.state.xp)],
      ['Shards', `${this.state.collected}/${this.state.totalShards}`],
      ['Awards', `${this.state.data.achievements.length}/${ACHIEVEMENTS.length}`],
      ['Flight time', `${mins}m ${String(secs).padStart(2, '0')}s`],
    ];
    this.stats.replaceChildren(
      ...rows.map(([k, v]) => el('div', { class: 'finale__stat' }, [el('b', { text: v }), el('span', { text: k })])),
    );

    this.root.classList.add('on');
    this.root.setAttribute('aria-hidden', 'false');
    this.root.querySelector('a')!.focus();
  }

  hide(): void {
    if (!this.isOpen) return;
    this.root.parentElement?.focus({ preventScroll: true });
    this.root.classList.remove('on');
    this.root.setAttribute('aria-hidden', 'true');
    this.handlers.close();
  }

  get isOpen(): boolean {
    return this.root.classList.contains('on');
  }
}
