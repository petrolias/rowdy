/* Time thief: rows you clear steal seconds from the richest clock.
 * Its numbers are in src/gameplay/balance.js. The hooks a mode may have are listed in src/README.md. */
RowdyModes.add('thief', function (K) {
  'use strict';
  var B = K.B, CELLS = K.CELLS, LIFE_WAIT_TICKS = K.LIFE_WAIT_TICKS, TICK_HZ = K.TICK_HZ, WAIT_TICKS = K.WAIT_TICKS,
    countFilled = K.countFilled, isShielded = K.isShielded, queuedRows = K.queuedRows, sec = K.sec;

  var STEAL_SECONDS = B.thief.steal;
  var CLOCK_FLOOR = sec(B.thief.safe), TOPOUT_COST = sec(B.thief.topOut);
  var BOOMERANG_STEAL = sec(B.thief.boomerang), LIFE_CLOCK = sec(B.thief.life);
  var SUDDEN_DEATH = sec(B.thief.suddenDeath), SUDDEN_STEP = sec(B.thief.suddenStep);

  // The living rival with the most time; ties go to the next seat after `self`.
  function richestRival(match, self, clocks) {
    var n = match.players.length, best = null;
    for (var k = 1; k < n; k++) {
      var j = (self + k) % n;
      if (match.players[j].alive && (best === null || clocks[j] > clocks[best])) best = j;
    }
    return best;
  }

  function clocksOf(match) { return match.players.map(function (p) { return p.clock; }); }

  function wipe(player, events) {
    player.stats.cellsRemoved += countFilled(player.board);
    player.stats.voided += queuedRows(player);
    for (var i = 0; i < CELLS; i++) { player.board[i] = 0; player.links[i] = 0; player.goods[i] = 0; }
    player.queue = [];
    player.boardRev++;
    player.stats.wipes++;
    player.piece = null;
    player.clearRows = [];
    player.streak = 0;
    player.state = 'wait';
    player.timer = WAIT_TICKS;
    player.motion.softArmed = false;
    player.motion.buffer = 0;
    events.push({ type: 'wipe', p: player.id });
  }

  var thiefRules = {
    squeezeAt: 0,
    init: function (match) {
      match.players.forEach(function (p) { p.clock = sec(p.easy ? B.easy.clock : B.thief.clock); });
    },
    onClears: function (match, clears, events, boomers) {
      var clocks = clocksOf(match); // everything is judged on the clocks before any steal
      var asked = [0, 0, 0, 0];
      var steals = [];
      function ask(p, ticks) {
        var victim = richestRival(match, p, clocks);
        if (victim === null) return;
        if (isShielded(match, match.players[victim])) {
          events.push({ type: 'blocked', p: victim, kind: 'steal', amount: ticks });
          return;
        }
        asked[victim] += ticks;
        steals.push({ p: p, victim: victim, ticks: ticks });
      }
      clears.forEach(function (clear) {
        ask(clear.p, (STEAL_SECONDS[clear.n] + Math.min(B.thief.streakMost, clear.streak - 1)) * TICK_HZ);
      });
      boomers.forEach(function (p) { ask(p, BOOMERANG_STEAL); });
      steals.forEach(function (s) {
        var allowed = Math.max(0, clocks[s.victim] - CLOCK_FLOOR);
        var taken = asked[s.victim] <= allowed ? s.ticks : Math.floor(allowed * s.ticks / asked[s.victim]);
        if (taken <= 0) return;
        var thief = match.players[s.p];
        match.players[s.victim].clock -= taken;
        thief.clock += taken;
        thief.stats.sent += Math.floor(taken / TICK_HZ);
        events.push({ type: 'attack', p: s.p, to: s.victim, kind: 'steal', amount: taken });
      });
    },
    onTick: function (match) {
      // Hearts and cherries buy time, so a quick table could play forever: with goodies on,
      // clocks run at double speed after 4 minutes, and faster again every minute after.
      var drain = match.goodies && match.tick >= SUDDEN_DEATH ?
        2 + Math.floor((match.tick - SUDDEN_DEATH) / SUDDEN_STEP) : 1;
      match.players.forEach(function (p) {
        if (!p.alive) return;
        p.clock = Math.max(0, p.clock - drain);
        if (p.clock === 0) p.motion.doomed = true;
      });
      // keep `target` showing who the next clear would rob
      var clocks = clocksOf(match);
      match.players.forEach(function (p) {
        if (p.alive) p.target = richestRival(match, p.id, clocks);
      });
    },
    // A full board costs time and is wiped; only an empty clock beats you.
    onTopOut: function (match, player, events) {
      if (player.motion.overflow) {
        player.clock = Math.max(0, player.clock - TOPOUT_COST);
        if (player.clock > 0 || player.lives > 0) wipe(player, events);
      }
      return player.clock <= 0;
    },
    // A life buys time. The board is left alone, unless it was also full (then it has been wiped).
    revive: function (match, player) {
      player.clock = LIFE_CLOCK;
      if (player.motion.overflow) player.timer = LIFE_WAIT_TICKS;
    }
  };
  return thiefRules;
});
