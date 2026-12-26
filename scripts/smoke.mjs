/**
 * Behavioural smoke suite.
 *
 * Verify the separate game entry, field notes and gameplay regressions.
 *
 *   npm run build && npm run smoke
 *
 * Playwright opens an isolated preview of dist/ unless SMOKE_URL is set.
 * Provide a Chromium browser with npx playwright install chromium. SKIP_PASSIVE=1
 * skips the slow passive-visitor check. SIGNAL_DPR=0.25 lowers the rendering
 * resolution for slower software renderers without changing CSS dimensions.
 */
import { chromium } from 'playwright';
import { chromiumOptions, serveBuild } from './browser.mjs';

const OUT = process.env.OUT || null;
const server = process.env.SMOKE_URL ? null : await serveBuild();
const base = (process.env.SMOKE_URL || server.origin).replace(/\/$/, '');
let browser;
try {
  browser = await chromium.launch(chromiumOptions);
  await runChecks(browser, base + '/signal.html');
} finally {
  await browser?.close();
  await server?.close();
}

async function runChecks(browser, GAME) {
  const fails = [];
  const ok = (c, m) => {
    console.log((c ? 'PASS  ' : 'FAIL  ') + m);
    if (!c) fails.push(m);
  };
  const skip = (m) => console.log('SKIP  ' + m);
  const PASSIVE = !process.env.SKIP_PASSIVE;

  // Scale the rendering buffer independently from the CSS viewport for slower
  // software renderers. Input, shaders, audio and simulation still run normally.
  const gamePage = (options) =>
    browser.newPage({
      ...options,
      ...(process.env.SIGNAL_DPR ? { deviceScaleFactor: Number(process.env.SIGNAL_DPR) } : {}),
    });
  async function launch(page) {
    await page.getByRole('button', { name: /Launch|Resume/ }).click();
    await page.waitForFunction(() => window.SIGNAL && document.querySelector('.hud.on'), null, {
      timeout: 90000,
    });
  }

  const staticPage = await gamePage({ javaScriptEnabled: false });
  await staticPage.goto(GAME);
  ok(await staticPage.locator('a[href="./#signal"]').isVisible(), 'the exit works before JavaScript runs');
  ok(
    (await staticPage.locator('button:visible, .skip:visible').count()) === 0,
    'no inert launch or guide controls appear without JavaScript',
  );
  await staticPage.close();

  const guide = await gamePage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await guide.goto(GAME);
  ok(
    await guide.getByRole('heading', { name: 'Field notes' }).isVisible(),
    'reduced motion opens the notes before gameplay',
  );
  ok(
    (await guide.locator('article:visible').count()) === 6,
    'all six field notes are readable without launching',
  );
  ok(
    !(await guide.evaluate(
      () =>
        !!window.SIGNAL ||
        performance.getEntriesByType('resource').some(({ name }) => name.includes('/three-')),
    )),
    'the guide does not load the 3D engine',
  );
  ok(
    (await guide.locator('.brief__nav .exit').getAttribute('href')) === './#signal',
    'the guide links back to the portfolio',
  );
  await guide.close();

  const fallback = await gamePage({ viewport: { width: 1024, height: 640 } });
  await fallback.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  await fallback.goto(GAME);
  ok(
    (await fallback.getByText(/requires WebGL 2/).isVisible()) &&
      (await fallback.locator('article:visible').count()) === 6,
    'no WebGL still exposes the six notes',
  );
  ok(
    (await fallback.locator('button:visible').count()) === 0,
    'the no-WebGL fallback has no unusable launch action',
  );
  await fallback.close();

  /* 1. Passive visitor: launch and never touch anything again. */
  if (PASSIVE) {
    const p1 = await gamePage({ viewport: { width: 1440, height: 900 } });
    await p1.goto(`${GAME}?tier=0`, { waitUntil: 'load' });
    await launch(p1);
    let sawAssist = false;
    let reached = false;
    let lastState = null;
    for (let i = 0; i < 300; i++) {
      await p1.waitForTimeout(1000);
      const st = await p1.evaluate(() => ({
        d: window.SIGNAL.debug(),
        assist: document.querySelector('.assist')?.classList.contains('on') ?? false,
      }));
      if (st.assist) sawAssist = true;
      lastState = st.d;
      if (st.d.phase === 'dossier' || st.d.collected > 0) {
        reached = true;
        break;
      }
    }
    console.log(
      '      passive end state:',
      JSON.stringify({
        phase: lastState?.phase,
        objective: lastState?.objective,
        collected: lastState?.collected,
        hostiles: lastState?.hostiles,
        node: lastState?.nodes?.[0],
      }),
    );
    ok(sawAssist, 'passive visitor is offered help when the run stalls');
    ok(reached, 'passive visitor reaches a dossier without ever pressing anything');
    if (OUT) await p1.screenshot({ path: `${OUT}/v-passive.png` });
    await p1.close();
  } else {
    skip('passive-visitor checks (SKIP_PASSIVE set)');
  }

  /* 2. Alt-tab must not permanently freeze the run. */
  const p2 = await gamePage({ viewport: { width: 1440, height: 900 } });
  await p2.goto(`${GAME}?tier=0`, { waitUntil: 'load' });
  await p2.getByRole('button', { name: 'Game sound' }).click();
  await launch(p2);
  ok(
    (await p2.locator('.topbar [aria-label="Toggle sound"]').getAttribute('aria-pressed')) === 'false',
    'launch respects the title screen sound toggle',
  );
  await p2.waitForTimeout(3000);
  const before = (await p2.evaluate(() => window.SIGNAL.debug())).distance;
  await p2.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await p2.waitForTimeout(1200);
  await p2.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  // A software renderer can spend several seconds compiling before its next
  // animation frame. Wait for actual movement, with a bound for a frozen run.
  await p2
    .waitForFunction((d) => window.SIGNAL.debug().distance > d + 5, before, { polling: 150, timeout: 30000 })
    .catch(() => {});
  const after = (await p2.evaluate(() => window.SIGNAL.debug())).distance;
  ok(after > before + 5, `run resumes after the tab returns (${before.toFixed(0)} -> ${after.toFixed(0)})`);

  /* 3. Route spine must not lose pips as sectors are cleared. */
  const spine = await p2.evaluate(() => {
    const dots = document.querySelectorAll('.spine__dot');
    dots[0].classList.add('done');
    const cs = getComputedStyle(dots[0]);
    return { count: dots.length, position: cs.position, opacity: cs.opacity };
  });
  ok(spine.count === 6, `spine renders all six pips (${spine.count})`);
  ok(
    spine.position !== 'fixed' && spine.opacity !== '0',
    `a cleared pip stays in the spine (position=${spine.position}, opacity=${spine.opacity})`,
  );

  /*
   * 4. Focus must not escape the pause dialog.
   *
   * Tabbed well past the number of focusable controls in the panel, and both
   * ways. The original version pressed Tab fourteen times forward only, which was
   * enough to pass roughly two runs in three while the skip link — a child of
   * body, outside the inerted subtree — was still reachable. A trap that holds
   * most of the time is not a trap, and a regression test that agrees with it
   * most of the time is worse than none.
   */
  ok(
    (await p2.locator('.topbar .exit').getAttribute('href')) === './#signal',
    'the in-flight exit targets the portfolio project',
  );
  await p2.keyboard.press('b');
  await p2.getByRole('heading', { name: 'Field notes' }).waitFor();
  await p2.getByRole('button', { name: 'Resume flight' }).click();
  ok(await p2.locator('.hud.on').isVisible(), 'returning from the guide restores flight');
  await p2.keyboard.press('h');
  await p2.waitForTimeout(800);
  ok(await p2.locator('.ov .exit').isVisible(), 'the pause panel has an exit');
  let escapedTo = null;
  for (let i = 0; i < 40 && !escapedTo; i++) {
    await p2.keyboard.press('Tab');
    escapedTo = await p2.evaluate(() => {
      const a = document.activeElement;
      if (!a || a.closest('.ov')) return null;
      return a.tagName.toLowerCase() + (a.className ? '.' + String(a.className).split(' ')[0] : '');
    });
  }
  for (let i = 0; i < 40 && !escapedTo; i++) {
    await p2.keyboard.press('Shift+Tab');
    escapedTo = await p2.evaluate(() => {
      const a = document.activeElement;
      if (!a || a.closest('.ov')) return null;
      return a.tagName.toLowerCase() + (a.className ? '.' + String(a.className).split(' ')[0] : '');
    });
  }
  ok(!escapedTo, `focus stays inside the pause dialog${escapedTo ? ` (escaped to ${escapedTo})` : ''}`);
  await p2.keyboard.press('Escape');
  await p2.waitForTimeout(400);

  /*
   * 5. The chase camera award must require opening the VENTURES field note.
   *
   * It used to be awarded from visit(), which the director calls the moment the
   * player starts flying toward the sector.
   */
  const award = await p2.evaluate(async () => {
    const app = window.SIGNAL;
    app.goto('ventures');
    await new Promise((r) => setTimeout(r, 1200));
    const onArrival = app.debug().achievements ?? [];
    return { travelling: onArrival.includes('ventures') };
  });
  ok(!award.travelling, 'the ventures award is not granted merely for setting off toward it');
  await p2.close();

  /*
   * 5b. Breaking a node must hand keyboard focus to the dossier's Continue
   * button, or a keyboard-only visitor is given a panel they cannot reach.
   */
  const pk = await gamePage({ viewport: { width: 1440, height: 900 } });
  await pk.goto(`${GAME}?tier=0`, { waitUntil: 'load' });
  await pk.waitForTimeout(2200);
  await launch(pk);
  await pk.waitForTimeout(1500);
  await pk.evaluate(() => {
    window.SIGNAL.goto('origin');
    // Open the dossier the way the mission director does when a node breaks.
    window.SIGNAL.forceDossier();
  });
  await pk.locator('.codex.on').waitFor();
  const focusLanded = await pk.evaluate(() => ({
    open: !!document.querySelector('.codex.on'),
    onContinue: document.activeElement?.classList.contains('codex__continue'),
  }));
  ok(focusLanded.open, 'breaking a node opens the dossier');
  ok(focusLanded.onContinue, 'keyboard focus lands on the dossier Continue button');
  ok(await pk.locator('.codex .exit').isVisible(), 'the field note panel has a portfolio link');
  ok(
    (await pk.locator('.cx-lead').textContent()) === (await pk.locator('.brief__lead').first().textContent()),
    'the in-game field note matches the guide',
  );
  await pk.close();

  /*
   * 5c. No overlay layer may shield the HUD from the mouse.
   *
   * #ui stacks full-viewport fixed layers over the canvas, so any one of them
   * that takes pointer events becomes an invisible shield over everything below
   * it. That is exactly what .mcard did: an ID selector in base.css beat the
   * layer's own `pointer-events: none`, so the route spine hovered, focused and
   * looked entirely alive while every click landed on a transparent div. Two
   * screenshot reviews missed it because the element that swallows the clicks
   * cannot be seen. This asserts the outcome, not the rule: a real click on a
   * route pip has to actually move the mission on.
   */
  const pp = await gamePage({ viewport: { width: 1440, height: 900 } });
  await pp.goto(`${GAME}?tier=0`, { waitUntil: 'load' });
  await pp.waitForTimeout(2200);
  await launch(pp);
  await pp.waitForTimeout(4000);

  const shield = await pp.evaluate(() => {
    const dot = document.querySelector('.spine__dot');
    const r = dot.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    const canvasHit = document.elementFromPoint(window.innerWidth / 2, window.innerHeight * 0.62);
    return {
      onDot: hit ? hit.tagName.toLowerCase() + '.' + String(hit.className).split(' ')[0] : 'nothing',
      reachesDot: !!(hit && hit.closest('.spine__dot')),
      reachesCanvas: !!(canvasHit && canvasHit.tagName === 'CANVAS'),
    };
  });
  ok(shield.reachesDot, `a route pip is the top element at its own coordinates (got ${shield.onDot})`);
  ok(shield.reachesCanvas, 'the canvas is reachable through the HUD, so drag-to-fly still works');

  const beforeObj = await pp.evaluate(() => window.SIGNAL.debug().objective);
  let clicked = true;
  await pp.click('.spine__dot:nth-child(3)', { timeout: 25000 }).catch(() => {
    clicked = false;
  });
  await pp.waitForTimeout(2200);
  const afterObj = await pp.evaluate(() => window.SIGNAL.debug().objective);
  ok(
    clicked && beforeObj !== afterObj,
    `clicking a route pip jumps sector ("${beforeObj}" -> "${afterObj}")`,
  );
  await pp.close();

  /*
   * 5d. The flight readout must never contradict itself.
   *
   * At a locked node the mission takes the throttle away, so the ship glides to a
   * stop — but the boost chip stayed lit the whole way in, showing 74, then 47,
   * then 20, then 0 m/s beside a lit BOOST. A reviewer named that combination as
   * the one thing on screen that looked like an actual bug, which is fair: BOOST
   * is supposed to mean "you are going faster because you asked to".
   *
   * This asserts the invariant across the whole approach rather than waiting for
   * the ship to come to rest. The first version of this check waited for a
   * fully stopped ship, never saw one inside its budget because the glide is
   * asymptotic, and passed on the strength of having observed nothing at all —
   * which is worse than no check, because it reports green.
   */
  const ph = await gamePage({ viewport: { width: 1440, height: 900 } });
  await ph.goto(`${GAME}?tier=0`, { waitUntil: 'load' });
  await ph.waitForTimeout(2200);
  await launch(ph);
  await ph.waitForTimeout(1500);
  await ph.evaluate(() => window.SIGNAL.goto('origin'));
  await ph.keyboard.down('Shift');

  const CRUISE = 68;
  let samples = 0;
  let sawSlowing = false;
  let contradiction = null;
  for (let i = 0; i < 150 && !contradiction; i++) {
    await ph.waitForTimeout(550);
    const s = await ph.evaluate(() => {
      const d = window.SIGNAL.debug();
      return {
        phase: d.phase,
        speed: d.speed,
        label: document.querySelector('.flight__speed b')?.textContent,
        boostLit: document.querySelector('.flight__boost')?.classList.contains('on'),
      };
    });
    if (s.phase === 'dossier' || s.phase === 'complete') break;
    samples++;
    // The mission is visibly throttling the ship back toward the node.
    if (s.speed < CRUISE - 4) sawSlowing = true;
    if (s.boostLit && s.speed < CRUISE) contradiction = s;
    if (s.label === 'HOLD' && s.boostLit) contradiction = s;
    if (s.phase === 'node' && s.speed < 2 && samples > 6) break;
  }
  await ph.keyboard.up('Shift');
  ok(samples > 6, `the flight readout was actually sampled during an approach (${samples} samples)`);
  ok(sawSlowing, 'the ship was observed being throttled back on the way into a node');
  ok(
    !contradiction,
    `BOOST is never lit while the ship is slower than cruise (${JSON.stringify(contradiction)})`,
  );
  await ph.close();

  /*
   * 5e. The console must be clean through a real fight.
   *
   * Every behavioural check in this file passed while the threat-marker shader
   * failed to compile, because a ShaderMaterial whose fragment shader will not
   * build simply draws nothing — the game plays identically, the debug hook
   * reports identically, and the markers are just gone. It shipped, and it was
   * caught by a reviewer reading the console rather than by anything here.
   *
   * A shader is declared broken by the GPU, out loud, on first use. Listening for
   * that costs one page and covers every material in the project at once, which
   * is a far better return than asserting anything about markers specifically.
   * Enemies only spawn on engagement, so this has to actually get into a fight.
   */
  const pc = await gamePage({ viewport: { width: 1200, height: 700 } });
  const consoleErrors = [];
  pc.on('console', (m) => {
    if (m.type() !== 'error' && m.type() !== 'warning') return;
    const t = m.text();
    // Font CDNs and analytics are not ours and are blocked in some sandboxes.
    if (/fonts\.googleapis|fonts\.gstatic|favicon/i.test(t)) return;
    consoleErrors.push(`${m.type()}: ${t.slice(0, 300)}`);
  });
  pc.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e.message.slice(0, 300)}`));
  await pc.goto(`${GAME}?tier=2`, { waitUntil: 'load' });
  await pc.waitForTimeout(2200);
  await launch(pc);
  await pc.waitForTimeout(1800);
  await pc.evaluate(() => window.SIGNAL.goto('origin'));
  const travelMusic = await pc.evaluate(() => window.SIGNAL.debug().music);
  await pc.keyboard.down('Space');
  let fought = false;
  let fightMusic = null;
  for (let i = 0; i < 90 && !fought; i++) {
    await pc.waitForTimeout(700);
    const d = await pc.evaluate(() => window.SIGNAL.debug());
    fought = d.hostiles > 0;
    if (fought) {
      fightMusic = d.music;
      // Peak over a second, sampled in-page every 40 ms — how a level meter reads.
      // A single snapshot is one 43 ms window, and one of those landing in a
      // headless-sandbox stall read as silence while a continuous trace of the
      // same fight never dropped below -56 dBFS. A dead graph is silent on every
      // sample, so this cannot hide one.
      fightMusic.level = await pc.evaluate(
        () =>
          new Promise((res) => {
            const levels = [];
            const id = setInterval(() => {
              levels.push(window.SIGNAL.debug().music.level);
              if (levels.length >= 25) {
                clearInterval(id);
                res(Math.max(...levels));
              }
            }, 40);
          }),
      );
    }
  }
  await pc.waitForTimeout(2500);
  await pc.keyboard.up('Space');
  // Also exercise the node, dossier and completion materials.
  await pc.evaluate(() => window.SIGNAL.forceDossier());
  await pc
    .waitForFunction(() => window.SIGNAL.debug().music.mood === 'dossier', null, {
      polling: 100,
      timeout: 30000,
    })
    .catch(() => {});
  const dossierMusic = await pc.evaluate(() => window.SIGNAL.debug().music);
  ok(fought, 'the console check actually reached a fight, so enemy materials were built');
  ok(
    consoleErrors.length === 0,
    `no console errors during a real run (${consoleErrors.length}): ${consoleErrors.slice(0, 3).join(' | ')}`,
  );

  /*
   * 5e2. The score must follow the game, and must actually make sound.
   *
   * The music is a WebAudio graph conducted from the frame loop. The failure this
   * guards is the one every procedural-audio bug takes: a gain somewhere left at
   * zero, or a context that never left `suspended`, plays perfect silence, throws
   * nothing, and reports every mood change correctly. So this reads the level off
   * the final mix, not just the mood the conductor believes it set.
   */
  ok(
    travelMusic.mood === 'travel' &&
      fightMusic?.mood !== undefined &&
      ['combat', 'boss'].includes(fightMusic.mood),
    `the score moves from travel to a fight (${travelMusic.mood} -> ${fightMusic?.mood})`,
  );
  ok(dossierMusic.mood === 'dossier', `the score strips back while a dossier is open (${dossierMusic.mood})`);
  ok(
    fightMusic?.ctx === 'running' && Number.isFinite(fightMusic?.level) && fightMusic.level > -60,
    `the mix is audible during a fight (ctx ${fightMusic?.ctx}, ${fightMusic?.level} dBFS)`,
  );

  /* 5e3. `music off` in the terminal silences the score and survives a reload. */
  await pc.keyboard.press('Escape');
  await pc.keyboard.press('`');
  await pc.waitForTimeout(300);
  await pc.keyboard.type('music off');
  await pc.keyboard.press('Enter');
  await pc.waitForTimeout(300);
  const musicOff = await pc.evaluate(() => ({
    on: window.SIGNAL.debug().music.on,
    saved: JSON.parse(localStorage.getItem('signal.save.v2')).music,
  }));
  ok(
    musicOff.on === false && musicOff.saved === false,
    `\`music off\` stops the score and is saved (${JSON.stringify(musicOff)})`,
  );
  await pc.close();

  /*
   * 5e4. A kill must be felt: a hit marker on the reticle, a score popup, and a
   * hit-stop. Its own page at tier 0, because on a software renderer at tier 2
   * the simulation crawls at a tenth of real time and a fight can run for a
   * minute of wall clock before anything dies.
   */
  const pj = await gamePage({ viewport: { width: 1200, height: 700 } });
  await pj.goto(`${GAME}?tier=0`, { waitUntil: 'load' });
  await pj.waitForTimeout(2000);
  await launch(pj);
  await pj.waitForTimeout(1200);
  await pj.evaluate(() => {
    window.SIGNAL.goto('origin');
    // Recorded as it happens rather than sampled afterwards: a hit marker lasts a
    // third of a second, a popup under one, a hit-stop a few hundredths.
    window.__juice = { kill: false, floater: false, stop: false };
    new MutationObserver(() => {
      if (document.querySelector('.reticle.kill')) window.__juice.kill = true;
      if (document.querySelector('.floater.go')) window.__juice.floater = true;
    }).observe(document.querySelector('.hud'), {
      subtree: true,
      attributes: true,
      attributeFilter: ['class'],
    });
    const watch = () => {
      if (window.SIGNAL.debug().dilation < 0.9) window.__juice.stop = true;
      requestAnimationFrame(watch);
    };
    watch();
  });
  // The pilot holds the fire key and never steers. Random formations can
  // avoid that line for an entire wave, leaving no feedback to measure.
  // Arrange one spawned scout on the centre lane for this assertion only.
  // The guns, collisions, damage, score and effects all use normal gameplay.
  await pj.waitForFunction(
    () => {
      const scout = window.SIGNAL.combat.pools.drone.find((e) => e.alive);
      if (!scout) return false;
      Object.assign(scout, { baseX: 0, baseY: 0, ampX: 0, ampY: 0, targetLead: 64 });
      return true;
    },
    null,
    { timeout: 90_000 },
  );
  const killsBefore = await pj.evaluate(() => JSON.parse(localStorage.getItem('signal.save.v2')).kills);
  await pj.keyboard.down('Space');
  let juice = { kill: false, floater: false, stop: false, kills: killsBefore };
  for (let i = 0; i < 80 && !(juice.kill && juice.floater && juice.stop); i++) {
    await pj.waitForTimeout(750);
    juice = await pj.evaluate(() => ({
      ...window.__juice,
      kills: JSON.parse(localStorage.getItem('signal.save.v2')).kills,
    }));
  }
  await pj.keyboard.up('Space');
  // Assert the precondition: "no marker" means nothing if nothing died.
  const killed = juice.kills > killsBefore;
  ok(killed, `the kill-feedback check actually got a kill (${killsBefore} -> ${juice.kills})`);
  ok(killed && juice.kill, 'a kill flashes the reticle hit marker');
  ok(killed && juice.floater, 'a kill throws a score popup');
  ok(killed && juice.stop, 'a kill briefly stops time');
  await pj.close();

  /*
   * 5f. The dossier must be readable from the keyboard alone.
   *
   * Two separate faults met here. The reading pane was permanently focusable, so
   * on dossiers short enough to fit it was a Tab stop with no focus ring that did
   * nothing when pressed. And the arrow keys are the flight controls, so the
   * default scroll action both moved the panel and steered the ship — on a short
   * dossier, all it did was steer. A keyboard visitor could reach a chapter of
   * the guide and have no way to read past the fold.
   */
  const pk2 = await gamePage({ viewport: { width: 1024, height: 450 } });
  await pk2.goto(`${GAME}?tier=0`, { waitUntil: 'load' });
  await pk2.waitForTimeout(2200);
  await launch(pk2);
  await pk2.waitForTimeout(1400);
  await pk2.evaluate(async () => {
    window.SIGNAL.goto('origin');
    await new Promise((r) => setTimeout(r, 900));
    window.SIGNAL.forceDossier();
  });
  await pk2.waitForTimeout(2200);

  const pane = await pk2.evaluate(() => {
    const b = document.querySelector('.codex__body');
    return { scrollable: b.scrollHeight - b.clientHeight > 4, tabindex: b.getAttribute('tabindex') };
  });
  ok(
    pane.scrollable === (pane.tabindex === '0'),
    `the reading pane is a tab stop exactly when it scrolls (${JSON.stringify(pane)})`,
  );

  if (pane.scrollable) {
    // Deliberately does NOT focus the pane first. When a node breaks, focus lands
    // on Continue, and that is exactly when a reader reaches for the arrow keys —
    // an earlier version of this check focused the pane by hand, which tested a
    // path no visitor takes and raced the deferred focus into a flaky pass.
    const before = await pk2.evaluate(() => window.SIGNAL.debug().offset);
    await pk2.keyboard.press('ArrowDown');
    await pk2.keyboard.press('ArrowDown');
    await pk2.waitForTimeout(500);
    const after = await pk2.evaluate(() => ({
      top: document.querySelector('.codex__body').scrollTop,
      offset: window.SIGNAL.debug().offset,
    }));
    ok(after.top > 0, `arrow keys scroll the dossier from wherever focus landed (scrollTop ${after.top})`);
    ok(
      before[0] === after.offset[0] && before[1] === after.offset[1],
      `reading the dossier does not fly the ship (${JSON.stringify(before)} -> ${JSON.stringify(after.offset)})`,
    );
  } else {
    skip('arrow-key scrolling (this dossier fits its panel)');
  }
  await pk2.close();

  /* 5. Title card must survive a narrow viewport. */
  const p3 = await gamePage({ viewport: { width: 320, height: 720 } });
  await p3.goto(`${GAME}?tier=0`, { waitUntil: 'load' });
  await p3.waitForTimeout(2500);
  const narrow = await p3.evaluate(() => {
    const inner = document.querySelector('.boot__inner');
    return {
      inner: inner ? inner.getBoundingClientRect().width : 0,
      doc: document.documentElement.clientWidth,
    };
  });
  ok(
    narrow.inner > 0 && narrow.inner <= narrow.doc + 1,
    `title card fits a 320px viewport (card ${narrow.inner.toFixed(0)}px in ${narrow.doc}px)`,
  );
  if (OUT) await p3.screenshot({ path: `${OUT}/v-320.png` });
  ok(await p3.locator('.boot .exit').isVisible(), 'the title screen offers an exit on narrow phones');
  await p3.keyboard.press('Tab');
  await p3.keyboard.press('Enter');
  ok(
    (await p3.locator('.brief h1:focus').count()) === 1,
    'the first Tab stop can skip flight and focus the guide',
  );
  await p3.close();

  /* 6. Mobile: the brief keeps navigation, and the game HUD does not collide. */
  const m = await gamePage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  await m.goto(GAME, { waitUntil: 'load' });
  await m.waitForTimeout(2500);
  await m.getByRole('button', { name: 'Field notes' }).click();
  ok(await m.locator('.brief__nav .exit').isVisible(), 'the phone guide has a portfolio link');
  ok(await m.locator('.brief__nav button').isVisible(), 'the phone guide offers a way to play');
  if (OUT) await m.screenshot({ path: `${OUT}/v-mobile-brief.png` });
  await launch(m);
  ok(await m.locator('.topbar .exit').isVisible(), 'the phone HUD has a portfolio link');
  await m.waitForTimeout(4500);
  if (OUT) await m.screenshot({ path: `${OUT}/v-mobile-game.png` });
  const collide = await m.evaluate(() => {
    const a = document.querySelector('.shards')?.getBoundingClientRect();
    const b = document.querySelector('.tc__hint')?.getBoundingClientRect();
    if (!a || !b) return 'missing';
    return !(a.right < b.left || b.right < a.left || a.bottom < b.top || b.bottom < a.top);
  });
  ok(collide === false, `touch hint does not overlap the shard counter (${collide})`);

  /*
   * The touch fly-band is a wide strip across the lower screen. If it takes
   * pointer events it eats every drag-to-fly gesture on a phone, leaving the ship
   * unsteerable while the boost button inside it still works — so the band has to
   * pass touches through and only its buttons opt back in.
   */
  const band = await m.evaluate(() => {
    const tc = document.querySelector('.tc');
    if (!tc) return 'missing';
    const r = tc.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + 8);
    return {
      layer: getComputedStyle(tc).pointerEvents,
      btn: document.querySelector('.tc__btn')
        ? getComputedStyle(document.querySelector('.tc__btn')).pointerEvents
        : 'missing',
      through: !!(hit && hit.tagName === 'CANVAS'),
    };
  });
  ok(
    band !== 'missing' && band.through,
    `a drag in the touch band reaches the canvas (${JSON.stringify(band)})`,
  );
  ok(band !== 'missing' && band.btn === 'auto', 'the boost button still takes taps');
  // Every page here holds a live WebGL context and Chromium caps how many it will
  // keep. Leaving this one open made the next navigation hang rather than fail.
  await m.close();

  /*
   * 7. A returning visitor must be stopped at every sector, not flown past them.
   *
   * With every node already open, arriving at one used to advance the run to the
   * next sector on the spot — no stop, no dossier, no acknowledgement. A visitor
   * coming back to re-read something, or anyone replaying the corridor, flew the
   * entire route end to end without seeing any of the six field notes.
   */
  const seedCleared = () => {
    const counts = { origin: 5, ventures: 6, forge: 7, arcade: 6, track: 6, uplink: 5 };
    const shards = {};
    for (const [k, n] of Object.entries(counts)) shards[k] = Array.from({ length: n }, (_, i) => `${k}-${i}`);
    localStorage.setItem(
      'signal.save.v2',
      JSON.stringify({
        v: 2,
        xp: 2000,
        shards,
        achievements: ['node-1'],
        visited: Object.keys(counts),
        brief: false,
        seenIntro: true,
        muted: true,
        kills: 50,
        nodes: 6,
      }),
    );
  };

  const pr = await gamePage({ viewport: { width: 1440, height: 900 } });
  await pr.addInitScript(seedCleared);
  await pr.goto(`${GAME}?tier=0`, { waitUntil: 'load' });
  await pr.waitForTimeout(2200);
  await launch(pr);
  await pr.waitForTimeout(900);

  // A cleared save used to resume at the LAST sector, so "launch" meant a few
  // seconds of flight and then an empty finished run.
  const landed = await pr.evaluate(() => window.SIGNAL.debug().sector);
  ok(landed === 'origin', `a visitor who cleared everything relaunches at ORIGIN (got ${landed})`);

  const beforeSave = await pr.evaluate(() => JSON.parse(localStorage.getItem('signal.save.v2')));
  await pr.evaluate(() => window.SIGNAL.goto('uplink'));
  let arrival = null;
  let peakSpeed = 0;
  let sawHostiles = false;
  let boostLitUnasked = false;
  for (let i = 0; i < 150 && !arrival; i++) {
    await pr.waitForTimeout(700);
    const d = await pr.evaluate(() => {
      const dbg = window.SIGNAL.debug();
      return {
        phase: dbg.phase,
        sector: dbg.sector,
        speed: dbg.speed,
        hostiles: dbg.hostiles,
        codex: !!document.querySelector('.codex.on'),
        boost: document.querySelector('.flight__boost')?.classList.contains('on') ?? false,
      };
    });
    // Rolling past is the failure: the sector under the ship changes without the
    // run ever entering the dossier phase.
    if (d.sector !== 'uplink') break;
    if (d.phase !== 'dossier') {
      peakSpeed = Math.max(peakSpeed, d.speed);
      if (d.hostiles > 0) sawHostiles = true;
      if (d.boost) boostLitUnasked = true;
    }
    if (d.phase === 'dossier' && d.codex) arrival = d;
  }
  ok(!!arrival, 'arriving at an already-open node stops the ship and hands the dossier back');

  /*
   * 7a. The approach to an already-open sector is a transit, not an encounter.
   *
   * It used to be flown at the same cruise as a first visit, with the same waves,
   * so the objective line read "Clear the scout drones — 7 hostiles remaining" on
   * a sector whose dossier opens on arrival whatever the visitor does. Naming an
   * objective that is not one is the actual defect; the speed is the comfort.
   */
  ok(
    peakSpeed > 90,
    `a re-read approach cruises faster than a first visit (peak ${peakSpeed.toFixed(1)} m/s, base 68)`,
  );
  ok(!sawHostiles, 'no wave is spawned to defend a node that is already open');
  ok(!boostLitUnasked, 'the faster transit does not light BOOST on its own');

  if (arrival) {
    await pr.getByRole('button', { name: 'Continue the run' }).click();
    await pr.waitForTimeout(2600);
    const fin = await pr.evaluate(() => ({
      phase: window.SIGNAL.debug().phase,
      open: !!document.querySelector('.finale.on'),
      save: JSON.parse(localStorage.getItem('signal.save.v2')),
    }));
    ok(fin.open && fin.phase === 'complete', `the last dossier's Continue reaches the finale (${fin.phase})`);
    // Re-reading a chapter must not pay out again.
    ok(
      fin.save.xp === beforeSave.xp && fin.save.nodes === beforeSave.nodes,
      `re-reading an open dossier awards nothing (xp ${beforeSave.xp}->${fin.save.xp}, nodes ${beforeSave.nodes}->${fin.save.nodes})`,
    );

    /*
     * 7b. The finale's calls to action must be on screen.
     *
     * This panel shipped completely unstyled: the stylesheet was renamed from
     * `.done` to `.finale` at the block and nowhere else, so every element rule
     * still said `.done__*` while the markup said `.finale__*`. Nothing matched —
     * no width cap, no padding, no background, no scroll — and the card rendered
     * 1400x1624px in a 900px viewport with all four CTAs below the fold. It is
     * the one screen a visitor only reaches by finishing, which is exactly why no
     * screenshot review ever caught it.
     */
    const cta = await pr.evaluate(() => {
      const card = document.querySelector('.finale__card');
      const cs = getComputedStyle(card);
      return {
        styled: cs.backgroundImage !== 'none' && cs.maxHeight !== 'none',
        offscreen: [...document.querySelectorAll('.finale__actions > *')]
          .filter((b) => {
            const r = b.getBoundingClientRect();
            return r.bottom > window.innerHeight + 1 || r.top < -1 || r.right > window.innerWidth + 1;
          })
          .map((b) => b.textContent.trim()),
      };
    });
    ok(await pr.locator('.finale a[href="./#signal"]').isVisible(), 'the finale links back to the portfolio');
    ok(cta.styled, 'the finale card picks up its own stylesheet');
    // The award total was a hard-coded "/10" against fifteen awards, so a thorough
    // visitor's reward screen read "14/10".
    const awards = await pr.evaluate(() => {
      const cell = [...document.querySelectorAll('.finale *')].find(
        (n) => /^\d+\/\d+$/.test(n.textContent.trim()) && /award/i.test(n.parentElement?.textContent ?? ''),
      );
      return cell ? cell.textContent.trim() : null;
    });
    const [got, of] = (awards ?? '0/0').split('/').map(Number);
    ok(awards !== null && got <= of && of > 10, `the finale's award total is the real one (${awards})`);
    ok(
      cta.offscreen.length === 0,
      `every finale CTA is on screen (off: ${cta.offscreen.join(', ') || 'none'})`,
    );

    /*
     * 7c. There must be a way to fly it again that is not "wipe everything".
     *
     * The run had an ending and no beginning to go back to: the only control that
     * restarted the corridor was the two-step button that first destroys every
     * shard, rank and award.
     */
    await pr.getByRole('button', { name: 'Fly it again' }).click();
    await pr.waitForTimeout(2200);
    const again = await pr.evaluate(() => ({
      ...window.SIGNAL.debug(),
      finale: !!document.querySelector('.finale.on'),
    }));
    ok(
      again.sector === 'origin' && again.phase === 'travel' && !again.finale,
      `"Fly it again" restarts the run at ORIGIN (sector ${again.sector}, phase ${again.phase})`,
    );
    ok(again.collected === 35, `restarting keeps every shard already earned (${again.collected}/35)`);
  }
  await pr.close();

  console.log('\n' + (fails.length ? 'FAILURES:\n' + fails.join('\n') : 'ALL CHECKS PASSED'));
  process.exitCode = fails.length ? 1 : 0;
}
