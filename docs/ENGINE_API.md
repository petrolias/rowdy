# The engine: what the rest of the app may rely on

`RowdyEngine.createMatch(config)` gives a plain JSON match. `step(match, inputs)` moves it one tick (60 a second) and returns the events. No DOM, no clock, no `Math.random`.

`config`: `{ seed, players, mode: 'battle'|'clock'|'potato'|'coop', blocks: 'plain'|'all', lives: 1..3, easy: [bool], skills: bool, handling }`

`inputs[p]`: `{ held, pressed, use }`. `use` is the pocket slot (0..2) tapped or chosen this tick, otherwise `null` or missing. Which slot is marked on a keyboard is the page's business, not the engine's.

`player.pocket`: list of skill ids, oldest first, at most 3: `'bomb'|'rush'|'cloud'|'press'|'boomerang'|'clock'`.
`player.effects`: `{ rush, cloud, press }`, each `null` or `{ from, end, total }` in ticks; `press` also has `rows`, how far the ceiling is down now.
`board[y][x]` keeps colours by piece type; `good[y]` style marks keep the skill in a cell.

Coop: `match.board`, `match.links` and so on live on `match.shared`; `match.shared.cols` is 14; `match.players[p].piece` are the two pieces; `match.shared.pocket` is the shared pocket; `match.level`, `match.rows`, `match.score`.

New events, besides the old ones that still make sense: `gotSkill {p, id}`, `useSkill {p, id, slot}`, `effectStart {p, id, from}`, `effectEnd {p, id}`, `boomerang {p, to, id}`, `bomb {p, rows}`, `sentRows {p, to, n}`, `lifeLost {p, left}`, `coopLevel {level}`, `matchEnd {winner|null}`.
