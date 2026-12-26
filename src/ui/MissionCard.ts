import { el, hex } from './dom';
import { bus, type AppEvents } from '../core/Events';

/** Show each briefing above the aiming area, until the first wave arrives. */
export class MissionCard {
  readonly root: HTMLElement;

  private name: HTMLElement;
  private brief: HTMLElement;
  private counter: HTMLElement;
  private timer = 0;

  constructor(parent: HTMLElement) {
    this.name = el('h2', { class: 'card__name' });
    this.brief = el('p', { class: 'card__brief' });
    this.counter = el('div', { class: 'card__counter' });

    this.root = el('div', { class: 'mcard', 'aria-hidden': 'true' }, [
      el('div', { class: 'mcard__inner' }, [
        el('div', { class: 'card__rule' }),
        this.counter,
        this.name,
        this.brief,
        el('div', { class: 'card__rule' }),
      ]),
    ]);

    parent.append(this.root);

    bus.on('mission:card', (m) => this.show(m));
    bus.on('wave:spawn', () => this.hide());
  }

  show(m: AppEvents['mission:card']): void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.root.style.setProperty('--accent', hex(m.color));
    this.name.textContent = m.name;
    this.brief.textContent = m.brief;
    this.counter.textContent = `Sector ${m.index + 1} of ${m.total}`;

    this.root.classList.remove('on');
    void this.root.offsetWidth;
    this.root.classList.add('on');

    // The card and the objective banner carried identical text at the same
    // moment. The banner stands down while the card is up.
    document.body.classList.add('card-open');
    window.clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.hide(), 3200);
  }

  hide(): void {
    window.clearTimeout(this.timer);
    this.root.classList.remove('on');
    document.body.classList.remove('card-open');
  }
}
