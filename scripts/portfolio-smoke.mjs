/**
 * Browser tests for the actual build, served under a GitHub Pages-style path.
 * Run npm run build && npm run test:portfolio. No live service is contacted.
 */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { chromium, firefox, webkit } from 'playwright';
import { chromiumOptions, env, serveBuild } from './browser.mjs';

const require = createRequire(import.meta.url);
const prefix = '/Knotz3DPortfolio/';
const server = await serveBuild(prefix);
const { origin } = server;
const home = origin + prefix;
const canonical = 'https://knotz3d-portfolio.vercel.app/';
const checkedPages = new Set();

let browser;
let checks = 0;
const failures = new Set();
function check(condition, message) {
  assert.ok(condition, message);
  checks++;
}

async function tab(width = 1440, height = 900, options = {}) {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: 'reduce',
    ...(browser.browserType() !== firefox && { isMobile: width <= 760 }),
    hasTouch: width <= 760,
    ...options,
  });
  page.setDefaultTimeout(12_000);
  page.on('pageerror', (error) => failures.add(error.message));
  page.on('response', (res) => {
    if (res.status() >= 400) failures.add(res.status() + ' ' + res.url());
  });
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    // WebKit exposes the in-memory texture URLs from the fighter's GLB here.
    if (url.origin === origin && (url.protocol === 'blob:' || url.pathname.startsWith(prefix))) {
      return route.continue();
    }
    failures.add('Unexpected request ' + url.href);
    return route.abort();
  });
  return page;
}

async function inspect(page, slug = '') {
  const response = await page.goto(home + slug);
  check(response.ok(), 'Missing document ' + slug);
  const issues = await page.evaluate(async (base) => {
    const problems = [];
    await document.fonts.ready;
    await Promise.all(
      [...document.images]
        .filter((i) => i.hasAttribute('src'))
        .map(async (img) => {
          img.loading = 'eager';
          try {
            await img.decode();
          } catch {
            problems.push('Missing image ' + img.src);
          }
          if (!img.hasAttribute('alt')) problems.push('Missing alt ' + img.src);
        }),
    );
    if (document.documentElement.scrollWidth > innerWidth + 1) problems.push('Horizontal overflow');
    if (document.querySelectorAll('h1').length !== 1) problems.push('Missing heading');
    if (!document.querySelector('link[rel=canonical]')?.href) problems.push('Missing canonical');
    if (document.querySelector('link[rel="ai-catalog"]')?.href !== base + 'ai-catalog.json')
      problems.push('Missing discovery link');
    if (
      document.querySelector('link[rel="alternate"][type="application/json"]')?.href !==
      base + 'projects.json'
    )
      problems.push('Missing project feed');
    for (const link of document.links) {
      if (link.pathname === location.pathname && link.hash && !document.getElementById(link.hash.slice(1))) {
        problems.push('Missing fragment ' + link.hash);
      }
    }
    return problems;
  }, home);
  check(!issues.length, slug + ' ' + issues.join(', '));
  if (!checkedPages.has(slug)) {
    const metadata = await page.evaluate(async (base) => {
      const content = (selector) => document.querySelector(selector)?.content;
      const og = content('[property="og:image"]');
      const image = new Image();
      image.src = base + new URL(og).pathname.slice(1);
      const bookmark = new Image();
      bookmark.src = document.querySelector('link[rel="apple-touch-icon"]').href;
      await Promise.all([image.decode(), bookmark.decode()]);
      return {
        bookmark: [bookmark.naturalWidth, bookmark.naturalHeight],
        canonical: document.querySelector('link[rel=canonical]').href,
        url: content('[property="og:url"]'),
        og,
        twitter: content('[name="twitter:image"]'),
        width: image.naturalWidth,
        height: image.naturalHeight,
      };
    }, home);
    const name = slug || 'Home';
    check(
      metadata.canonical === canonical + slug && metadata.url === metadata.canonical,
      name + ' public URL',
    );
    check(metadata.og.startsWith(canonical) && metadata.og === metadata.twitter, name + ' share image URL');
    check(metadata.width === 1200 && metadata.height === 630, name + ' 1200 × 630 share card');
    check(metadata.bookmark.join('x') === '180x180', name + ' home screen icon');
    checkedPages.add(slug);
  }
}

async function accessible(page, label) {
  if (!(await page.evaluate(() => !!window.axe))) {
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
  }
  const violations = await page.evaluate(async () => {
    const { violations } = await window.axe.run({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      resultTypes: ['violations'],
    });
    return violations.map((v) => v.id + ' ' + v.nodes.map((n) => n.target.join(' ')).join(', '));
  });
  check(violations.length === 0, label + ' accessibility failures ' + violations.join(' / '));
}
function group(name) {
  check(failures.size === 0, [...failures].join('\n'));
  console.log('PASS  ' + name);
}

async function indexFiles() {
  const [feed, manifest, text] = await Promise.all(
    ['projects.json', 'ai-catalog.json', 'llms.txt'].map((file) => fetch(home + file)),
  );
  check(feed.ok && manifest.ok && text.ok, 'Project discovery files are served');
  const items = await feed.json();
  const { entries } = await manifest.json();
  const readingList = await text.text();
  check(
    items.length === projects.length && items.every((p, i) => p.url === canonical + projectPath(projects[i])),
    'Published projects in portfolio order',
  );
  const operation = entries[0].data.paths['/projects.json'];
  const schema = operation.get.responses['200'].content['application/json'].schema.items;
  check(
    entries.length === 1 && Object.keys(operation).join() === 'get',
    'Discovery only lists the public GET operation',
  );
  check(
    items.every(
      (p) =>
        schema.required.every((key) => key in p) && Object.keys(p).every((key) => key in schema.properties),
    ),
    'Public project fields agree with the schema',
  );
  check(
    items.every((p) => readingList.includes(p.url) && readingList.includes(p.status)),
    'Reading list includes the public pages and their statuses',
  );
  check(
    items[0].status === 'In development' &&
      items.at(-1).status.includes('CP10') &&
      items.at(-1).notice.includes('flashing lights'),
    'Development status and jam build warning',
  );
  group('Public project feed, reading list and discovery metadata');
}

async function missingPage() {
  const page = await tab(320, 640);
  const missing = home + 'old/work/unavailable.html';
  const response = await page.goto(missing);
  check(response.status() === 404, 'Unknown document returns a real 404');
  failures.delete('404 ' + missing);
  await page.locator('figure img').evaluate((img) => img.decode());
  check(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
    'Narrow 404 layout',
  );
  check(
    (await page.locator('meta[name="robots"]').getAttribute('content')) === 'noindex',
    'Missing page is excluded from search',
  );
  check(
    await page
      .locator('nav a')
      .evaluateAll(
        (links, home) => links.map((a) => a.href).join() === [home + '#work', home + '#arcade'].join(),
        home,
      ),
    'Recovery links use the local base',
  );
  if (browser.browserType() === chromium) await accessible(page, 'Missing page');
  await page.locator('nav a').first().click();
  await page.locator('.projects').waitFor();
  check(page.url() === home + '#work', 'Recovery reaches the portfolio');
  await page.close();
  group('Deep missing links, 404 artwork and recovery');
}

async function landing() {
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const entries = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]).sort();
  const expected = ['', ...projects.map(projectPath)].map((path) => canonical + path).sort();
  check(entries.join() === expected.join(), 'Sitemap lists the home page and every project exactly once');
  const page = await tab();
  // Exercise the clipboard affordance without touching the system clipboard.
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (value) => {
          window.copied = value;
        },
      },
    }),
  );
  await inspect(page);
  const person = await page
    .locator('script[type="application/ld+json"]')
    .evaluate((el) => JSON.parse(el.textContent));
  check(
    person.name === 'Jay W. Snyder' && person.url === canonical && person.worksFor.length === 3,
    'Person metadata',
  );
  check((await page.locator('.projects article').count()) === 6, 'Six featured projects');
  check(
    !(await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .some((entry) => /three-|fighter|\.glb$|\.mp4$|\/run-/.test(entry.name)),
    )),
    'Landing page must not load game engines, game logic or film',
  );
  await accessible(page, 'Home');
  await page.keyboard.press('Tab');
  check(await page.locator('.skip').evaluate((el) => el === document.activeElement), 'Skip link first');
  await page.keyboard.press('Enter');
  check(page.url().endsWith('#work'), 'Skip link targets work');
  for (const [name, count] of [
    ['Games', 3],
    ['Business', 2],
    ['All', 6],
    ['AI', 2],
  ]) {
    const target = page.locator('.filters').getByRole('button', { name, exact: true });
    await target.click();
    check((await target.getAttribute('aria-pressed')) === 'true', name + ' pressed');
    check((await page.locator('.project-tile:visible').count()) === count, name + ' projects');
    check(
      (await page.locator('.filter-result').textContent()).includes(count + ' projects'),
      name + ' announcement',
    );
  }
  await page
    .locator('.project-tile:visible')
    .first()
    .click({ position: { x: 40, y: 65 } });
  check(page.url().endsWith('work/dazzle-divas.html'), 'Card artwork opens the correct case');
  await page.goBack();
  await page.locator('.filters [aria-pressed=true]').waitFor();
  check((await page.locator('.filters [aria-pressed=true]').textContent()) === 'AI', 'Filter survives back');
  await page.emulateMedia({ media: 'print' });
  check(
    (await page.locator('.project-tile:visible').count()) === projects.length,
    'Print view includes every project',
  );
  for (const format of ['Letter', 'A4']) {
    const print = (await page.pdf({ format, printBackground: true })).toString('latin1');
    check(print.match(/\/Type\s*\/Page\b/g)?.length === 1, 'One printed page at ' + format);
  }
  await page.emulateMedia({ media: 'screen' });
  const link = page.locator('.profile-download');
  check(
    (await link.evaluate((a) => a.href)) === home + 'jay-snyder.pdf',
    'Profile download respects the site path',
  );
  const downloaded = page.waitForEvent('download');
  await link.click();
  const download = await downloaded;
  const profile = (await readFile(await download.path())).toString('latin1');
  check(
    profile.startsWith('%PDF-') && !profile.includes('127.0.0.1'),
    'Public PDF has no local preview URLs',
  );
  check(
    projects.every((slug) => profile.includes(canonical + projectPath(slug))),
    'PDF links all six cases',
  );
  await page.locator('.flip').click();
  check(
    await page
      .locator('#photo-label')
      .textContent()
      .then((t) => t.includes('towel crabs')),
    'Next print',
  );
  await page.keyboard.press('ArrowLeft');
  check((await page.locator('.counter').textContent()) === '1 / 3', 'Previous print');
  await page.locator('.email button').click();
  check((await page.evaluate(() => window.copied)) === 'jwsnyder@gmail.com', 'Copy email');
  check((await page.locator('.email a').getAttribute('href')) === 'mailto:jwsnyder@gmail.com', 'Email link');
  await page.locator('#signal').click();
  await page.locator('.brief__nav .exit').click();
  check(page.url() === home + '#signal', 'Return from SIGNAL reaches its cartridge');
  await page.close();
  group('Home, project filters, photo album, contact and arcade round trip');
}

async function cabinetMotion() {
  const page = await tab(1280, 800, { reducedMotion: 'no-preference' });
  await page.goto(home);
  await page.locator('.crt.live').waitFor();
  const cabinet = await page.locator('.cabinet').boundingBox();
  for (const [x, position] of [
    [0.16, '0%'],
    [0.86, '100%'],
  ]) {
    await page.mouse.move(cabinet.x + x * cabinet.width, cabinet.y + cabinet.height * 0.47);
    await page.waitForFunction(
      (pos) => document.querySelector('.lever.tilting')?.style.backgroundPositionX === pos,
      position,
    );
    check(
      await page
        .locator('.lever')
        .evaluate((el) => getComputedStyle(el).backgroundImage.includes('lever.webp')),
      'Rendered lever follows the pointer at ' + position,
    );
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.mouse.move(cabinet.x + 20, cabinet.y + cabinet.height * 0.45);
  await page.locator('.lever:not(.tilting)').waitFor({ state: 'attached' });
  check(
    (await page.locator('.lever.tilting').count()) === 0,
    'Live reduced motion preference centers the lever',
  );
  await page.close();
  group('Animated console, steering and live reduced motion preference');
}

async function layouts() {
  const page = await tab(390, 844);
  await inspect(page);
  for (const width of [320, 360, 390, 415, 540, 720, 760, 761, 820, 980, 1024, 1280, 1440, 1920, 2560]) {
    await page.setViewportSize({ width, height: width < 900 ? 844 : 900 });
    const errors = await page.evaluate(async () => {
      await document.fonts.ready;
      const problems = [];
      if (document.documentElement.scrollWidth > innerWidth + 1) problems.push('Page overflow');
      for (const el of document.querySelectorAll(
        'h1,.intro-links,.filters,.project-tile,.contact-main h2 .icon',
      )) {
        const r = el.getBoundingClientRect();
        if (r.left < -1 || r.right > innerWidth + 1)
          problems.push(el.className?.baseVal || el.className || el.tagName);
      }
      return problems;
    });
    check(!errors.length, 'Layout at ' + width + 'px ' + errors.join(', '));
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ forcedColors: 'active' });
  check(
    await page
      .locator('.menu-toggle span')
      .first()
      .evaluate(
        (el) =>
          getComputedStyle(el).backgroundColor !== getComputedStyle(document.documentElement).backgroundColor,
      ),
    'Menu bars remain visible with system colors',
  );
  check(
    await page
      .locator('.filters [aria-pressed=true]')
      .evaluate((el) => getComputedStyle(el).textDecorationLine.includes('underline')),
    'The selected filter has a non-color cue',
  );
  await page.emulateMedia({ forcedColors: 'none' });
  await page.locator('.menu-toggle').tap();
  check(await page.locator('#navigation').isVisible(), 'Mobile menu opens');
  await accessible(page, 'Mobile navigation');
  await page.locator('.menu-toggle').focus();
  await page.keyboard.press('Tab');
  check(
    await page
      .locator('#navigation a')
      .first()
      .evaluate((el) => document.activeElement === el),
    'Tab enters menu',
  );
  await page.keyboard.press('Escape');
  check(!(await page.locator('#navigation').isVisible()), 'Menu closes with Escape');
  await page.locator('.menu-toggle').tap();
  await page.locator('#navigation a[href="#about"]').tap();
  check(
    page.url().endsWith('#about') && !(await page.locator('#navigation').isVisible()),
    'Touch navigation closes menu',
  );
  for (const size of [
    [320, 568],
    [390, 844],
    [740, 360],
    [844, 390],
    [1024, 600],
  ]) {
    await page.setViewportSize({ width: size[0], height: size[1] });
    await page.locator('#coast').tap();
    await page.locator('dialog[open]').waitFor();
    const fits = await page
      .locator('#game')
      .evaluate((el) => el.scrollWidth <= el.clientWidth + 1 && el.scrollHeight <= el.clientHeight + 1);
    check(fits, 'All game controls fit at ' + size.join('×'));
    await page.locator('[data-direction="1"]').tap();
    await page.locator('.race canvas').tap({ position: { x: 20, y: 40 } });
    await page.locator('[data-close]').tap();
    await page.locator('#game').waitFor({ state: 'hidden' });
  }
  await page.close();
  group('Responsive layout, touch controls, keyboard menu and landscape game');
}

async function drive() {
  const page = await tab(1024, 768);
  await page.clock.install({ time: new Date('2026-03-15T18:00:00Z') });
  // With this deterministic draw every prize is on the right, traffic in the middle.
  await page.addInitScript(() => {
    Math.random = () => 0.98;
  });
  await page.goto(home);
  await page.locator('.cabinet').click();
  await page.locator('#game[open]').waitFor();
  await page.keyboard.press('p');
  check((await page.locator('.game-cover h3').textContent()) === 'Paused', 'Pause shortcut');
  await accessible(page, 'Paused Coast Run');
  await page.clock.pauseAt(new Date('2026-03-15T18:01:00Z'));
  await page.locator('[data-sfx]').click();
  check((await page.locator('[data-sfx]').getAttribute('aria-pressed')) === 'true', 'Opt-in effects');
  await page.locator('.game-cover button').click();
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  check(await page.locator('.game-cover').isVisible(), 'Blur pauses the race');
  await page.locator('.game-cover button').click();
  await page.clock.runFor(10000);
  check((await page.locator('.game-cover h3').textContent()) === 'Out of hearts', 'Collision and game over');
  await page.locator('.game-cover button').click();
  await page.keyboard.press('ArrowRight');
  await page.clock.runFor(34000);
  check(
    (await page.locator('.game-cover h3').textContent()) === 'Finish line!',
    'Steering, replay and finish',
  );
  check(
    await page.evaluate(() => Number(localStorage.getItem('knotz.coast.best')) > 1000),
    'High score saved',
  );
  await page.keyboard.press('Escape');
  check(
    await page.locator('.cabinet').evaluate((el) => el === document.activeElement),
    'Focus returns to console',
  );
  await page.close();
  group('Coast Run, collision loss, replay, scoring, finish, pause and sound');
}

const projects = ['civic-shadows', 'dazzle-divas', 'skyrun-daytona', 'knotzaxxon', 'art-lab', 'relic-hunted'];
const projectPath = (slug) => 'work/' + slug + '.html';

async function swipeLeft(page, target) {
  const session = await page.context().newCDPSession(page);
  try {
    await target.scrollIntoViewIfNeeded();
    const { x, y, width, height } = await target.boundingBox();
    // Decelerate before lifting the finger. A zero-duration swipe registers
    // as a fling in Chromium and can consume the following tap.
    const send = (type, fraction) =>
      session.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: fraction === undefined ? [] : [{ x: x + width * fraction, y: y + height / 2 }],
      });
    await send('touchStart', 0.8);
    for (const step of [0.73, 0.61, 0.48, 0.36, 0.27, 0.22, 0.2, 0.199]) {
      await page.waitForTimeout(34);
      await send('touchMove', step);
    }
    await send('touchEnd');
  } finally {
    await session.detach();
  }
}

async function casePages() {
  const page = await tab(1280, 800);
  const narrow = await tab(320, 568);
  for (const [index, slug] of projects.entries()) {
    await inspect(page, projectPath(slug));
    await inspect(narrow, projectPath(slug));
    const next = projects[(index + 1) % projects.length];
    check(
      (await page.locator('.next-project').evaluate((link) => link.href)) === home + projectPath(next),
      slug + ' next project',
    );
    check(
      (await page.locator('.back-link').evaluate((link) => link.href)) === home + '#work',
      slug + ' back link',
    );
    check(await narrow.locator('.case-brief .button').isVisible(), slug + ' primary action');
    await accessible(page, slug);
    if (slug === 'civic-shadows') {
      check((await page.locator('.case-status').textContent()) === 'In development', 'Civic status');
      await page.locator('.case-brief .button').click();
      check(page.url().endsWith('#harbor'), 'Civic action scrolls to the in-game views');
      await page.locator('.scene-picker button').nth(1).click();
      check(
        (await page.locator('.scene-deck img:visible').getAttribute('src')).includes('night'),
        'Night view',
      );
      await page.keyboard.press('ArrowRight');
      check(
        (await page.locator('.scene-deck img:visible').getAttribute('src')).includes('snow'),
        'Winter view',
      );
      await page.locator('.scene-deck .expand').click();
      check(await page.locator('.lightbox').isVisible(), 'Full screen viewer');
      await accessible(page, 'Image dialog');
      await page.keyboard.press('ArrowRight');
      check(
        (await page.locator('.lightbox img').getAttribute('src')).includes('day'),
        'Gallery wraps around',
      );
      await page.keyboard.press('Escape');
      check(!(await page.locator('.lightbox').isVisible()), 'Escape closes gallery');
      check(
        await page.locator('.scene-deck .expand').evaluate((el) => el === document.activeElement),
        'Gallery returns focus',
      );
      await swipeLeft(narrow, narrow.locator('.scene-deck'));
      check(
        (await narrow.locator('.scene-deck img:visible').getAttribute('src')).includes('night'),
        'Swipe changes view',
      );
      check(!(await narrow.locator('.lightbox').isVisible()), 'Swipe does not trigger a click');
      await narrow.locator('.scene-deck .expand').tap();
      await narrow.locator('.lightbox[open] img[src]').evaluate((img) => img.decode());
      await swipeLeft(narrow, narrow.locator('.lightbox img'));
      check(
        (await narrow.locator('.lightbox img').getAttribute('src')).includes('snow'),
        'Swipe in image viewer',
      );
      await narrow.locator('.lightbox .close').tap();
    }
    if (slug === 'dazzle-divas' || slug === 'art-lab') {
      await page.locator('.demo-action').click();
      const target = slug === 'dazzle-divas' ? '#dispatch' : '#editor';
      check(page.url().endsWith(target) && (await page.locator(target).isVisible()), 'Try the local demo');
    }
    if (slug === 'dazzle-divas') {
      await narrow.locator('.scene-picker button').nth(1).tap();
      check(
        (await narrow.locator('.scene-deck img:visible').evaluate((i) => i.currentSrc)).includes(
          'dispatch-mobile',
        ),
        'Mobile dispatch',
      );
      await narrow.locator('.scene-picker button').last().tap();
      check(
        (await narrow.locator('.scene-deck img:visible').evaluate((i) => i.currentSrc)).includes(
          'proof-mobile',
        ),
        'Mobile report',
      );
      await page.locator('[data-approve]').click();
      check((await page.locator('[data-start]').textContent()) === '11 AM', 'Accept sample change');
      await page.locator('[data-approve]').click();
      await page.locator('[data-decline]').click();
      check((await page.locator('[data-start]').textContent()) === '10 AM', 'Dismiss sample change');
      check(
        await page
          .locator('.proposal')
          .textContent()
          .then((t) => t.includes('Dismissed')),
        'Dismiss announcement',
      );
      await narrow.locator('.checkout [value="14"]').tap();
      check(await narrow.locator('[data-approve]').isDisabled(), 'A late finish blocks approval');
      check(
        (await narrow.locator('.proposal').textContent()).includes('after the 3 PM check-in'),
        'Explain overlap',
      );
      await narrow.locator('.checkout [value="12"]').tap();
      await narrow.locator('[data-approve]').tap();
      check((await narrow.locator('[data-start]').textContent()) === 'noon', 'Alternative sample window');
      await narrow.locator('[data-approve]').tap();
      check(await narrow.locator('.checkout [value="11"]').isChecked(), 'Reset dispatch example');
    }
    if (slug === 'art-lab') {
      const input = page.locator('.type-demo input').first();
      await input.fill('Sunrise & <daylight>');
      await page.keyboard.press('Enter');
      check(
        (await page.locator('.sample-art span').textContent()) === 'Sunrise & <daylight>',
        'Local text layer',
      );
      await page.locator('input[type=range]').last().press('Home');
      check(
        await page.locator('.sample-art img').evaluate((i) => i.style.filter === 'brightness(30%)'),
        'Brightness slider',
      );
      await page.locator('[data-reset]').click();
      await page.waitForFunction(
        () => document.querySelector('.sample-art span').textContent === 'Last light',
      );
      check((await input.inputValue()) === 'Last light', 'Reset type sample');
      await narrow.locator('.type-demo input').first().fill('W'.repeat(32));
      for (const edge of ['Home', 'End']) {
        await narrow.locator('input[type=range]').first().press(edge);
        const fits = await narrow.locator('.sample-art span').evaluate(async (el) => {
          await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          const r = el.getBoundingClientRect();
          const box = el.parentElement.getBoundingClientRect();
          return r.top >= box.top && r.bottom <= box.bottom && r.left >= box.left && r.right <= box.right;
        });
        check(fits, 'Long headline stays inside artwork at ' + edge);
      }
    }
    if (slug === 'knotzaxxon') {
      const model = page.locator('.fighter-host');
      await model.scrollIntoViewIfNeeded();
      await page.locator('.fighter-tools:visible').waitFor({ timeout: 45_000 });
      check(
        (await page.locator('.fighter-spin').getAttribute('aria-label')) === 'Play rotation',
        'Reduced motion pauses ship',
      );
      await page.locator('.fighter-outline').click();
      check(
        (await page.locator('.fighter-outline').getAttribute('aria-pressed')) === 'true',
        'Airframe mode',
      );
      await page.locator('.fighter-spin').click();
      await page.locator('.fighter-canvas').press('ArrowLeft');
      check(
        (await page.locator('.fighter-spin').getAttribute('aria-label')) === 'Play rotation',
        'Keyboard takes over orbit',
      );
      await page.locator('.fighter-reset').click();
      await narrow.locator('.fighter-host').scrollIntoViewIfNeeded();
      const touch = narrow.locator('.fighter-touch');
      await touch.waitFor({ timeout: 45000 });
      const touchAction = () =>
        narrow.locator('.fighter-canvas').evaluate((el) => getComputedStyle(el).touchAction);
      check((await touchAction()).includes('pan-y'), 'Model allows page scrolling on touch');
      await touch.tap();
      check((await touchAction()) === 'none', 'Tap to enter orbit controls');
      await touch.tap();
      check((await touchAction()).includes('pan-y'), 'Done returns to page scrolling');
      const video = page.locator('video');
      await video.evaluate(async (v) => {
        await v.play();
      });
      await page.waitForFunction(() => document.querySelector('video').currentTime > 0.1);
      check(
        await video.evaluate((v) => {
          v.pause();
          return v.videoWidth > 0 && v.muted;
        }),
        'Silent gameplay clip decodes',
      );
    }
  }
  await page.close();
  await narrow.close();
  group('All six case studies, gestures, demos, 3D inspector and video');
}

async function fallbacks() {
  const basic = await tab(360, 800, { javaScriptEnabled: false });
  await inspect(basic);
  check((await basic.locator('.project-tile:visible').count()) === projects.length, 'Static work grid');
  check(await basic.locator('nav#navigation').isVisible(), 'Navigation without scripting');
  check(await basic.locator('.filters').isHidden(), 'No inert project filter controls');
  check(await basic.locator('.hardware').evaluate((img) => img.naturalWidth > 0), 'Console poster available');
  await basic.locator('.project-tile a').first().click();
  check((await basic.locator('.scene-deck img:visible').count()) === 3, 'Static gallery shows all images');
  check(await basic.locator('.story').isVisible(), 'Project body survives disabled scripting');
  await basic.close();

  const offline = await tab();
  await offline.route('**/assets/run-*.js', (route) => route.abort());
  await offline.goto(home);
  await offline.locator('.cabinet').click();
  await offline.locator('.game-error[open]').waitFor();
  check(await offline.locator('.game-error button').isVisible(), 'Game loading failure has a visible exit');
  await offline.locator('.game-error button').click();
  check(
    await offline.locator('.cabinet').evaluate((el) => el === document.activeElement),
    'Loading error restores focus',
  );
  await offline.close();

  const graphics = await tab(1024, 768);
  await graphics.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
    Object.defineProperty(navigator, 'clipboard', { value: undefined });
  });
  await graphics.goto(home);
  check(await graphics.locator('.cabinet').isDisabled(), 'Console stays static without canvas');
  await graphics.locator('.filters button').last().click();
  check((await graphics.locator('.project-tile:visible').count()) === 3, 'Filters survive missing canvas');
  await graphics.locator('.email button').click();
  check(
    (await graphics.evaluate(() => window.getSelection()?.toString())) === 'jwsnyder@gmail.com',
    'Manual copy fallback',
  );
  await graphics.goto(home + projectPath('knotzaxxon'));
  await graphics.locator('.fighter-host').scrollIntoViewIfNeeded();
  await graphics.getByText(/Static preview/).waitFor();
  check(await graphics.locator('.fighter-poster').isVisible(), 'No-WebGL render fallback');
  check(
    !(await graphics.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .some((entry) => /three-|fighter-.*\.js|\.glb$/.test(entry.name)),
    )),
    'No-WebGL fallback skips Three.js and the model',
  );
  await graphics.close();
  group('No JavaScript, canvas, clipboard or WebGL');
}

// A shorter second pass on the other two engines. These use touch input
// where supported, without relying on Chromium's CDP, PDF or WebGL settings.
async function compatibility(engine) {
  browser = await engine.launch({ env });
  await missingPage();
  for (const [width, height] of [
    [1280, 800],
    [390, 844],
  ]) {
    const page = await tab(width, height);
    const press = (locator) => (width < 760 ? locator.tap() : locator.click());
    await inspect(page);
    if (width < 760) {
      await press(page.locator('.menu-toggle'));
      check(await page.locator('#navigation').isVisible(), 'Open menu');
      await press(page.locator('.menu-toggle'));
    }
    await press(page.locator('.cabinet'));
    await page.locator('#game[open]').waitFor();
    await page.keyboard.press('p');
    check(await page.locator('.game-cover').isVisible(), 'Pause Coast Run');
    await press(page.locator('[data-close]'));
    await page.locator('#game').waitFor({ state: 'hidden' });
    await press(page.getByRole('button', { name: 'AI', exact: true }));
    check((await page.locator('.project-tile:visible').count()) === 2, 'Filter AI work');
    await press(page.locator('.flip'));
    check((await page.locator('.counter').textContent()) === '2 / 3', 'Flip photo');

    for (const slug of projects) {
      await inspect(page, projectPath(slug));
      const action = page.locator('.case-brief .button');
      check(await action.isVisible(), 'Primary action for ' + slug);
      if (slug === 'civic-shadows') {
        await press(action);
        await press(page.locator('.scene-picker button').nth(1));
        await press(page.locator('.scene-deck .expand'));
        const photo = page.locator('.lightbox[open] img[src]');
        await photo.evaluate((el) => el.decode());
        check((await photo.getAttribute('src')).includes('night'), 'Night image');
        await press(page.locator('.lightbox .close'));
      }
      if (slug === 'dazzle-divas') {
        await press(action);
        await press(page.locator('[data-approve]'));
        check((await page.locator('[data-start]').textContent()) === '11 AM', 'Dispatch approval');
        await press(page.locator('.scene-picker button').nth(1));
        const src = await page.locator('.scene-deck img:visible').evaluate((img) => img.currentSrc);
        check(src.includes(width < 600 ? 'dispatch-mobile' : 'dispatch'), 'Responsive dispatch view');
      }
      if (slug === 'art-lab') {
        await press(action);
        await page.locator('.type-demo input').first().fill('W'.repeat(32));
        await page.waitForFunction(() => {
          const frame = document.querySelector('.sample-art').getBoundingClientRect();
          const label = document.querySelector('.sample-art span').getBoundingClientRect();
          return label.top >= frame.top && label.bottom <= frame.bottom;
        });
        await press(page.locator('[data-reset]'));
        check((await page.locator('.sample-art span').textContent()) === 'Last light', 'Reset sample');
      }
      if (slug === 'knotzaxxon') {
        const video = page.locator('video');
        await video.scrollIntoViewIfNeeded();
        await video.evaluate((v) => v.play());
        await page.waitForFunction(() => document.querySelector('video').currentTime > 0.1);
        check(
          await video.evaluate((v) => {
            v.pause();
            return v.videoWidth > 0 && v.muted;
          }),
          'Video decoded',
        );
        await page.locator('.fighter-host').scrollIntoViewIfNeeded();
        await page
          .locator('.fighter-tools:visible')
          .or(page.getByText(/Static preview/))
          .waitFor({ timeout: 45_000 });
        check(
          (await page.locator('.fighter-canvas').isVisible()) ||
            (await page.locator('.fighter-poster').isVisible()),
          '3D model or static fallback',
        );
      }
    }
    await page.close();
    group(engine.name() + ' at ' + width + 'px');
  }
  await browser.close();
  browser = undefined;
}

async function chromiumSuite() {
  browser = await chromium.launch(chromiumOptions);
  await indexFiles();
  await missingPage();
  await landing();
  await cabinetMotion();
  await layouts();
  await drive();
  await casePages();
  await fallbacks();
}

try {
  if (process.argv.includes('--compat')) {
    await compatibility(firefox);
    await compatibility(webkit);
  } else {
    await chromiumSuite();
  }
  console.log(checks + ' portfolio checks passed.');
} finally {
  await browser?.close();
  await server.close();
}
