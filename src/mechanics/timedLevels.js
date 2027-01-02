/* Timed levels: a new level after some seconds, or at once when enough rows are cleared. Both then count from zero. */
RowdyMechanics.add('timedLevels', { keys: ['secondsPerLevel', 'rowsPerLevel'] }, function (K, N) {
  'use strict';
  var TICKS = K.sec(N.secondsPerLevel);

  function rows(match) { return match.shared ? match.rows : match.players[0].stats.lines; }
  function begin(match) { match.timedLevel = { since: match.tick, ticks: TICKS, rows: rows(match), need: N.rowsPerLevel }; }

  return {
    start: begin,
    tick: function (match, events) {
      if (!match.timedLevel) begin(match); // a match saved without it
      var now = match.timedLevel;
      if (match.tick - now.since < now.ticks && rows(match) - now.rows < now.need) return;
      match.level++;
      begin(match);
      events.push({ type: 'levelUp', p: null, level: match.level });
    }
  };
});
