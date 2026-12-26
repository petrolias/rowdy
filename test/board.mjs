// The board the rule tests run on: 10 by 22 with a piece set of its own. The game's board is in src/engine.js.
import { createRequire } from 'node:module';
const Game = createRequire(import.meta.url)('../src/engine.js');
export const E = Game.build({
  w: 10, h: 22, pieces: ['I', 'O', 'T', 'S', 'Z', 'J', 'L', 'C', 'P'],
  shapes: [['....', 'XXXX', '....', '....'], ['XX', 'XX'], ['.X.', 'XXX', '...'], ['.XX', 'XX.', '...'],
    ['XX.', '.XX', '...'], ['X..', 'XXX', '...'], ['..X', 'XXX', '...'], ['X.', 'XX'], ['.X.', 'XXX', '.X.']],
  bags: { all: [1, 2, 3, 4, 5, 6, 7, 8], plain: [1, 2, 3, 4, 5, 6, 7] }, awkward: [2, 4, 5]
});
