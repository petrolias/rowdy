/* Cut time: every player has a clock; a cleared row takes time from the richest rival. An empty clock marks you doomed. */
RowdyMechanics.add('cutTime', { keys: ['rivalSecondsCut', 'startSeconds', 'safeSeconds', 'doubleSpeedAfter', 'speedUpEverySeconds'], gives: ['clock'] }, function (K, N) {
  'use strict';
  var sec = K.sec, easy = K.common.easy;
  var SAFE = sec(N.safeSeconds), DOUBLE_SPEED_AFTER = sec(N.doubleSpeedAfter), SPEED_UP_EVERY = sec(N.speedUpEverySeconds);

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
    start: function (match) {
      match.players.forEach(function (p) { p.clock = sec(p.easy ? easy.clock : N.startSeconds); });
    },
    clear: function (match, clears, events) {
      var clocks = clocksOf(match); // everything is judged on the clocks before any of it
      var asked = [0, 0, 0, 0], takes = [];
      clears.forEach(function (clear) {
        var victim = richestRival(match, clear.p, clocks);
        if (victim === null) return;
        var ticks = sec(N.rivalSecondsCut[match.players.length - 1][clear.n]);
        asked[victim] += ticks;
        takes.push({ p: clear.p, victim: victim, ticks: ticks });
      });
      takes.forEach(function (t) {
        var allowed = Math.max(0, clocks[t.victim] - SAFE);
        var taken = asked[t.victim] <= allowed ? t.ticks : Math.floor(allowed * t.ticks / asked[t.victim]);
        if (taken <= 0) return;
        var taker = match.players[t.p];
        match.players[t.victim].clock -= taken;
        taker.clock += taken;
        taker.stats.sent += Math.floor(taken / K.TICK_HZ);
        events.push({ type: 'attack', p: t.p, to: t.victim, kind: 'time', amount: taken });
      });
    },
    tick: function (match) {
      // Clock skills buy time, so a quick table could play forever:
      // after a while clocks run at double speed, and faster again every step after.
      var drain = match.tick >= DOUBLE_SPEED_AFTER ? 2 + Math.floor((match.tick - DOUBLE_SPEED_AFTER) / SPEED_UP_EVERY) : 1;
      match.players.forEach(function (p) {
        if (!p.alive) return;
        p.clock = Math.max(0, p.clock - drain);
        if (p.clock === 0) p.motion.doomed = true;
      });
      // keep `target` showing who the next clear would take from
      var clocks = clocksOf(match);
      match.players.forEach(function (p) { if (p.alive) p.target = richestRival(match, p.id, clocks); });
    }
  };
});
