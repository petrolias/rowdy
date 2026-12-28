// The board the rule tests run on: 10 by 22 with a piece set of its own. The game's board is in src/core/engine.js.
import { createRequire } from 'node:module';
const Game = createRequire(import.meta.url)('../src/core/engine.js');
// The numbers the rules are checked with. They are frozen here on purpose: src/balance/balance.json can be tuned freely.
const skillsUsed = ids => Object.fromEntries(['bomb', 'rush', 'cloud', 'press', 'boomerang', 'clock'].map(id => [id, ids.includes(id) ? {} : null]));
const gameType = (name, players, floorRiseAfterSeconds, bricks, rowdy, mechanics) => ({ name, players, sameBricksForAll: false,
  floorRises: floorRiseAfterSeconds ? { floorRiseAfterSeconds } : null, skills: { bricks: skillsUsed(bricks), rowdy: skillsUsed(rowdy) }, mechanics });
const byPlayers = list => [null, list, list, list];
const attacks = ['bomb', 'rush', 'cloud', 'press', 'boomerang'];
const NUMBERS = {
  common: {
    fall: { secondsPerRow: 0.8, levelTimeFactor: 0.85, secondsPerLevel: 20, fastestSecondsPerRow: 0.1, lockSeconds: 0.5, lockResetMoves: 12 },
    easy: { fall: 1.5, lock: 0.8, attacks: 0.5, effects: 0.5, clock: 120 },
    skillsPocket: { slots: 3, appearAfterPieces: 4 }, junkMaxWidth: 3, floorRiseSeconds: 8,
    skills: { bomb: { target: 'self', weight: 30, rows: 3 }, rush: { target: 'rival', weight: 20, seconds: 6, speed: 0.5 },
      cloud: { target: 'rival', weight: 15, seconds: 6 }, press: { target: 'rival', weight: 15, seconds: 12, rows: 2, room: 4 },
      boomerang: { target: 'guard', weight: 20 }, clock: { target: 'self', weight: 30, seconds: 15 } },
    score: { rowPoints: [0, 100, 250, 450, 700], streakBonusPerClear: 50, streakBonusMax: 250, fullPocketSkillPoints: 200, rivalOutPoints: 500, winPoints: 1000 }
  },
  gameTypes: [
    gameType('battle', [2, 4], 180, attacks, attacks, { rowClear: { sendJunk: { junkRowsSent: byPlayers([0, 1, 2, 3, 4]),
      junkWarningSeconds: 2, junkDropAtOnce: 4, junkMaxQueued: 12 } } }),
    gameType('clock', [2, 4], 0, ['bomb', 'clock'], [...attacks, 'clock'], { rowClear: { cutTime: { rivalSecondsCut: byPlayers([0, 3, 7, 12, 18]) } },
      clockStartSeconds: 90, clockSafeSeconds: 5, clockDoubleSpeedAfter: 240, clockSpeedUpEverySeconds: 60 }),
    gameType('potato', [2, 4], 180, ['bomb'], attacks, { rowClear: { hotPotato: { rivalFuseSecondsCut: byPlayers([0, 1, 2, 3, 4]) } },
      potatoGapSeconds: 3, potatoFuseSeconds: 15, potatoMinFuseSeconds: 5, blast: { firstBlastRows: 4, extraRowsPerBlast: 1, maxRowsPerBlast: 8 } }),
    gameType('coop', [1, 4], 0, ['bomb'], ['bomb'], { coopColumns: [14, 14, 21, 28], coopRowsPerLevel: 10 }),
    gameType('solo', [1, 1], 0, ['bomb'], ['bomb'], { soloStars: [1000, 3000, 8000] })
  ]
};
export const E = Game.build({
  w: 10, h: 22, pieces: ['I', 'O', 'T', 'S', 'Z', 'J', 'L', 'C', 'P'],
  shapes: [['....', 'XXXX', '....', '....'], ['XX', 'XX'], ['.X.', 'XXX', '...'], ['.XX', 'XX.', '...'],
    ['XX.', '.XX', '...'], ['X..', 'XXX', '...'], ['..X', 'XXX', '...'], ['X.', 'XX'], ['.X.', 'XXX', '.X.']],
  bags: { all: [1, 2, 3, 4, 5, 6, 7, 8], plain: [1, 2, 3, 4, 5, 6, 7] }, awkward: [2, 4, 5]
}, NUMBERS);
