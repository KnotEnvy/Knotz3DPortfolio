import { projects, root, type Project } from './catalog';

// These templates run in Vite, never in the visitor's browser. The grid and
// each project's text and outbound links work even without JavaScript.
// Catalog text is plain text, including when used in an attribute.
const escapeHtml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const arrow = (direction = 'ne') =>
  `<svg class="icon ${direction}" aria-hidden="true"><use href="#arrow"/></svg>`;

// Intrinsic render sizes and the two lighter versions used in the work index.
// Framed browser windows and the cleaning photograph occupy part of the card.
const artwork = {
  civic: [1600, 900, 640, 1000, 1],
  axxon: [1600, 900, 640, 1000, 1],
  relic: [1440, 810, 640, 1000, 1],
  studio: [1680, 1108, 520, 928, 0.7],
  skyrun: [1680, 1108, 520, 928, 0.74],
  dazzle: [1220, 915, 352, 688, 0.47],
} as const;

function cover(item: Project, detail = false) {
  const { image, alt } = item;
  const [width, height, small, medium, scale] = artwork[image];
  const max = Math.round(scale * (detail ? 1640 : 795));
  const desktop = Math.ceil(scale * (detail ? 89 : 43));
  const smallScreen =
    image === 'civic' || image === 'axxon' || image === 'relic'
      ? '(max-width: 432px) calc(100vw - 48px), '
      : '';
  const sizes =
    smallScreen +
    '(max-width: 760px) ' +
    Math.ceil(scale * 89) +
    'vw, (min-width: 1845px) ' +
    max +
    'px, ' +
    desktop +
    'vw';
  const load = detail ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
  let content = `<img class="key-art" src="/images/${image}.webp" alt="${escapeHtml(alt)}" ${load}
    width="${width}" height="${height}" sizes="${sizes}"
    srcset="/images/thumbs/${image}-${small}.webp ${small}w, /images/thumbs/${image}-${medium}.webp ${medium}w, /images/${image}.webp ${width}w">`;
  switch (image) {
    case 'dazzle':
      content = `
        <div class="job-photo">
          ${content}
          <span aria-hidden="true">Guest ready!</span>
        </div>
        <div class="job-card" aria-hidden="true">
          <div><img src="/images/butterfly.svg" width="42" height="42" loading="lazy" alt="">Dazzle Divas<span>Cleaning Hub</span></div>
          <strong>Turnover complete</strong>
          <span><i></i> Room checklist</span>
          <span><i></i> Photos uploaded</span>
          <span><i></i> Inspection approved</span>
        </div>`;
      break;
    case 'skyrun':
      content = `<img class="coast-bg" src="/images/thumbs/shore.webp" width="136" height="142" alt="" loading="lazy">
        <div class="window-frame">${content}</div>`;
      break;
    case 'studio':
      content = `<div class="art-beam" aria-hidden="true"></div><div class="window-frame">${content}</div>`;
      break;
    case 'relic':
      content += `<div class="finder" aria-hidden="true"><span>TAPE 01</span><span>1991</span></div>`;
      break;
  }
  return `<div class="cover art-${image}">${content}</div>`;
}

export function workCards() {
  return projects
    .map(
      (item, index) => `
    <article class="project-tile" data-tags="${item.groups.join(' ')}">
      ${cover(item)}
      <a class="caption" href="./work/${item.slug}.html">
        <div>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.label)}${item.showStatusOnCards ? `<span class="in-progress">${escapeHtml(item.status)}</span>` : ''}</p>
          <p class="print-only">${escapeHtml(item.summary)}</p>
        </div>
        <span class="tile-arrow">${arrow()}</span>
      </a>
      <span class="serial" aria-hidden="true">0${index + 1}</span>
    </article>`,
    )
    .join('');
}

const link = ({ label, href }: Project['action'], style = 'quiet-link') =>
  `<a class="${style}" href="${escapeHtml(href)}">${escapeHtml(label)} ${arrow(href.startsWith('#') ? 'down' : 'ne')}</a>`;

export function projectPage(project: Project, content: string, symbols: string) {
  const position = projects.indexOf(project);
  const next = projects[(position + 1) % projects.length];
  const url = root + '/work/' + project.slug + '.html';
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="theme-color" content="#f6f4ee">
    <title>${escapeHtml(project.name)} — Jay W. Snyder</title>
    <meta name="description" content="${escapeHtml(project.summary)}">
    <link rel="canonical" href="${url}">
    <link rel="ai-catalog" href="../ai-catalog.json">
    <link rel="alternate" type="application/json" title="Public project index" href="../projects.json">
    <meta property="og:type" content="article">
    <meta property="og:title" content="${escapeHtml(project.name)} — Jay W. Snyder">
    <meta property="og:description" content="${escapeHtml(project.summary)}">
    <meta property="og:url" content="${url}">
    <meta name="author" content="Jay W. Snyder">
    <meta property="og:site_name" content="Jay W. Snyder">
    <meta property="og:image" content="${root}/images/social/${project.slug}.jpg">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${escapeHtml(project.name)}. ${escapeHtml(project.alt)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="${root}/images/social/${project.slug}.jpg">
    <link rel="icon" type="image/svg+xml" href="/mark.svg">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <link rel="preload" href="/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/fonts/inter-400.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/src/portfolio/site.css">
    <link rel="stylesheet" href="/src/portfolio/case.css">
  </head>
  <body class="case-page case-${project.image}" id="top">
    ${symbols}
    <header class="mast wrap">
      <a class="brand" href="../" aria-label="Jay W. Snyder, home"><svg aria-hidden="true"><use href="#logo"/></svg></a>
      <a class="quiet-link back-link" href="../#work">${arrow('left')} All work</a>
      <a class="button dark contact-link" href="../#contact">Let’s talk ${arrow()}</a>
    </header>
    <main class="wrap">
      <article>
        <div class="case-header">
          <div class="case-info">
            <p class="micro"><span>0${position + 1} / 0${projects.length}</span> ${escapeHtml(project.label)}</p>
            <p class="case-status micro">${escapeHtml(project.status)}</p>
          </div>
          <h1>${escapeHtml(project.name)}<span class="period" aria-hidden="true">.</span></h1>
          <div class="case-brief">
            <p>${escapeHtml(project.summary)}</p>
            ${link(project.action, 'button orange')}
            ${project.demo ? `<a class="button orange demo-action" href="${escapeHtml(project.demo.href)}" hidden>${escapeHtml(project.demo.label)} ${arrow('down')}</a>` : ''}
          </div>
          ${project.notice ? `<p class="case-note">${escapeHtml(project.notice)}</p>` : ''}
        </div>
        ${cover(project, true)}
        <div class="case-grid">
          <aside>
            <dl>
              <dt>My role</dt><dd>${escapeHtml(project.role)}</dd>
              <dt>Work</dt><dd>${escapeHtml(project.tools)}</dd>
            </dl>
            <div class="related">${project.links.map((l) => link(l)).join('')}</div>
          </aside>
          <div class="story">${content}</div>
        </div>
      </article>
      <a class="next-project" href="./${next.slug}.html">
        <div><span class="micro">Next project</span><span>${escapeHtml(next.name)}</span></div>
        <span class="next-arrow">${arrow('right')}</span>
      </a>
    </main>
    <footer class="wrap case-foot">
      <a class="quiet-link" href="../#work">${arrow('left')} All work</a>
      <a class="quiet-link" href="mailto:jwsnyder@gmail.com">jwsnyder@gmail.com ${arrow()}</a>
    </footer>
    <dialog class="lightbox" aria-label="Enlarged image">
      <div class="lightbox-frame">
        <button type="button" aria-label="Close image" class="close"><svg class="icon" aria-hidden="true"><use href="#cross"/></svg></button>
      </div>
      <div class="image-nav">
        <button type="button" aria-label="Previous image">${arrow('left')}</button>
        <p role="status"></p>
        <button type="button" aria-label="Next image">${arrow('right')}</button>
      </div>
    </dialog>
    <script type="module" src="/src/portfolio/case.ts"></script>
  </body>
</html>`.replace(/^[ \t]+$/gm, '');
}

const games = [
  {
    id: 'signal',
    name: 'SIGNAL',
    label: 'SIGNAL',
    image: 'signal-label',
    size: [690, 388],
    genre: '3D rail shooter',
    href: './signal.html',
  },
  {
    id: 'pacific',
    name: 'Pacific Run',
    label: 'Pacific <i>Run</i>',
    image: 'pacific',
    size: [960, 617],
    genre: 'Time trial racing',
    href: 'https://knotenvy.github.io/KnotzHardDrivin/',
  },
  {
    id: 'storm',
    name: '2026: Storm Atlas',
    label: '2026 <i>Storm Atlas</i>',
    image: 'storm',
    size: [540, 900],
    genre: 'Vertical shooter',
    href: 'https://knotenvy.github.io/Knotz2026/',
  },
  {
    id: 'coast',
    name: 'Coast Run',
    label: 'Coast Run',
    image: 'coast-run',
    size: [320, 236],
    genre: '30-second drive',
    href: '',
  },
];

export function cartridges() {
  return games
    .map((game) => {
      const tag = game.href ? 'a' : 'button';
      const action = game.href
        ? 'href="' + game.href + '"'
        : 'type="button" data-play aria-haspopup="dialog" hidden';
      return `
      <${tag} class="cartridge ${game.id}-cart" id="${game.id}" ${action}>
        <span class="shell" aria-hidden="true">
          <img src="/images/cartridge.webp" alt="" loading="lazy" width="740" height="740">
          <span class="sticker"><img src="/images/${game.image}.webp" alt="" width="${game.size[0]}" height="${game.size[1]}" loading="lazy"><b>${game.label}</b></span>
        </span>
        <span class="game-label">
          <span>${escapeHtml(game.name)}<small>${escapeHtml(game.genre)}</small></span>
          ${arrow()}
        </span>
      </${tag}>`;
    })
    .join('');
}
