// The board the rule tests run on: 10 by 22 with a piece set of its own. The game's board is in src/core/engine.js.
import { createRequire } from 'node:module';
const Game = createRequire(import.meta.url)('../src/core/engine.js');
// The numbers the rules are checked with. They are frozen here on purpose: src/balance/balance.js can be tuned freely.
const NUMBERS = {
  fall: { row: 0.8, faster: 0.85, levelEvery: 20, fastest: 0.1, lock: 0.5, lockMoves: 12 },
  easy: { fall: 1.5, lock: 0.8, attacks: 0.5, effects: 0.5, clock: 120 },
  lives: { most: 3, shield: 3, pause: 0.5, keepRows: 4 },
  skills: { every: 4, pocket: 3, chance: { bomb: 30, rush: 20, cloud: 15, press: 15, boomerang: 20, clock: 30 },
    bomb: { rows: 3 }, rush: { seconds: 6, speed: 0.5 }, cloud: { seconds: 6 }, press: { seconds: 12, rows: 2, room: 4 }, clock: { seconds: 15 } },
  junk: { widest: 3, warning: 2, atOnce: 4, waiting: 12, squeezeAfter: 180 },
  clock: { start: 90, steal: [0, 3, 7, 12, 18], safe: 5, life: 15, suddenDeath: 240, suddenStep: 60 },
  potato: { first: 10, gap: 3, fuse: 15, fuseLeast: 5, cut: 1, rows: 4, rowsMore: 1, rowsMost: 8, squeezeAfter: 180 },
  coop: { cols: 14, rowsPerLevel: 10 },
  squeezeEvery: 8,
  score: { rows: [0, 100, 250, 450, 700], fullPocket: 200, rivalOut: 500, win: 1000 }
};
export const E = Game.build({
  w: 10, h: 22, pieces: ['I', 'O', 'T', 'S', 'Z', 'J', 'L', 'C', 'P'],
  shapes: [['....', 'XXXX', '....', '....'], ['XX', 'XX'], ['.X.', 'XXX', '...'], ['.XX', 'XX.', '...'],
    ['XX.', '.XX', '...'], ['X..', 'XXX', '...'], ['..X', 'XXX', '...'], ['X.', 'XX'], ['.X.', 'XXX', '.X.']],
  bags: { all: [1, 2, 3, 4, 5, 6, 7, 8], plain: [1, 2, 3, 4, 5, 6, 7] }, awkward: [2, 4, 5]
}, NUMBERS);
