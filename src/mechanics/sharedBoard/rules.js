/* Shared board: everybody's pieces fall into one wide window. Score, rows, level and pocket are shared.
 * The level comes with the rows or with time, and a goal of rows may end the game.
 * A piece that is only blocked by another falling piece waits (src/core/falling.js). A full window ends it for all. */
RowdyMechanics.add('sharedBoard', { keys: ['columns', 'rowsPerLevel', 'goalRows', 'pointsTimesLevel'] }, function (K, N) {
  'use strict';
  var score = K.common.score, HIDDEN = K.HIDDEN;

  function onLock(match, player, cells, events) {
    var field = match.shared, full = K.fullRows(field);
    var fresh = full.filter(function (y) { return field.clearRows.indexOf(y) < 0; });
    player.state = 'wait';
    player.timer = K.WAIT_TICKS;
    if (!fresh.length) {
      if (cells.every(function (c) { return c[1] < HIDDEN; })) K.overflow(player);
      return true;
    }
    var n = fresh.length;
    match.score += score.rowPoints[n] * (N.pointsTimesLevel ? match.level + 1 : 1);
    match.rows += n;
    player.stats.lines += n;
    events.push({ type: 'clear', p: player.id, rows: fresh, n: n, streak: 1 });
    field.clearRows = full;
    field.clearBy = player.id;
    field.timer = K.CLEAR_TICKS;
    var level = N.rowsPerLevel ? Math.floor(match.rows / N.rowsPerLevel) : match.level; // 0: the level comes with time
    if (level !== match.level) {
      match.level = level;
      events.push({ type: 'coopLevel', p: null, level: level });
    }
    return true;
  }

  // Pieces hooked into each other would wait for ever: after a moment they fall as one.
  // Only a hooked group moves; a piece that can fall on its own is left alone.
  function unhook(match) {
    var field = match.shared;
    var waiting = match.players.filter(function (p) {
      var q = p.piece;
      return q && !K.collides(field, q.type, q.rot, q.x, q.y + 1) && K.overlapsPiece(match, p, q.type, q.rot, q.x, q.y + 1);
    });
    // keep only pieces held by another waiting piece, until what is left holds itself up
    var group = waiting.slice(), changed = true;
    while (changed) {
      changed = false;
      group = group.filter(function (p) {
        var q = p.piece;
        var held = group.some(function (other) {
          return other !== p && K.overlapsPiece({ shared: field, players: [other] }, p, q.type, q.rot, q.x, q.y + 1);
        });
        if (!held) changed = true;
        return held;
      });
    }
    field.hooked = group.length > 1 ? field.hooked + 1 : 0;
    if (field.hooked < K.WAIT_TICKS * 5) return;
    group.forEach(function (p) { p.piece.y++; });
    field.hooked = 0;
  }

  return {
    board: function (match, count) { return Array.isArray(N.columns) ? N.columns[count - 1] : N.columns; },
    start: function (match) {
      var field = match.shared;
      field.clearRows = [];
      field.timer = 0;
      field.clearBy = 0;
      field.hooked = 0;
      // a shared window counts rows unless it says time: so a match saved before this goes on as it was
      if (N.rowsPerLevel) match.levelByRows = N.rowsPerLevel;
      else match.levelByTime = true;
    },
    lock: onLock,
    tick: function (match, events) {
      var field = match.shared;
      if (N.rowsPerLevel) match.levelByRows = N.rowsPerLevel; // also for a match saved without it
      unhook(match);
      if (!field.clearRows.length || --field.timer > 0) return;
      var by = match.players[field.clearBy];
      K.collectSkills(match, by, field.clearRows, events);
      K.removeRows(field, field.clearRows, by.stats);
      field.clearRows = [];
      match.players.forEach(function (p) { K.unstick(match, p); });
    },
    end: function (match, events) {
      // the team reaches the goal together: the game ends, and it is nobody's win
      if (N.goalRows && match.rows >= N.goalRows) {
        match.over = true;
        match.goal = true;
        events.push({ type: 'matchEnd', p: null, winner: null });
        return;
      }
      if (!match.players.some(function (p) { return p.motion.doomed; })) return;
      match.players.forEach(function (p) { p.motion.doomed = false; });
      match.over = true;
      events.push({ type: 'matchEnd', p: null, winner: null });
    }
  };
});
