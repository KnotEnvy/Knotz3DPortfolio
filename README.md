# Jay W. Snyder

I run [Dazzle Divas Cleaning](https://www.dazzledivascleaning.com/), lead sales, marketing and technology at [SkyRun Daytona Vacation Rentals](https://skyrun.com/daytona/), and make games as Knotz at [Hacktivate Nation Studios](https://hacktivatenation.itch.io/).

[One-page profile (PDF)](public/jay-snyder.pdf) · [Studio devlogs](https://hacktivatenation.itch.io/) · [YouTube](https://www.youtube.com/@hacktivatenation) · [Email](mailto:jwsnyder@gmail.com)

![Jay W. Snyder and the K-01 desk arcade showing Coast Run at sunset](public/og.jpg)

## Selected work

| Project | What to try |
| --- | --- |
| [Civic Shadows](work/civic-shadows.html) | Compare in-game views of Foundry Bay by day, at night and in snow. The city builder is in development. |
| [Dazzle Divas Cleaning Hub](work/dazzle-divas.html) | Change a checkout time and decide whether to move a two-hour cleaning job. See how the field app handles dispatch and photo reports. |
| [SkyRun Daytona](work/skyrun-daytona.html) | Visit the rental owner study and read two pieces for City Lifestyle. |
| [KNOTZAXXON](work/knotzaxxon.html) | Orbit the actual fighter, inspect its geometry and watch one flight from three angles. |
| [Nano Banana Art Lab](work/art-lab.html) | Edit a type layer, move it and change the underlying image brightness. |
| [RELIC: HUNTED](work/relic-hunted.html) | Follow the jam prototype into Tape One. The linked Windows build is the original jam submission. |

The K-01 in the introduction plays **Coast Run**, a 30-second drive with keyboard and touch controls. The arcade also has [SIGNAL](signal.html), [Pacific Run](https://knotenvy.github.io/KnotzHardDrivin/) and [2026: Storm Atlas](https://knotenvy.github.io/Knotz2026/).

## Run locally

Use Node.js 22 and npm. The site needs no environment variables, API keys or database.

~~~sh
npm ci
npm run dev
~~~

Vite prints the local URL. Open the site through Vite, since it assembles the project pages from HTML fragments at development and build time.

## Verify a production build

~~~sh
npx playwright install chromium
npm test
~~~

The build checks the application and Vite configuration with strict TypeScript and produces a static site in `dist/`. The portfolio tests serve it under `/Knotz3DPortfolio/`, exercise mobile and desktop interactions and run axe on important page and dialog states. The tests also check public metadata, profile links, both paper sizes and fallbacks for limited graphics, scripting or connectivity.

For a shorter pass across Firefox and WebKit, use `npx playwright install firefox webkit` and `npm run test:compat`. The video checks require an H.264 decoder.

To exercise SIGNAL after the build, run `npm run smoke`. It starts and closes its own local preview. The full pass includes a hands-off flight. See [SIGNAL maintenance](docs/signal.md) for controls, saves, render quality and test options. Both test scripts accept `CHROMIUM_PATH` for a local Chromium executable.

## Update the work

- Edit [the homepage](index.html) for Jay’s introduction, roles, contact details and structured data.
- Edit [the catalog](src/portfolio/catalog.ts) for ordering, categories, project descriptions, status, tools and links. A project can belong to more than one category.
- Edit [the story fragments](work/) for the longer text and media. For a new entry, pair its slug with a matching HTML file, add its cover dimensions to [the templates](src/portfolio/pages.ts) and update [the sitemap](public/sitemap.xml) and [browser checks](scripts/portfolio-smoke.mjs).
- Keep the Dazzle Divas examples local, with sample jobs and public images. The Art Lab sample edits text and brightness locally. Neither demo contacts an AI service. Civic Shadows has approval for in-game imagery and an in-development label.
- For changes to the artwork, see [the illustration and capture notes](scripts/art/README.md). The checked-in images keep Blender out of the site build.

After changing the homepage, project titles, summaries or covers, regenerate the PDF and social cards from a production build.

~~~sh
npm run build
npm run build:media
npm run build
npm run test:portfolio
~~~

The second build copies the refreshed files from `public/` into `dist/`. The export checks that the profile is one page and contains public links.

## Static pages and project data

The seven public pages, the [standalone game](signal.html) and the [missing-page screen](public/404.html) work as static files. Unknown page requests in development and preview return the same 404 screen. For a different subdirectory host, update the base selection in the 404 page as well as the canonical links.

[The index generator](src/portfolio/discovery.ts) selects the public title, URL, categories, summary, role, status and applicable content warning for each featured project. Vite serves the same three files in development and production.

- `projects.json` is the read-only project list in display order.
- `llms.txt` uses the [llms.txt reading list format](https://llmstxt.org/) to link the work, profile and contact section.
- `ai-catalog.json` uses [Agentic Resource Discovery](https://github.com/ards-project/ard-spec) to describe the single public GET operation. It contains an OpenAPI description of the static project list. No staff service or private endpoint is registered.

## Publishing

Vercel is the [canonical host](https://knotz3d-portfolio.vercel.app/). The [GitHub Pages mirror](https://knotenvy.github.io/Knotz3DPortfolio/) runs the same output under a subdirectory. Vercel follows the configured production branch. The mirror publishes separately with `npm run deploy`, which writes to `gh-pages`. That command is a release action.

Use the same revision for both hosts and verify the home page, a nested story, the PDF, a missing URL, the public project index and the return link from SIGNAL. Keep [the handoff](handoff.json) current when a release is verified.

## License

The code retains its MIT license. Jay W. Snyder’s writing and business information, game art, photography, trademarks and other media retain their respective rights. The [font directory](public/fonts/) includes the font licenses.
