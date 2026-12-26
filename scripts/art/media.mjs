/** Render the bookmark icon, printable profile and share cards from the built pages.
 *  Run npm run build, npm run build:media and a final build for the new files.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { chromiumOptions, serveBuild } from '../browser.mjs';

const server = await serveBuild();
const base = server.origin + '/';
let browser;
try {
  browser = await chromium.launch({
    ...chromiumOptions,
    args: ['--ozone-platform=headless', '--disable-gpu'],
  });
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    reducedMotion: 'reduce',
  });
  await page.goto(base);
  const projects = await page.locator('.project-tile a').evaluateAll((links) =>
    links.map((link) => ({
      slug: link.pathname
        .split('/')
        .pop()
        .replace(/\.html$/, ''),
      status: link.querySelector('.in-progress')?.textContent,
    })),
  );
  if (!projects.length) throw new Error('Run npm run build before generating share images.');
  await mkdir('public/images/social', { recursive: true });

  // Home-screen bookmarks apply their own corner mask. Give the icon a solid bleed.
  const icon = await page.evaluate(async () => {
    const mark = new Image();
    mark.src = document.querySelector('link[rel="icon"]').href;
    await mark.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 180;
    const context = canvas.getContext('2d', { alpha: false });
    context.fillStyle = '#ff501e';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(mark, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL().split(',')[1];
  });
  await writeFile('public/apple-touch-icon.png', Buffer.from(icon, 'base64'));
  console.log('Generated public/apple-touch-icon.png');

  // The profile travels outside the site. Give links their public destination
  // so the file works after a download, including from the GitHub Pages mirror.
  await page.emulateMedia({ media: 'print' });
  await page.evaluate(async () => {
    const base = document.querySelector('link[rel="canonical"]').href;
    for (const link of document.links) {
      if (link.origin !== location.origin) continue;
      link.href = new URL(link.pathname + link.search + link.hash, base).href;
    }
    await document.fonts.ready;
  });
  const profile = await page.pdf({ format: 'Letter', printBackground: true, tagged: true });
  const data = profile.toString('latin1');
  if (data.match(/\/Type\s*\/Page\b/g)?.length !== 1 || data.includes('127.0.0.1')) {
    throw new Error('Check the profile page count and public links before publishing.');
  }
  await writeFile('public/jay-snyder.pdf', profile);
  console.log('Generated public/jay-snyder.pdf');
  await page.emulateMedia({ media: 'screen' });

  async function capture(path) {
    await page.evaluate(async () => {
      await Promise.all(
        [...document.images]
          .filter((i) => i.src)
          .map((i) => {
            i.loading = 'eager';
            if (i.classList.contains('key-art') || i.classList.contains('hardware'))
              i.removeAttribute('srcset');
            return i.decode();
          }),
      );
      await document.fonts.ready;
    });
    await page.screenshot({ path, type: 'jpeg', quality: 91, animations: 'disabled' });
    console.log('Generated ' + path);
  }

  await page.evaluate(() => {
    const intro = document.querySelector('.intro');
    intro.querySelector('.location time').textContent = 'Portfolio';
    intro.querySelector('.intro-links').remove();
    intro.querySelector('.play-note').remove();
    intro.querySelector('.intro-copy p').textContent =
      'Business owner, AI engineer and indie game developer.';
    document.body.replaceChildren(document.querySelector('.symbols'), intro);
  });
  await page.addStyleTag({
    content: `
    .intro { width: 1088px; height: 630px; min-height: 0; padding: 0; }
    .intro h1 { font-size: 137px; }
    .intro .location { font-size: 15px; margin-bottom: 40px; }
    .intro p { font-size: 26px; max-width: 420px; margin: 36px 0 0; }
    .hero-art { width: 722px; top: 49.2%; right: -6.3%; }
  `,
  });
  await capture('public/og.jpg');

  for (const { slug, status } of projects) {
    await page.goto(base + 'work/' + slug + '.html');
    await page.evaluate((cardStatus) => {
      const identity = document.querySelector('.brand');
      identity.append('Jay W. Snyder');
      const art = document.querySelector('article > .cover');
      art.querySelector('.expand')?.remove();
      const title = document.querySelector('.case-header h1');
      const label = document.querySelector('.case-header .micro');
      label.querySelector('span').remove();
      if (cardStatus) label.append(' · ' + cardStatus);
      const header = document.createElement('header');
      header.append(identity, title, label);
      document.body.replaceChildren(document.querySelector('.symbols'), header, art);
    }, status);
    await page.addStyleTag({
      content: `
      body { width:1200px; height:630px; padding-left:59px; display:grid; grid-template-columns:450px 605px; gap:40px; align-items:center; }
      header { height:439px; display:flex; flex-direction:column; justify-content:space-between; }
      .brand { display:flex; gap:18px; align-items:center; font:650 22px var(--display); letter-spacing:-.03em; }
      .brand svg { width:70px; }
      header h1 { margin-left:-.036em; font:860 106px/.9 var(--display); letter-spacing:-.03em; text-transform:uppercase; font-stretch:78%; word-spacing:.07em; text-wrap:balance; }
      header p.micro { font-size:19px; }
      .case-page .cover { aspect-ratio:1.38; border-radius:15px; }
      .case-page .cover .window-frame { width:78%; }
      .art-dazzle .job-card { top:25%; }
      .art-dazzle .job-photo { top:19%; }
    `,
    });
    await page.evaluate(async () => {
      await document.fonts.ready;
      const h = document.querySelector('h1');
      for (let px = 106; (h.scrollWidth > h.clientWidth + 1 || h.offsetHeight > 284) && px >= 56; px--) {
        h.style.fontSize = px + 'px';
      }
    });
    await capture('public/images/social/' + slug + '.jpg');
  }
} finally {
  await browser?.close();
  await server.close();
}
