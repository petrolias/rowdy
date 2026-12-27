/* Rowdy balance: every number that decides how the game feels, in one place. Change it here and nowhere else.
 * Times are in seconds. After a change run
 *     node tools/balance.mjs          how long rounds last, who wins, how each computer level does
 *     node --test test/*.test.mjs     nothing broke
 * The rules themselves live in src/core/, src/modes/ and src/skills/,
 * the thinking of the computer in src/computer/bot.js. */
(function () {
  'use strict';

  var RowdyBalance = {

    /* ---- the falling pieces ---- */
    fall: {
      row: 0.8,          // seconds for one row at level 1
      faster: 0.85,      // every level takes this much of the time of the one before (lower = steeper)
      levelEvery: 20,    // a new level this often
      fastest: 0.1,      // never quicker than this for one row
      lock: 0.5,         // how long a piece can still be moved once it touches down
      lockMoves: 12      // and how many moves may start that time again
    },

    /* ---- the Easy box next to a player ---- */
    easy: {
      fall: 1.5,         // rows take this many times longer
      lock: 0.8,
      attacks: 0.5,      // junk that gets through (rounded up)
      effects: 0.5,      // how long rush, cloud and press last
      clock: 120         // Beat the clock: seconds at the start
    },

    /* ---- hearts ---- */
    lives: { most: 3, shield: 3, pause: 0.5, keepRows: 4 },   // after losing one: safe for, waits for, rows that stay

    /* ---- skills ---- */
    skills: {
      every: 5,          // one in this many pieces carries one
      pocket: 3,
      chance: { bomb: 30, rush: 20, cloud: 15, press: 15, boomerang: 20, clock: 25 }, // weights among the skills of the game
      bomb: { rows: 3 },
      rush: { seconds: 6, speed: 0.3 },        // rows take this much of their time
      cloud: { seconds: 6 },
      press: { seconds: 12, rows: 2, room: 4 },// stays this many rows above the pile
      clock: { seconds: 10 }
    },

    /* ---- Battle: one row cleared is one row sent ---- */
    junk: {
      widest: 3,                   // the things in a row of junk are this wide at most
      warning: 2,                  // time to fight back before it falls
      atOnce: 4,                   // most rows that fall together
      waiting: 12,                 // most rows that can queue up
      squeezeAfter: 90             // the floor starts to rise, so a round ends in about 2 to 3 minutes
    },

    /* ---- Beat the clock ---- */
    clock: {
      start: 90,
      steal: [0, 3, 7, 12, 18],    // seconds taken for 1, 2, 3, 4 rows
      safe: 5,                     // nobody is taken below this
      life: 30,                    // the clock after a heart was lost to it
      suddenDeath: 150, suddenStep: 30 // clocks run double from here, faster every step
    },

    /* ---- Hot potato ---- */
    potato: {
      first: 10, gap: 3,           // the first potato, and the wait after one goes off
      fuse: 15, fuseLeast: 5,      // its fuse, and the least a receiver gets
      cut: 1,                      // each row a rival clears burns this much
      rows: 3, rowsMore: 1, rowsMost: 6, // what it drops, one more each time
      squeezeAfter: 100
    },

    /* ---- Together ---- */
    coop: { cols: 14, rowsPerLevel: 10 },

    /* ---- Alone ---- */
    solo: { stars: [1000, 3000, 8000] }, // points for one, two and three stars

    squeezeEvery: 8,               // once the floor rises, one row this often

    /* ---- points ---- */
    score: { rows: [0, 100, 250, 450, 700], fullPocket: 200, rivalOut: 500, win: 1000 },

    /* ---- the computer. All [shortest, longest] pairs are seconds; every piece draws its own ----
       look: before the first move. press: between two presses. check: a last look before letting go.
       wobble: how far off its judgement may be. slip: chance to go one column too far and come back.
       miss: chance to drop one column off. slam: chance to slam, else it holds Down. dream: chance to look away.
       notice: how long it takes to see trouble. next: also plans the piece after. hold: holds the key for long ways.
       greed: how much it waits for several rows at once. */
    computer: {
      easy: { look: [0.42, 0.9], press: [0.19, 0.33], check: [0.2, 0.5], wobble: 5, slip: 0.15, miss: 0.05, slam: 0.15, dream: 0.11, notice: 1.6, next: false, hold: false, greed: 0 },
      normal: { look: [0.27, 0.6], press: [0.14, 0.23], check: [0.13, 0.32], wobble: 2.8, slip: 0.08, miss: 0.015, slam: 0.5, dream: 0.05, notice: 1, next: false, hold: true, greed: 0 },
      hard: { look: [0.2, 0.46], press: [0.11, 0.19], check: [0.09, 0.24], wobble: 1.7, slip: 0.05, miss: 0.006, slam: 0.7, dream: 0.03, notice: 0.65, next: false, hold: true, greed: 1 },
      expert: { look: [0.1, 0.26], press: [0.07, 0.12], check: [0.04, 0.12], wobble: 0.6, slip: 0.02, miss: 0, slam: 0.9, dream: 0.01, notice: 0.35, next: true, hold: true, greed: 2 }
    }
  };

  if (typeof globalThis !== 'undefined') globalThis.RowdyBalance = RowdyBalance;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyBalance;
})();
