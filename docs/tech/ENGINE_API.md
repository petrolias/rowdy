# The engine: what the rest of the app may rely on

`RowdyEngine.createMatch(config)` gives a plain JSON match. `step(match, inputs)` moves it one tick (60 a second) and returns the events. No DOM, no clock, no `Math.random`.

`config`: `{ seed, players, mode: 'battle'|'clock'|'potato'|'coop', blocks: 'plain'|'all', easy: [bool], skills: bool, handling }`
`players` is a number or a list of `{ easy }`. Battle, clock and potato take 2 to 4, coop exactly 2. `blocks` `'all'` if missing, `skills` true if missing.

`inputs[p]`: `{ held, pressed, use }`. `use` is the pocket slot (0..2 with three slots) tapped or chosen this tick, otherwise `null` or missing. The `USE` bit of `ACTION` does nothing in the engine. Which slot is marked on a keyboard is the page's business.

## Lists
- `E.PIECES`: `[{ id, name, shape: ['X..','XXX','...'], plain }]`, ids 1..12: 1 bar, 2 square, 3 step, 4 corner J, 5 corner L, 6 zigzag S, 7 zigzag Z, 8 mat, 9 shelf, 10 bath, 11 sofa, 12 broom. `plain` is true for 1..7. The list comes from `src/blocks/blocks.json`: the id is the position of the key. `E.cellsOf(id, rot)`; `E.eyeCell(id)` is the index in that list of the cell that wears the face.
- `E.SKILLS`: `[{ id, name, target: 'self'|'rival'|'guard', games }]`. `E.MODES`: `['battle','clock','potato','coop']`.
- Board codes `E.CELL`: `0` empty, `1..12` piece id, `SOLID: 20` (risen floor), `JUNK: 21` + sender's seat (21..24), `POTATO: 25` (potato junk).

## The match
`v: 2, mode, tick, level, over, winner, blocks, skills, squeeze, bomb (the potato), players, shared, rows, score`.

`player.board`, `links`, `goods` are flat arrays, `y * cols + x`. `goods` holds the skill id in that cell or `0`. `piece`: `{ type, rot, x, y, good: {id, cell} | null }`; `nextGoods` the same beside `next`.
`player.pocket`: skill ids, oldest first, at most 3. `player.clock`: ticks (clock mode).
`player.effects`: `{ rush, cloud, press }`, each `null` or `{ from, end, total }` in ticks; `press` also has `rows`, how far the ceiling is down now (0..2; row `HIDDEN + rows` is the first free one).

Coop: `match.shared` is `{ cols: 14, board, links, goods, boardRev, pocket, clearRows, timer }`; the players have no board or pocket of their own, only `piece` and `next`. `match.level` (0 first), `match.rows`, `match.score`. `E.collides(match.shared, ...)`, `E.ghostY(match, p)`.

## Events
- Pieces: `spawn {p, piece}`, `move {p, dx}`, `turn {p}`, `slam {p, rows, x, y, piece, rot}`, `lock {p, cells, piece}`, `clear {p, rows, n, streak}`.
- Skills: `gotSkill {p, id}`, `useSkill {p, id, slot}`, `effectStart {p, id, from}` (p is who it is on), `effectEnd {p, id}`, `boomerang {p, to, id}` (p held it, to is where it flew back; id may be `'potato'`), `bomb {p, rows}`.
- Battle: `sentRows {p, to, n}`, `junkLand {p, rows, from, cells}` (from `null` for potato junk).
- Clock: `attack {p, to, kind: 'time', amount}` (ticks). Potato: `bombNew {p}`, `attack {p, to, kind: 'potato', amount}` (fuse ticks), `fuseCut {p, amount}`, `boom {p, rows}`.
- `blocked {p, kind: 'junk'|'time'|'potato'|'skill', amount?, id?}`.
- Rest: `out {p, place}`, `coopLevel {level}`, `levelUp {level}`, `squeezeStart`, `squeezeRow {p}`, `matchEnd {winner|null}` (coop: always `null`).

## Adding a skill or a mode
One file in `src/skills/` (`RowdySkills.add(id, order, make)`) or `src/modes/` (`RowdyModes.add(id, order, make)`); the shape is written at the top of each `_list.js`. The page loads it by itself (`src/files.mjs`). Both also need their entry in `src/balance/balance.json` (a skill: `common.skills` and every `gameTypes[].skills`; a game: its `gameTypes` entry), explained in `src/balance/README.md` and listed in `tools/settings-shape.mjs`.
