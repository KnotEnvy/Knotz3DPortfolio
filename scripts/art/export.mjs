/**
 * Package Blender renders for the K-01, photo album and arcade. Only used
 * after changing the physical artwork. See scripts/art/README.md for setup.
 */
import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { chromium } from 'playwright';
import { createServer } from 'vite';
import sharp from 'sharp';

const [, , renders, destination = 'public/images'] = process.argv;
if (!renders) throw new Error('Pass the folder containing the Blender renders.');
const input = (name) => resolve(renders, name);
const output = (name) => resolve(destination, name + '.webp');
const paper = '#f6f4ee';
const projection = async (path) => JSON.parse(await readFile(path, 'utf8'));
assert.deepEqual(
  await projection(input('print.json')),
  await projection('src/portfolio/coast/projection.json'),
  'Set projection.json to the new camera coordinates before rebuilding the posters.',
);
await mkdir(destination, { recursive: true });

// Use the real canvas, projection and scan lines. These are also the posters
// for reduced motion, disabled scripting and the first paint before hydration.
async function renderScreen() {
  const { width, height } = await sharp(input('print.png')).metadata();
  const server = await createServer({
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0, hmr: false },
  });
  let browser;
  try {
    await server.listen();
    const env = { ...process.env };
    if (process.platform === 'linux') {
      delete env.DISPLAY;
      delete env.WAYLAND_DISPLAY;
    }
    browser = await chromium.launch({
      env,
      executablePath: process.env.CHROMIUM_PATH || undefined,
      args: ['--ozone-platform=headless', '--disable-gpu'],
    });
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    await page.goto('http://127.0.0.1:' + server.httpServer.address().port + '/');
    await page.locator('.cabinet:enabled').waitFor();
    await page.addStyleTag({
      content: `
      html:root,body { background: transparent; overflow: hidden; }
      body,.cabinet { width: 100vw; height: 100vh; margin: 0; }
      .hardware,.led,.play-note { visibility: hidden; }
    `,
    });
    const cartridge = await page.evaluate(async () => {
      const { makeAttract, makeScenery, coupe } = await import('/src/portfolio/coast/art.ts');
      const cabinet = document.querySelector('.cabinet');
      document.body.replaceChildren(cabinet);
      const screen = cabinet.querySelector('.crt');
      const canvas = screen.querySelector('canvas');
      screen.classList.add('live');
      makeAttract()(canvas.getContext('2d'), 0);
      const label = canvas.cloneNode();
      const ctx = label.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      makeScenery()(ctx, 0.32, true);
      ctx.drawImage(coupe(), 120, 156);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      return label.toDataURL().split(',')[1];
    });
    const screen = await page.screenshot({ omitBackground: true, animations: 'disabled' });
    return { screen, label: Buffer.from(cartridge, 'base64') };
  } finally {
    await browser?.close();
    await server.close();
  }
}

const { screen, label } = await renderScreen();
const poster = await sharp(input('print.png'))
  .composite([{ input: screen }])
  .png()
  .toBuffer();
for (const [name, width, quality] of [
  ['console', 1800, 83],
  ['console-small', 950, 86],
  ['console-mobile', 752, 86],
]) {
  await sharp(poster)
    .resize(width)
    .flatten({ background: paper })
    .webp({ quality, effort: 6, smartSubsample: true })
    .toFile(output(name));
}
await sharp(label).webp({ lossless: true, effort: 6 }).toFile(output('coast-run'));
await sharp(input('keys-print.png'))
  .resize(790)
  .webp({ quality: 85, effort: 6, alphaQuality: 70 })
  .toFile(output('keys'));
await sharp(input('cartridge-print.png'))
  .resize(740)
  .webp({ quality: 88, effort: 6, alphaQuality: 70 })
  .toFile(output('cartridge'));

const width = 280,
  height = 300;
const positions = [];
for (let i = 0; i < 17; i++) {
  const path = input('lever-' + String(i).padStart(2, '0') + '.png');
  const frame = await sharp(path)
    .resize(width, height, { fit: 'fill' })
    .flatten({ background: paper })
    .png()
    .toBuffer();
  positions.push({ input: frame, left: i * width, top: 0 });
}
await sharp({ create: { width: width * positions.length, height, channels: 3, background: paper } })
  .composite(positions)
  .webp({ quality: 78, effort: 6 })
  .toFile(output('lever'));
console.log('Exported the K-01, controller frames, keyring and game cartridge to ' + destination);
