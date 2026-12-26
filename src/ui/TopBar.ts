import { el, icons } from './dom';

export interface TopBarHandlers {
  toggleSound(): boolean;
  toggleBrief(): boolean;
  toggleTerminal(): void;
  toggleHelp(): void;
}

export class TopBar {
  readonly root: HTMLElement;
  private soundBtn: HTMLButtonElement;
  private briefBtn: HTMLButtonElement;

  constructor(parent: HTMLElement, handlers: TopBarHandlers, muted: boolean) {
    this.soundBtn = el('button', {
      class: 'icon-btn',
      type: 'button',
      'aria-label': 'Toggle sound',
      'aria-pressed': String(!muted),
      html: muted ? icons.mute : icons.sound,
      onclick: () => this.syncSound(handlers.toggleSound()),
    });

    this.briefBtn = el('button', {
      class: 'icon-btn',
      type: 'button',
      'aria-label': 'Read field notes',
      title: 'Field notes (B)',
      html: icons.doc,
      onclick: () => handlers.toggleBrief(),
    });

    const helpBtn = el('button', {
      class: 'icon-btn',
      type: 'button',
      'aria-label': 'Controls and pause menu',
      title: 'Controls (H)',
      html: icons.help,
      onclick: () => handlers.toggleHelp(),
    });

    const terminalBtn = el('button', {
      class: 'icon-btn',
      type: 'button',
      'aria-label': 'Toggle terminal',
      html: icons.terminal,
      onclick: () => handlers.toggleTerminal(),
    });

    this.root = el('header', { class: 'topbar' }, [
      el('a', { class: 'exit', href: './#signal', text: '← Portfolio' }),
      el('span', { class: 'brand__mark', text: 'SIGNAL' }),
      el('nav', { class: 'toolbar', 'aria-label': 'Site controls' }, [helpBtn, terminalBtn, this.briefBtn, this.soundBtn]),
    ]);

    parent.append(this.root);
  }

  syncSound(muted: boolean): void {
    this.soundBtn.innerHTML = muted ? icons.mute : icons.sound;
    this.soundBtn.setAttribute('aria-pressed', String(!muted));
  }
}
