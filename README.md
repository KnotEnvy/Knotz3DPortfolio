# SIGNAL — Jay W. Snyder

An interactive, playable portfolio, built as a rail shooter. The résumé is a
route: six sectors down a neon corridor, each one a chapter, each one sealed
behind an encryption node. Fly the corridor, clear what gets in the way, break
the node — it bursts into data shards, and the chapter it was holding opens as a
dossier you read on the spot. Read it by playing it, or press **Read the brief**
and get the whole thing as a plain, fast, accessible document.

**Jay W. Snyder** — AI Engineer · Business Builder · Game Developer
Owner, [Dazzle Divas Cleaning](https://www.dazzledivascleaning.com/) · Director of
Sales, Marketing & Technology, [SkyRun Daytona Vacation Rentals](https://skyrun.com/daytona/) ·
Founder, Hacktivate Nation Studios.

---

## The loop

Six times, the same five beats:

1. **Fly the corridor.** Forward motion is automatic along a spline; steering
   moves the ship inside a tube around the centreline, so nobody gets lost.
2. **Clear the resistance.** Four hostile archetypes, told apart by silhouette.
3. **Break the node.** A two-phase boss: collapse the shield, then kill the core.
4. **Read the dossier.** Flight holds. Nothing auto-closes; you leave when done.
5. **Continue.**

There is exactly one objective at any moment and the HUD always names it. You
cannot lose — hits cost hull integrity, which regenerates — and if a run stalls
the game escalates its help, eventually firing for you and then offering the
chapter outright. Nobody is locked out of a résumé for being bad at a game they
did not ask to play.

## Why it is built this way

The site is the argument. A visitor who wants to know whether I can build
something ambitious in the browser should not have to take my word for it — they
should be standing inside the answer. So there is no framework, no scene
exporter and no template underneath: it is a hand-written Three.js engine with a
fixed-step simulation, custom GLSL, an adaptive procedural score and an adaptive
quality governor, plus a DOM layer for everything that ought to be real text.

And because attracting clients matters more than showing off, every word in the
world also exists as an ordinary web page. Reduced-motion visitors and browsers
without WebGL land there automatically.

## Running it

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run typecheck  # tsc --noEmit, strict
npm run build      # typecheck + production bundle into dist/
npm run preview    # serve the built bundle
npm run smoke      # behavioural regression checks against a served build
npm run deploy     # build and publish dist/ to the gh-pages branch
```

### The smoke suite

`scripts/smoke.mjs` drives the built site in headless Chromium. It is not
coverage — every check in it is a bug that actually shipped and that a
type-checker, a linter and a screenshot all failed to notice: a passive visitor
being permanently stranded at the first node, alt-tab freezing the run forever,
a CSS collision that deleted a pip from the progress spine each time the player
succeeded, the title card overflowing a narrow viewport, focus escaping a modal
that claimed `aria-modal`, the touch hint rendering on top of the shard counter,
a returning visitor being flown past every sector without being shown one word
of the resume, and the completion card rendering entirely unstyled with all four
of its calls to action below the fold. It also reads the level off the final
audio mix, because a procedural score with one zeroed gain plays perfect
silence and reports every mood change correctly.

```bash
npm run build
npm run smoke:serve &   # serves dist/ on :4173
npm run smoke           # SKIP_PASSIVE=1 skips the slow passive-visitor check
```

Node 20.19+ is required. The build has no runtime dependency beyond `three`.

## Controls

| Input | Action |
| --- | --- |
| `W` `A` `S` `D` / arrows | Fly |
| Mouse drag / touch drag | Fly (steer toward the pointer) |
| Click / `Space` / `J` | Fire |
| `Shift` | Boost |
| `C` / `Ctrl` | Brake |
| `H` or `?` | Pause panel — controls, sector index, record |
| `` ` `` or `~` | Toggle the terminal |
| `B` | Toggle the written brief |
| `M` | Mute everything (`music off` in the terminal mutes just the score) |
| `Esc` | Close the dossier, terminal or completion card |

On a phone, drag anywhere to fly and the guns fire on their own.

The terminal is a real command parser — `help`, `whoami`, `sectors`,
`warp <sector>`, `dossier <sector>`, `projects`, `stack`, `contact`, `hire`,
`status`, `music [on|off]`, `brief`, `restart`, `reset`, `clear`. Unknown commands get a
Levenshtein-based suggestion.

## Architecture

```
src/
├── main.ts              App shell: fixed-step loop, mode switching, wiring
├── core/
│   ├── Engine.ts        Renderer, camera, post chain, adaptive quality tiers
│   ├── Input.ts         Keyboard, pointer and touch into one input state
│   ├── Audio.ts         Effects bus, limiter, level meter — no audio files ship
│   ├── Music.ts         The adaptive score: sequencer, six tracks, mood mixer
│   ├── Events.ts        Typed pub/sub bus
│   ├── Save.ts          Defensive localStorage progress
│   └── Math.ts          clamp / lerp / damp / smoothstep / seeded PRNG
├── shaders/
│   ├── hull.ts          Fresnel hull material: in-shader fog, panel lines
│   └── composite.ts     Grain, vignette, aberration, boost streaks, shockwave, warp
├── fx/                  Pooled GPU particles, impact flashes, ribbon trails, speed lines
├── world/
│   ├── Route.ts         The flight spline, arc-length parameterised
│   ├── World.ts         Scene graph, proximity activation, per-frame fog
│   ├── Sector.ts        One chapter: node, shield, landmark, label, shards
│   ├── Landmark.ts      Six hand-built silhouettes, one per sector
│   ├── Corridor.ts      Gates and debris strung along the route
│   ├── Causeway.ts      Ribbon floor swept along the spline
│   ├── Environment.ts   Per-sector props; dims while hostiles are up
│   ├── Nebula.ts        Volumetric backdrop
│   ├── Starfield.ts     Deterministic GPU point cloud
│   ├── Enemy.ts         Hostile archetypes and their threat markers
│   └── Label.ts         Canvas-texture sprites
├── player/              Rail flight model and spring chase camera
├── game/
│   ├── Mission.ts       The director: one objective at a time, six times
│   ├── Combat.ts        Weapons, hostiles, collision, stand-down
│   ├── Pickups.ts       Shard magnetism and collection
│   └── GameState.ts     XP, ranks, shards, achievements
├── ui/                  HUD, dossier, terminal, toasts, brief, completion
├── data/                All content — profile, ventures, projects, sectors
└── styles/              Design tokens and component CSS

scripts/smoke.mjs        Behavioural regression checks in headless Chromium
```

### Things worth pointing at

- **Fixed-step simulation.** Physics runs at a locked 60 Hz with an accumulator
  and a step cap; rendering is decoupled. Frame rate never changes flight feel.
- **Adaptive quality.** Frame time is sampled continuously. Sustained drops step
  the renderer down a tier — pixel ratio, bloom, grain, star count — instead of
  letting the experience stutter.
- **An adaptive score, synthesised live.** Six tracks, one per sector, each in
  its own key and tempo and climbing from 96 BPM to 124 — the sectors run the
  same script by design, so the music is what says the stakes went up. The game
  never plays notes; it sets a mood (title, travel, combat, boss, dossier,
  paused, finale) and a lookahead scheduler on the audio clock fades seven
  layers — pad, arp, rolling bass, kick, snare, hats, lead — in and out on the
  beat. A sidechain pump, a generated-impulse reverb and a tempo-synced delay
  do the rest. Stingers land on the next sixteenth in the current key; shard
  chimes climb the chord that is playing. Zero bytes of audio download.
- **The world moves with the music.** The floor grid pulses on every kick the
  visitor actually hears — read off the audio clock, not the scheduler, which
  runs 200 ms ahead.
- **Juice with restraint.** Kills freeze time for a few hundredths of a second;
  a node detonation slows it for a quarter-second while a refraction ring tears
  across the screen. The camera is deliberately *not* dilated, so its shake
  and FOV punch land at full speed over a held frame. Hit markers, a kill
  chain, score popups, gun recoil, warp-in arrivals and speed lines under
  boost round it out. Engines ease down in a fight so the ship never
  out-shines what is shooting at it.
- **Shard magnetism.** Shards break orbit and chase the ship once you are close,
  so collecting them is "fly roughly there" rather than "thread a needle at 34
  units a second". A visitor did not come here to play a bullet-hell.
- **Gate depth fade.** Corridor rings fade by view depth in an injected shader
  chunk, so a gate sweeping past the camera never becomes a white bar.
- **One content source.** `src/data/` feeds both the 3D dossiers and the written
  brief, so the two can never drift apart.
- **Every sector stops.** Breaking a node opens its dossier; so does flying back
  to one you already opened. Nothing rolls silently past a chapter. A re-read
  approach spawns no waves and cruises at 110 m/s rather than 68, because that
  stretch of corridor has nothing left to show — which takes a full replay from
  56 seconds of flying to 39.

### Debugging

From the browser console:

- `window.SIGNAL.debug()` — distance along the route, offset, speed, barrier,
  hull, mission phase, objective, hostiles, particle count, quality tier,
  per-node state, time dilation, kill chain, and the score's mood, track, tempo,
  bar and live output level in dBFS.
- `window.SIGNAL.goto('<sectorId>')` — jump straight to a sector.
- `window.SIGNAL.restart()` — fly the corridor again from ORIGIN, keeping
  every shard, rank and award.
- `window.SIGNAL.forceDossier()` — open the current dossier without fighting
  for it.
- `?tier=0|1|2` pins the quality tier.

## Editing the content

Everything the site says lives in three files:

- `src/data/profile.ts` — name, contact, pitch, headline stats
- `src/data/content.ts` — ventures, projects, career, education, services, skills
- `src/data/sectors.ts` — how that content is laid out across the six sectors,
  including each sector's position, colour, shard count and locked bonus block

Adding a project means adding an entry to `projects` and referencing its id from
a sector's `cards` block. The brief picks it up automatically.

## Deploy

> **Current state:** v3.1 — the adaptive score and the juice pass — is merged to `main`. Vercel
> redeploys automatically; **GitHub Pages does not** — run `npm run deploy` after every merge or
> the mirror below keeps serving the previous version from an indexed URL. `handoff.json` tracks
> what is outstanding.

`base` is `'./'`, so the build works from any path.

- **Vercel — production:** <https://knotz3d-portfolio.vercel.app/>. Redeploys
  automatically on push to `main`. `vercel.json` pins the framework, `npm ci`,
  `npm run build` and `dist/`, so the deploy does not depend on dashboard
  settings left over from the previous app. Node is pinned to 22.x via `engines`.
- **GitHub Pages — mirror:** <https://knotenvy.github.io/Knotz3DPortfolio/>.
  Does *not* update automatically; run `npm run deploy` after any change to
  `main`, or it will serve a stale résumé from an indexed URL.

The absolute `og:image`, `og:url`, `canonical` and JSON-LD `url` in `index.html`
all point at the Vercel URL — social scrapers need absolute paths. If the site
moves to a custom domain, update those and the `seo` block in `handoff.json`.

## How this was built

Written with AI assistance, directed and reviewed by me, start to finish.

That is not a disclaimer, it is the point. I sell AI systems to people who run
real businesses, and the honest version of that pitch is not "a machine wrote
it while I watched". Every decision here — the rail instead of free flight, the
résumé as the reward rather than the decoration, defaulting phones to the
written brief, the assist ladder that eventually plays the game for you rather
than letting a non-gamer hit a wall — is mine, and so is every judgement about
what was good enough to keep. The engine is raw Three.js with one runtime
dependency, and I can walk you through any file in it.

What the tooling bought was iteration speed: the whole thing went through five
rounds of adversarial review, and the regression suite in `scripts/smoke.mjs`
exists because a shader silently failed to compile for two of them and nothing
behavioural caught it. Each check in that file is annotated with the specific
bug it exists to prevent. That is the working style you are hiring.

`handoff.json` is the state-of-the-project record: what is deployed where, what
is still open, which content is unverified, and the decisions behind the build.
Update it whenever something material changes.

## Licence

MIT for the code. The written content, résumé and business details are Jay W.
Snyder's.

---

**Hacktivate Nation Studios** · [Games & devlogs](https://hacktivatenation.itch.io/) · [YouTube](https://www.youtube.com/@hacktivatenation) · [Build updates on X](https://x.com/Hacktivate16708)
