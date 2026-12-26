export const root = 'https://knotz3d-portfolio.vercel.app';

export type Category = 'AI' | 'Games' | 'Business';

export interface Project {
  slug: string;
  name: string;
  label: string;
  groups: Category[];
  image: 'civic' | 'axxon' | 'relic' | 'studio' | 'skyrun' | 'dazzle';
  alt: string;
  summary: string;
  role: string;
  tools: string;
  status: string;
  showStatusOnCards?: boolean;
  action: { label: string; href: string };
  demo?: { label: string; href: string };
  notice?: string;
  links: { label: string; href: string }[];
}

// The grid, case headers, social previews and next-project links all use this index.
export const projects: Project[] = [
  {
    slug: 'civic-shadows',
    name: 'Civic Shadows',
    label: '3D city builder',
    groups: ['Games'],
    image: 'civic',
    alt: 'The sun rises over the harbor and high-rises in Civic Shadows.',
    summary:
      'A city builder where your decisions make the local paper and residents write to you at city hall.',
    role: 'Game design & development',
    tools: 'JavaScript, Three.js, procedural simulation',
    status: 'In development',
    showStatusOnCards: true,
    action: { label: 'Compare in-game views', href: '#harbor' },
    links: [{ label: 'Hacktivate Nation Studios', href: 'https://hacktivatenation.itch.io/' }],
  },
  {
    slug: 'dazzle-divas',
    name: 'Dazzle Divas Cleaning Hub',
    label: 'AI dispatch for my cleaning crew',
    groups: ['AI', 'Business'],
    image: 'dazzle',
    alt: 'Two towel swans and a welcome card on a freshly turned bed at a Volusia County rental.',
    summary:
      'My cleaning crew has a few hours between guests. I built our field app and AI assistant around that window.',
    role: 'Owner & developer',
    tools: 'TypeScript, React, Convex, Capacitor, MCP',
    status: 'In use at Dazzle Divas Cleaning',
    demo: { label: 'Try the dispatch demo', href: '#dispatch' },
    action: { label: 'Visit the business', href: 'https://www.dazzledivascleaning.com/' },
    links: [
      {
        label: 'Field app source',
        href: 'https://github.com/KnotEnvy/DazzleDivasInspectionChecklist/tree/main/v3',
      },
      {
        label: 'Public AI tools',
        href: 'https://github.com/KnotEnvy/dazzle-divas-cleaning/blob/master/docs/agents.md#tools',
      },
    ],
  },
  {
    slug: 'skyrun-daytona',
    name: 'SkyRun Daytona',
    label: 'Owner research & editorial',
    groups: ['Business'],
    image: 'skyrun',
    alt: 'The 2026 SkyRun rental owner study on the Daytona Beach coast.',
    summary:
      'A seven-question study for rental owners and a pair of stories about the people behind a five-star stay.',
    role: 'Director of Sales, Marketing & Technology',
    tools: 'Survey design, web development, editorial',
    status: 'Survey open · Two articles published',
    action: { label: 'View the owner survey', href: 'https://skyrun-owner-study.netlify.app/' },
    links: [
      { label: 'Survey source', href: 'https://github.com/KnotEnvy/OwnerSurveySkyrun' },
      { label: 'SkyRun Daytona', href: 'https://skyrun.com/daytona/' },
    ],
  },
  {
    slug: 'knotzaxxon',
    name: 'KNOTZAXXON',
    label: '3D arcade shooter',
    groups: ['Games'],
    image: 'axxon',
    alt: 'A fighter threads a field of asteroids outside an orbital fortress.',
    summary:
      'Three cameras, one orbital fortress. The trick to flying through a gap is watching your shadow.',
    role: 'Game design & development',
    tools: 'Three.js, WebGL 2, Blender',
    status: 'Public browser playtest',
    action: { label: 'Play in browser', href: 'https://knotenvy.github.io/KnotzAxxon/' },
    links: [
      { label: 'View source', href: 'https://github.com/KnotEnvy/KnotzAxxon' },
      { label: 'Studio devlog', href: 'https://hacktivatenation.itch.io/knotzaxxon/devlog' },
    ],
  },
  {
    slug: 'art-lab',
    name: 'Nano Banana Art Lab',
    label: 'AI image editor',
    groups: ['AI'],
    image: 'studio',
    alt: 'The Art Lab editing workspace with a desert landscape open next to the filter controls.',
    summary:
      'An image studio that keeps the prompt, the artwork and the editable type together through the final export.',
    role: 'Product design & development',
    tools: 'JavaScript, Canvas, image APIs',
    status: 'Source available',
    demo: { label: 'Edit a sample', href: '#editor' },
    action: { label: 'View source', href: 'https://github.com/KnotEnvy/ImageGeneratorWebApp' },
    links: [
      {
        label: 'Workflow tests',
        href: 'https://github.com/KnotEnvy/ImageGeneratorWebApp/blob/master/tests/e2e/app.spec.mjs',
      },
    ],
  },
  {
    slug: 'relic-hunted',
    name: 'RELIC: HUNTED',
    label: 'Cinematic survival game',
    groups: ['Games'],
    image: 'relic',
    alt: 'A flooded stone courtyard shrouded in mist in the Tape One playtest.',
    summary:
      'My first game jam took me to a jungle in 1991, with a tape nobody remembers filming and a lens that reveals hidden clues.',
    role: 'Solo developer & director',
    tools: 'Unreal Engine 5.9, AI-assisted development',
    status: 'Windows jam build · CP10',
    notice:
      'These images show the later Tape One playtest. The Windows download is the original jam build and includes flashing lights and sudden loud sounds.',
    action: { label: 'Get the Windows build', href: 'https://hacktivatenation.itch.io/relic-hunted' },
    links: [
      {
        label: 'First game jam diary',
        href: 'https://hacktivatenation.itch.io/relic-hunted/devlog/1782712/55-seconds-to-spare-what-my-first-megajam-taught-me',
      },
      {
        label: 'Tape One devlog',
        href: 'https://hacktivatenation.itch.io/relic-hunted/devlog/1892902/nope-we-didnt-forget-relic-come-back-to-the-courtyard',
      },
    ],
  },
];
