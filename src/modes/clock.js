/* Beat the clock: every row you clear takes time from a rival. An empty clock costs a heart. Bricks: only bombs. Rowdy: all skills, and rows fly too. */
RowdyModes.add('clock', 2, function (K) {
  'use strict';
  var B = K.B, sec = K.sec, C = B.clock;
  var base = RowdyModes.rivals(K);
  var FLOOR = sec(C.safe), SUDDEN_DEATH = sec(C.suddenDeath), SUDDEN_STEP = sec(C.suddenStep);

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

  return {
    name: 'Beat the clock',
    init: function (match) {
      match.players.forEach(function (p) { p.clock = sec(p.easy ? B.easy.clock : C.start); });
    },
    onClears: function (match, clears, events) {
      if (match.blocks === 'all') K.sendRows(match, clears, events); // Rowdy: rows fly too
      var clocks = clocksOf(match); // everything is judged on the clocks before any of it
      var asked = [0, 0, 0, 0], takes = [];
      clears.forEach(function (clear) {
        var victim = richestRival(match, clear.p, clocks);
        if (victim === null) return;
        var ticks = sec(C.steal[clear.n]);
        if (K.isShielded(match, match.players[victim])) {
          events.push({ type: 'blocked', p: victim, kind: 'time', amount: ticks });
          return;
        }
        asked[victim] += ticks;
        takes.push({ p: clear.p, victim: victim, ticks: ticks });
      });
      takes.forEach(function (t) {
        var allowed = Math.max(0, clocks[t.victim] - FLOOR);
        var taken = asked[t.victim] <= allowed ? t.ticks : Math.floor(allowed * t.ticks / asked[t.victim]);
        if (taken <= 0) return;
        var taker = match.players[t.p];
        match.players[t.victim].clock -= taken;
        taker.clock += taken;
        taker.stats.sent += Math.floor(taken / K.TICK_HZ);
        events.push({ type: 'attack', p: t.p, to: t.victim, kind: 'time', amount: taken });
      });
    },
    onTick: function (match) {
      // Clock skills buy time, so a quick table could play forever:
      // after a while clocks run at double speed, and faster again every step after.
      var drain = match.tick >= SUDDEN_DEATH ? 2 + Math.floor((match.tick - SUDDEN_DEATH) / SUDDEN_STEP) : 1;
      match.players.forEach(function (p) {
        if (!p.alive) return;
        p.clock = Math.max(0, p.clock - drain);
        if (p.clock === 0) p.motion.doomed = true;
      });
      // keep `target` showing who the next clear would take from
      var clocks = clocksOf(match);
      match.players.forEach(function (p) { if (p.alive) p.target = richestRival(match, p.id, clocks); });
    },
    // A full window is swept like everywhere. An empty clock is wound up again and the board left alone.
    revive: function (match, player, events) {
      if (player.motion.overflow) base.revive(match, player, events);
      if (player.clock <= 0) player.clock = sec(C.life);
    }
  };
});
