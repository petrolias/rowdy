/* Rowdy balance: every number that decides how the game feels, in one place. Change it here and nowhere else.
 * Times are in seconds. After a change run
 *     node tools/balance.mjs          how long rounds last, who wins, how each computer level does
 *     node --test test/*.test.mjs     nothing broke
 * The rules themselves live in src/core/engine.js, the thinking of the computer in src/gameplay/bot.js. */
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
      pranks: 0.5,       // how long pranks last
      clunkers: 2,
      clock: 120         // Time thief: seconds at the start
    },

    /* ---- lives and goodies ---- */
    lives: { most: 3, shield: 3, pause: 0.5, keepRows: 4 },   // after losing one: safe for, waits for, rows that stay
    goodies: {
      every: 4,                                               // one in this many pieces carries something
      chance: { cherry: 55, dynamite: 17, umbrella: 14, boomerang: 10, heart: 4 }, // must add up to 100
      cherriesPerLife: 5,
      pocket: 2,
      umbrella: 5                                             // seconds an umbrella protects
    },

    /* ---- Junk ---- */
    junk: {
      rows: [0, 1, 3, 5, 8],       // loads sent for clearing 1, 2, 3, 4 rows at once: more than one by one, so waiting pays
      streak: [[3, 1], [5, 2]],    // from the 3rd clear in a row 1 more load, from the 5th 2 more
      boomerang: 1,
      load: [3, 2, 1],             // the things in one load, by width: mattress, trunk, box
      warning: 2,                  // time to fight back before it falls
      atOnce: 4,                   // most loads that fall together
      waiting: 12,                 // most loads that can queue up
      squeezeAfter: 75             // the floor starts to rise, so a round ends in about 2 to 3 minutes
    },

    /* ---- Pranks ---- */
    pranks: {
      rush: 5, fog: 6, flip: 6, clunkers: 3,   // seconds, and pieces for clunkers
      rushSpeed: 0.5,                          // rows take this much of their time
      streak: 1, streakMost: 3,                // extra seconds per clear in a row
      bigFlip: 3,                              // Bricks has no clunkers: 4 rows flip for this much longer
      warning: 2,
      rest: 3,                                 // no new prank for this long after one ends
      squeezeAfter: 60
    },

    /* ---- Time thief ---- */
    thief: {
      clock: 90,
      steal: [0, 3, 7, 12, 18],                // seconds stolen for 1, 2, 3, 4 rows
      streakMost: 5,                           // one more second per clear in a row, up to this
      boomerang: 5,
      safe: 5,                                 // nobody is robbed below this
      topOut: 15,                              // price of filling the window
      life: 15,                                // what a life is worth
      suddenDeath: 240, suddenStep: 60         // with goodies: clocks run double from here, faster every step
    },

    /* ---- Hot potato ---- */
    potato: {
      first: 10, gap: 3,                       // the first potato, and the wait after one goes off
      fuse: 15, fuseLeast: 5,                  // its fuse, and the least a receiver gets
      cut: 1,                                  // each row a rival clears burns this much
      boomerang: 3,
      loads: 4, loadsMore: 1, loadsMost: 8,    // what it drops, one more each time
      squeezeAfter: 75
    },

    squeezeEvery: 8,                           // once the floor rises, one row this often

    /* ---- points ---- */
    score: { rows: [0, 100, 250, 450, 700], cherry: 100, fullPocket: 200, fullLives: 500, blastRow: 20, rivalOut: 500, win: 1000 },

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
