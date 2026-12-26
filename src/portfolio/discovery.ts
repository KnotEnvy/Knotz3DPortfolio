import { projects, root } from './catalog';

// Only publish fields already used on the portfolio. Keep internal identifiers,
// image paths and any future editorial notes out of the public data feed.
const work = projects.map(({ name, slug, groups, summary, role, status, notice }) => ({
  name,
  url: root + '/work/' + slug + '.html',
  categories: groups,
  summary,
  role,
  status,
  notice,
}));

const readingList = [
  '# Jay W. Snyder',
  '',
  '> I run Dazzle Divas Cleaning, lead sales, marketing and technology at SkyRun Daytona Vacation Rentals, and make independent games as Knotz at Hacktivate Nation Studios.',
  '',
  'The dispatch and type editor demos run locally with sample data. The in-game images for Civic Shadows show work in progress.',
  '',
  '## Selected work',
  '',
  ...work.map((p) => `- [${p.name}](${p.url}) — ${p.status}. ${p.summary}${p.notice ? ' ' + p.notice : ''}`),
  '',
  '## About',
  '',
  `- [Profile and current roles](${root}/#about)`,
  `- [One-page profile](${root}/jay-snyder.pdf)`,
  `- [Contact and social links](${root}/#contact)`,
  `- [Public project index in JSON](${root}/projects.json)`,
  '',
].join('\n');

// The one documented operation is a GET of a static JSON file. It cannot
// submit messages, call an image provider or change a crew schedule.
const text = { type: 'string' };
const projectSchema = {
  type: 'object',
  required: ['name', 'url', 'categories', 'summary', 'role', 'status'],
  properties: {
    name: text,
    url: { type: 'string', format: 'uri' },
    categories: { type: 'array', items: text },
    summary: text,
    role: text,
    status: text,
    notice: text,
  },
};
const operation = {
  operationId: 'listProjects',
  summary: 'List Jay W. Snyder’s selected projects, roles, availability and case study links.',
  responses: {
    '200': {
      description: 'Public project index in portfolio order.',
      content: { 'application/json': { schema: { type: 'array', items: projectSchema } } },
    },
  },
};
const title = 'Jay W. Snyder’s public project index';
const manifest = {
  specVersion: '0.9',
  entries: [
    {
      identifier: `urn:air:${new URL(root).hostname}:projects`,
      displayName: title,
      representativeQueries: [
        'What AI tools has Jay Snyder built for his cleaning business?',
        'Which games by Knotz are playable and which are in development?',
        'Where can I find Jay’s work for SkyRun Daytona?',
      ],
      type: 'application/vnd.oai.openapi+json',
      data: {
        openapi: '3.1.0',
        info: { title, version: '1.0.0' },
        servers: [{ url: root }],
        paths: { '/projects.json': { get: operation } },
      },
    },
  ],
};

export const discoveryFiles = new Map([
  ['projects.json', JSON.stringify(work, null, 2) + '\n'],
  ['ai-catalog.json', JSON.stringify(manifest, null, 2) + '\n'],
  ['llms.txt', readingList],
]);
