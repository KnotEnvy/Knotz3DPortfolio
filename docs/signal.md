# Maintaining SIGNAL

[SIGNAL](../signal.html) is the rail shooter in the arcade. Its six field notes describe how the game works. Jay’s roles, project descriptions and contact details live in the portfolio.

## Starting a flight

The HTML exit points to `./#signal`. Keep this link available during loading, gameplay, the guide and the final screen. [Boot](../src/ui/Boot.ts) prepares the guide and checks WebGL 2. A launch gesture unlocks audio according to the saved mute setting, then loads [the game](../src/main.ts) and Three.js.

Reduced motion or `signal.html#brief` opens the notes first. Without WebGL 2 the notes remain available. Without JavaScript the exit and the enable-scripting message remain available. The game uses fast motion, camera shake and flashes.

| Input | Action |
| --- | --- |
| WASD, arrows or drag | Steer |
| Click, Space or J | Fire |
| Shift | Boost |
| C or left Ctrl | Brake |
| H or ? | Open or close the pause panel |
| B | Toggle field notes |
| M | Mute or unmute the game |
| Backtick or ~ | Toggle the terminal |
| Escape | Close the active panel |

Touch steering uses drag and automatic fire. The touch HUD includes boost. In the terminal, use `help` for current commands, `sectors` for route status, `warp forge` to change sector and `music off` to mute the score independently.

## Engine and saves

- [Sectors](../src/data/sectors.ts) supply both the in-game notes and the standalone guide. Keep the IDs `origin`, `ventures`, `forge`, `arcade`, `track` and `uplink` and their shard counts stable. Existing saves identify shards by sector. The current total is 35.
- [Missions](../src/data/missions.ts) define the encounters. [The director](../src/game/Mission.ts) blocks forward progress at a node, handles clearing it and assists a stalled player. A previously cleared node can open its dossier again. Award fresh kills and node breaks only for a new encounter.
- [Storage](../src/core/Save.ts) reads `signal.save.v2` and supplies defaults for missing fields. Revisiting the arcade and restarting the route preserve collected items. Keep the explicit reset separate from restart. The portfolio’s driving game uses a different key, `knotz.coast.best`.
- [The engine](../src/core/Engine.ts) owns rendering quality and postprocessing. `signal.html?tier=0`, `1` or `2` pins a tier for comparisons. The startup warm-up temporarily reveals pooled meshes so their shaders compile. Check both console output and visible pixels after a shader change.
- The HUD, menus and terminal sit above the canvas. Test pointer input on the canvas itself after changing any full-screen layer. Keep keyboard focus inside active panels and restore it on close.

After launch, use `window.SIGNAL.debug()` in the console for the current sector, mission, barriers, hostiles, quality tier, progress, node health and audio state. `window.SIGNAL.goto('track')` jumps to a sector. `window.SIGNAL.forceDossier()` opens the current field note through the assist path. `window.SIGNAL.restart()` returns to the beginning of the route.

## Checking changes

Run `npm run build && npm run smoke`. The suite serves `dist/` on a temporary loopback port and closes the server when finished. Set `SMOKE_URL` to test an existing server instead. The default suite includes hands-off progression, keyboard and pointer input, saved state, recovery after focus changes and a complete route through all six sectors.

| Test setting | Effect |
| --- | --- |
| `SMOKE_URL` | Site root, including a subdirectory if applicable. The script appends the game filename. |
| `SIGNAL_DPR=0.25` | Lower render resolution for software graphics without changing CSS layout. |
| `SKIP_PASSIVE=1` | Omit the slower hands-off flight during a quick iteration. Leave unset for a full run. |
| `CHROMIUM_PATH` | Use a local Chromium executable. |
| `OUT` | Write diagnostic screenshots to an existing directory. |

Software rendering is useful for testing game state. Check frame pacing, sound balance and touch feel on real hardware before making performance or device claims.
