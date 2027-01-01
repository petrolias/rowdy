/* Levels by rows, for a game alone: every few rows a new level, faster pieces, and the points of a clear times the level. */
RowdyMechanics.add('rowLevels', { keys: ['rowsPerLevel'] }, function (K, N) {
  'use strict';
  return {
    start: function (match) {
      match.levelByRows = N.rowsPerLevel; // the level no longer comes with time
      match.players.forEach(function (p) { p.times = 1; });
    },
    tick: function (match, events) {
      var level = Math.floor(match.players[0].stats.lines / N.rowsPerLevel);
      if (level <= match.level) return;
      match.level = level;
      match.players[0].times = level + 1;
      events.push({ type: 'levelUp', p: null, level: level });
    }
  };
});
