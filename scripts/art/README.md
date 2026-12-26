# Portfolio artwork

The site ships static WebP posters, a small controller sprite sheet and a live 320 × 236 canvas. The browser renders the KNOTZAXXON fighter in 3D only when its viewer approaches the screen and WebGL 2 is available. All normal builds use the checked-in media.

## Rebuild the physical illustrations

The original models use Blender 4.3, Cycles and the helpers in [studio.py](studio.py). Their labels use Liberation Sans and Liberation Mono. Set `FONT_DIR` to the directory containing the TTF files if your system keeps them outside `/usr/share/fonts/truetype/liberation`.

Run these commands from the repository root after installing the site dependencies. The separate Sharp install is only for exporting new renders. Choose a local working folder for the intermediate PNG files.

~~~sh
npm install --prefix scripts/art --no-save --package-lock=false sharp@0.35.6
npx playwright install chromium
ART="$(mktemp -d)"
blender -b --factory-startup -P scripts/art/console.py -- "$ART/print" 1800 64 grain
blender -b --factory-startup -P scripts/art/console.py -- "$ART/lever" 1800 48 grain lever
blender -b --factory-startup -P scripts/art/keys.py -- "$ART/keys-print" 1040 140 grain
blender -b --factory-startup -P scripts/art/cartridge.py -- "$ART/cartridge-print" 840 96 grain
node scripts/art/export.mjs "$ART" "$ART/preview"
~~~

The console script writes `print.json` with the four CRT corners and control locations in normalized image coordinates. After changing the camera, copy that file to [projection.json](../../src/portfolio/coast/projection.json) and check the projected screen, status lamp and joystick before replacing any public images. The lever pass renders 17 positions around a physical pivot. Keep the crop in the script aligned with `.lever.tilting` in [home.css](../../src/portfolio/home.css).

[The exporter](export.mjs) uses the site’s own pixel artwork and perspective transform for the first frame. It writes console posters at 752, 950 and 1800 pixels wide, plus the joystick strip, fob, cartridge shell and Coast Run label. It uses the page color for the edges of the console and lever. Keep the fill color in sync with `--paper`. Omit the second directory argument after review to export into `public/images/`.

The cartridge model also writes the sticker bounds to `cartridge-print.json`. Game names stay as HTML, with the images clipped to the sticker area.

## Project media

| Work | Origin and handling |
| --- | --- |
| Civic Shadows | In-game captures of Foundry Bay and the skyline. Keep the in-development label on the project, index and share card. |
| Dazzle Divas | The turnover photos, butterfly and storefront come from [the business](https://www.dazzledivascleaning.com/). The cover checklist is an illustration. Desktop and portrait screenshots use [Hub v3](https://github.com/KnotEnvy/DazzleDivasInspectionChecklist/tree/main/v3) components with in-memory fixture data and public photos. Never substitute live jobs, crew details or client reports. The scheduling demo is a local example. |
| SkyRun Daytona | The cover shows [the owner study](https://skyrun-owner-study.netlify.app/). The editorial images come from [The Five-Star Economy](https://citylifestyle.com/articles/the-five-star-economy-why-trust-is-the-ultimate-luxury-for-daytona-beach-travelers-in-2026), with photography credited to Hacktivate Nation Studios, and [The Local Touch, Coast to Coast](https://citylifestyle.com/articles/the-local-touch-coast-to-coast), with photography credited to Jay Snyder. |
| KNOTZAXXON | Game captures, the Blender fighter model and a short, audio-free comparison cut from the studio trailer. The [public project](https://github.com/KnotEnvy/KnotzAxxon) has the browser build and launch material. Keep the video user-initiated and preserve the flashing-effects notice. |
| Nano Banana Art Lab | [The development frontend](https://github.com/KnotEnvy/ImageGeneratorWebApp) was captured with sample editorial artwork loaded and provider calls disabled. The example uses a SkyRun image and browser text and brightness controls. |
| RELIC: HUNTED | Screens from the later Tape One work. [The public Windows download](https://hacktivatenation.itch.io/relic-hunted) is the CP10 jam build. Preserve that distinction and the content warning. |
| Arcade | SIGNAL, Pacific Run and 2026: Storm Atlas use gameplay captures. [Coast Run](../../src/portfolio/coast/art.ts) draws its own skyline, palms, road, traffic, lettering and car. |

The filenames and intrinsic cover sizes in [pages.ts](../../src/portfolio/pages.ts) correspond to the full images and their smaller versions in `public/images/thumbs/`. Export smaller images from the original captures whenever possible. Check the crop at both narrow and wide widths and inspect the enlarged view.

## Fonts and sharing

The [local fonts](../../public/fonts/) include their licenses. Archivo, Inter and Caveat are subsetted. The Caveat subset covers the handwritten labels used in this design. Check new wording for missing characters before shipping.

Run `npm run build`, `npm run build:media` and `npm run build` to render the home screen icon, the downloadable profile, the homepage JPEG and six project cards. [The media script](media.mjs) uses a temporary loopback server and headless Chromium. It changes the local files only.
