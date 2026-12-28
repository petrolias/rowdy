/* Together: one to four pieces fall into one wide window. Score, rows, level and pocket are shared.
 * A piece that is only blocked by the other falling piece waits (src/core/falling.js). Skill: bomb. */
RowdyModes.add('coop', 4, function (K) {
  'use strict';
  var score = K.common.score, mechanics = K.gameTypes.coop.mechanics, HIDDEN = K.HIDDEN;

  function onLock(match, player, cells, events) {
    var field = match.shared, full = K.fullRows(field);
    var fresh = full.filter(function (y) { return field.clearRows.indexOf(y) < 0; });
    player.state = 'wait';
    player.timer = K.WAIT_TICKS;
    if (!fresh.length) {
      if (cells.every(function (c) { return c[1] < HIDDEN; })) K.overflow(player);
      return;
    }
    var n = fresh.length;
    match.score += score.rowPoints[n];
    match.rows += n;
    player.stats.lines += n;
    events.push({ type: 'clear', p: player.id, rows: fresh, n: n, streak: 1 });
    field.clearRows = full;
    field.clearBy = player.id;
    field.timer = K.CLEAR_TICKS;
    var level = Math.floor(match.rows / mechanics.coopRowsPerLevel);
    if (level !== match.level) {
      match.level = level;
      events.push({ type: 'coopLevel', p: null, level: level });
    }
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
    name: 'Together', together: true,
    onLock: onLock,
    onTick: function (match, events) {
      var field = match.shared;
      unhook(match);
      if (!field.clearRows.length || --field.timer > 0) return;
      var by = match.players[field.clearBy];
      K.collectSkills(match, by, field.clearRows, events);
      K.removeRows(field, field.clearRows, by.stats);
      field.clearRows = [];
      match.players.forEach(function (p) { K.unstick(match, p); });
    },
    judge: function (match, events) {
      if (!match.players.some(function (p) { return p.motion.doomed; })) return;
      match.players.forEach(function (p) { p.motion.doomed = false; });
      match.over = true;
      events.push({ type: 'matchEnd', p: null, winner: null });
    }
  };
});
