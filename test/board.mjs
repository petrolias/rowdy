// The board the rule tests run on: 10 by 22 with a piece set of its own. The game's board is in src/core/engine.js.
import { createRequire } from 'node:module';
const Game = createRequire(import.meta.url)('../src/core/engine.js');
// The numbers the rules are checked with. They are frozen here on purpose: src/gameplay/balance.js can be tuned freely.
const NUMBERS = { "fall": { "row": 0.8, "faster": 0.85, "levelEvery": 20, "fastest": 0.1, "lock": 0.5, "lockMoves": 12 }, "easy": { "fall": 1.5, "lock": 0.8, "attacks": 0.5, "pranks": 0.5, "clunkers": 2, "clock": 120 }, "lives": { "most": 3, "shield": 3, "pause": 0.5, "keepRows": 4 }, "goodies": { "every": 4, "chance": { "cherry": 55, "dynamite": 17, "umbrella": 14, "boomerang": 10, "heart": 4 }, "cherriesPerLife": 5, "pocket": 2, "umbrella": 5 }, "junk": { "rows": [ 0, 1, 2, 3, 5 ], "streak": [ [ 3, 1 ], [ 5, 2 ] ], "boomerang": 1, "load": [ 3, 2, 1 ], "warning": 2, "atOnce": 4, "waiting": 12, "squeezeAfter": 180 }, "pranks": { "rush": 5, "fog": 6, "flip": 6, "clunkers": 3, "rushSpeed": 0.5, "streak": 1, "streakMost": 3, "bigFlip": 3, "warning": 2, "rest": 3, "squeezeAfter": 120 }, "thief": { "clock": 90, "steal": [ 0, 3, 7, 12, 18 ], "streakMost": 5, "boomerang": 5, "safe": 5, "topOut": 15, "life": 15, "suddenDeath": 240, "suddenStep": 60 }, "potato": { "first": 10, "gap": 3, "fuse": 15, "fuseLeast": 5, "cut": 1, "boomerang": 3, "loads": 4, "loadsMore": 1, "loadsMost": 8, "squeezeAfter": 180 }, "squeezeEvery": 8, "score": { "rows": [ 0, 100, 250, 450, 700 ], "cherry": 100, "fullPocket": 200, "fullLives": 500, "blastRow": 20, "rivalOut": 500, "win": 1000 } };
export const E = Game.build({
  w: 10, h: 22, pieces: ['I', 'O', 'T', 'S', 'Z', 'J', 'L', 'C', 'P'],
  shapes: [['....', 'XXXX', '....', '....'], ['XX', 'XX'], ['.X.', 'XXX', '...'], ['.XX', 'XX.', '...'],
    ['XX.', '.XX', '...'], ['X..', 'XXX', '...'], ['..X', 'XXX', '...'], ['X.', 'XX'], ['.X.', 'XXX', '.X.']],
  bags: { all: [1, 2, 3, 4, 5, 6, 7, 8], plain: [1, 2, 3, 4, 5, 6, 7] }, awkward: [2, 4, 5]
}, NUMBERS);
