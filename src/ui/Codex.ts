import { el, icons, hex, rgba } from './dom';
import { bus } from '../core/Events';
import { sectorById, type SectorDef, type SectorId } from '../data/sectors';
import type { GameState } from '../game/GameState';

/**
 * The content panel. Renders a sector's blocks, tracks shard progress with a
 * pip row, and reveals the bonus block once the sector is fully decrypted.
 */
export class Codex {
  readonly root: HTMLElement;
  private eyebrow: HTMLElement;
  private title: HTMLElement;
  private sub: HTMLElement;
  private pips: HTMLElement;
  private pipLabel: HTMLElement;
  private body: HTMLElement;
  private foot: HTMLElement;
  private more: HTMLElement;
  private moreText: HTMLElement;
  private continueBtn: HTMLButtonElement;
  private closeBtn: HTMLButtonElement;
  private current: SectorDef | null = null;
  private lastFocus: Element | null = null;
  /** True when this dossier was opened by breaking a node, so flight is held. */
  private gating = false;

  constructor(parent: HTMLElement, private state: GameState, private onContinue: () => void) {
    this.eyebrow = el('div', { class: 'codex__eyebrow' });
    this.title = el('h2', { class: 'codex__title' });
    this.sub = el('div', { class: 'codex__sub' });
    this.pips = el('div', { class: 'pips' });
    this.pipLabel = el('span');
    // Focusable only when there is actually something to scroll — see
    // syncScroll. A permanently focusable region is a permanent extra Tab stop
    // that does nothing on the short dossiers, which is the kind of dead press
    // that makes a keyboard user think the trap is broken.
    this.body = el('div', { class: 'codex__body scroll', role: 'region', 'aria-label': 'Field note text' });

    // The single most important control in the game. Breaking a node stops the
    // ship and opens the dossier; this button is how the visitor says "read it,
    // I'm done" and gets moving again. It is also why nothing auto-closes.
    this.continueBtn = el('button', {
      class: 'btn btn--primary codex__continue',
      type: 'button',
      text: 'Continue the run',
      onclick: () => {
        this.gating = false;
        this.close();
        this.onContinue();
      },
    }) as HTMLButtonElement;

    this.closeBtn = el('button', {
      class: 'codex__close',
      type: 'button',
      'aria-label': 'Close field note',
      html: icons.close,
      onclick: () => this.close(),
    }) as HTMLButtonElement;

    // Keep the next page reachable even when the footer hides the scrollbar.
    this.more = el('button', {
      class: 'codex__more',
      type: 'button',
      'aria-label': 'Scroll down through the field note',
      onclick: () => this.body.scrollBy({ top: this.body.clientHeight * 0.85, behavior: 'smooth' }),
    }, [el('span', { class: 'codex__moreText' }), el('span', { class: 'codex__moreArrow', text: '↓' })]);
    this.moreText = this.more.querySelector('.codex__moreText') as HTMLElement;

    this.body.addEventListener('scroll', () => this.syncScroll(), { passive: true });

    this.foot = el('footer', { class: 'codex__foot' }, [this.more, this.continueBtn]);

    this.root = el(
      'aside',
      { class: 'codex', role: 'complementary', 'aria-label': 'Sector field note', 'aria-hidden': 'true' },
      [
        el('header', { class: 'codex__head' }, [
          el('div', {}, [this.eyebrow, this.title, this.sub]),
          el('a', { class: 'exit', href: './#signal', text: '← Portfolio' }),
          this.closeBtn,
        ]),
        el('div', { class: 'codex__progress' }, [this.pips, this.pipLabel]),
        this.body,
        this.foot,
      ],
    );

    parent.append(this.root);

    // Nothing here opens or closes itself on proximity. The mission director
    // decides when a dossier is earned, and only the reader decides when they
    // are finished with it — an earlier build closed dossiers a few seconds
    // after arrival, which snatched content away mid-sentence.
    bus.on('shard:collect', ({ sector }) => {
      if (this.current?.id !== sector) return;
      // A full re-render once the last shard lands, not just a pip update:
      // 'sector:decrypted' fires when the node breaks, which is *before* the
      // shards finish flying in, so a panel opened in that window kept showing
      // "Classified — locked" while its own pips read decrypted.
      const wasLocked = !!this.root.querySelector('.cx-bonus.locked');
      if (wasLocked && this.state.isDecrypted(sector)) this.render(this.current!);
      else this.syncProgress();
    });
    bus.on('sector:decrypted', ({ id }) => {
      if (this.current?.id === id) this.render(this.current);
    });

    this.root.addEventListener('keydown', (e) => this.onKeydown(e));
    new ResizeObserver(() => this.syncScroll()).observe(this.body);
  }

  get isOpen(): boolean {
    return this.root.classList.contains('on');
  }

  /**
   * Show a sector's dossier. `gating` marks the case where the ship is being
   * held for reading, which is when the Continue button appears.
   */
  open(id: SectorId, gating = false): void {
    const def = sectorById.get(id);
    if (!def) return;
    this.lastFocus = document.activeElement;
    this.current = def;
    this.gating = gating;
    this.render(def);
    this.foot.hidden = !gating;
    this.root.classList.add('on');
    this.root.setAttribute('aria-hidden', 'false');
    this.body.scrollTop = 0;
    this.syncScroll();
    if (gating) {
      this.root.setAttribute('role', 'dialog');
      this.root.setAttribute('aria-modal', 'true');
    } else {
      this.root.setAttribute('role', 'complementary');
      this.root.removeAttribute('aria-modal');
    }
    // .codex.on switches visibility immediately. Focus before returning so the
    // next keystroke works, without a timer stealing focus back after Tab.
    (gating ? this.continueBtn : this.closeBtn).focus({ preventScroll: true });
    bus.emit('codex:open', { id });
  }

  close(advance = true): void {
    if (!this.isOpen) return;
    bus.emit('codex:close', undefined);
    if (this.root.contains(document.activeElement)) {
      this.root.parentElement?.focus({ preventScroll: true });
      if (this.lastFocus instanceof HTMLElement) this.lastFocus.focus({ preventScroll: true });
    }
    this.root.classList.remove('on');
    this.root.setAttribute('aria-hidden', 'true');
    // Dismissing a gating dossier still has to release the ship, or the visitor
    // is left hovering in front of a dead node with no way forward.
    if (this.gating) {
      this.gating = false;
      if (advance) this.onContinue();
    }
  }

  get isGating(): boolean {
    return this.gating;
  }

  /**
   * Keep Tab inside the dossier while it is gating.
   *
   * The pause dialog earns its trap with `inert` on everything else, but the
   * dossier cannot: the pause panel can be opened on top of it, and two layers
   * both inerting each other's subtrees is how you end up with a dialog nobody
   * can reach. Wrapping Tab at this panel's own boundary is self-contained and
   * cannot deadlock with anything.
   *
   * Only while gating. A dossier opened from the sector list is a sidebar the
   * reader is genuinely free to tab out of, and trapping that would be wrong.
   */
  private onKeydown(e: KeyboardEvent): void {
    /*
     * Scroll the dossier explicitly rather than leaving it to the browser.
     *
     * The arrow keys are also the flight controls. Left to the default action
     * the same press both scrolls the panel and steers the ship, so a visitor
     * reading a chapter is flying at the same time — and on the dossiers that
     * fit their panel, all it does is steer. Handling the keys here means the
     * reading pane wins while it has focus, and the ship does not move.
     */
    const SCROLL: Record<string, number> = {
      ArrowDown: 120, ArrowUp: -120, PageDown: 1, PageUp: -1, Home: -1e9, End: 1e9,
    };
    // Anywhere inside the panel, not just inside the scroll pane. Focus lands on
    // Continue when a node breaks, so requiring focus to be in the pane meant
    // the arrow keys did nothing at the exact moment the dossier opens — the
    // one moment a reader is certain to press them.
    if (e.key in SCROLL && this.isOpen && this.root.contains(document.activeElement)) {
      const step = e.key === 'PageDown' || e.key === 'PageUp'
        ? SCROLL[e.key] * this.body.clientHeight * 0.85
        : SCROLL[e.key];
      e.preventDefault();
      // Arrow and jump keys land immediately; only a page-sized move is worth
      // animating. Smoothing a 120px arrow step makes held or repeated presses
      // fight each other's in-flight animations and feel unresponsive, which is
      // the opposite of what fine keyboard control is for.
      const smooth = e.key === 'PageDown' || e.key === 'PageUp';
      this.body.scrollBy({ top: step, behavior: smooth ? 'smooth' : 'auto' });
      return;
    }

    if (e.key !== 'Tab' || !this.gating) return;

    const items = Array.from(
      this.root.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((n) => n.getClientRects().length > 0 && !n.closest('[hidden]'));
    if (!items.length) return;

    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement as HTMLElement | null;

    if (e.shiftKey && (active === first || !this.root.contains(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !this.root.contains(active))) {
      e.preventDefault();
      first.focus();
    }
  }

  /** Update the "more below" affordance and the edge fade. */
  private syncScroll(): void {
    const el = this.body;
    const remaining = el.scrollHeight - el.clientHeight - el.scrollTop;
    const hasMore = remaining > 24;
    this.root.classList.toggle('has-more', hasMore);

    /*
     * A scrollable region has to be reachable by keyboard, or its content is
     * unreachable without a mouse — but only while it really scrolls. Some
     * dossiers fit their panel outright, and on those this was an extra Tab
     * stop with no visible focus ring that did nothing when pressed.
     *
     * Overflow is the condition, so it is tested against overflow rather than
     * assumed: scrollHeight is the truth here, not the length of the copy.
     */
    const scrollable = el.scrollHeight - el.clientHeight > 4;
    if (scrollable) el.setAttribute('tabindex', '0');
    else el.removeAttribute('tabindex');
    if (hasMore) {
      const screens = remaining / Math.max(1, el.clientHeight);
      this.moreText.textContent = screens > 1.4 ? `${Math.ceil(screens)} pages` : 'More';
    }
  }

  private syncProgress(): void {
    if (!this.current) return;
    const have = this.state.shardsIn(this.current.id).length;
    const total = this.current.shards;
    this.pips.replaceChildren(
      ...Array.from({ length: total }, (_, i) => el('i', { class: i < have ? 'pip on' : 'pip' })),
    );
    this.pipLabel.textContent = have >= total ? 'decrypted' : `${have}/${total} shards recovered`;
  }

  private render(def: SectorDef): void {
    this.root.style.setProperty('--accent', hex(def.color));
    this.root.style.setProperty('--accent-soft', rgba(def.color, 0.16));

    this.eyebrow.textContent = `${def.code} / Field note`;
    this.title.textContent = def.name;
    this.sub.textContent = def.subtitle;

    const nodes: Node[] = [
      el('p', { class: 'cx-lead', text: def.note }),
      el('p', { class: 'cx-para', text: def.detail }),
    ];

    const decrypted = this.state.isDecrypted(def.id);
    nodes.push(this.bonus(def, decrypted));

    this.body.replaceChildren(...nodes);
    this.syncProgress();
    // Layout has to settle before scrollHeight means anything.
    requestAnimationFrame(() => this.syncScroll());
  }

  private bonus(def: SectorDef, unlocked: boolean): HTMLElement {
    const tag = el('div', { class: 'cx-bonus__tag' }, [
      el('span', { html: unlocked ? icons.unlock : icons.lock }),
      el('span', { text: unlocked ? 'Inside the engine' : 'More to recover' }),
    ]);

    const inner = unlocked
      ? [el('p', { class: 'cx-para', text: def.bonus })]
      : [
          el('p', {
            class: 'cx-bonus__locked-copy',
            text: `Recover all ${def.shards} shards in this sector to reveal the last detail.`,
          }),
        ];

    return el('div', { class: unlocked ? 'cx-bonus' : 'cx-bonus locked' }, [tag, ...inner]);
  }
}
