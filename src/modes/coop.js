/* Together: two pieces fall into one wide window. Score, rows, level, pocket and hearts are shared.
 * A piece that is only blocked by the other falling piece waits (src/core/falling.js). Skill: bomb. */
RowdyModes.add('coop', 4, function (K) {
  'use strict';
  var B = K.B, HIDDEN = K.HIDDEN;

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
    match.score += B.score.rows[n];
    match.rows += n;
    player.stats.lines += n;
    events.push({ type: 'clear', p: player.id, rows: fresh, n: n, streak: 1 });
    field.clearRows = full;
    field.clearBy = player.id;
    field.timer = K.CLEAR_TICKS;
    var level = Math.floor(match.rows / B.coop.rowsPerLevel);
    if (level !== match.level) {
      match.level = level;
      events.push({ type: 'coopLevel', p: null, level: level });
    }
  }

  // Two pieces hooked into each other would wait for ever: after a moment they fall as one.
  function unhook(match) {
    var field = match.shared;
    var hooked = match.players.every(function (p) {
      var q = p.piece;
      return q && !K.collides(field, q.type, q.rot, q.x, q.y + 1) && K.overlapsPiece(match, p, q.type, q.rot, q.x, q.y + 1);
    });
    field.hooked = hooked ? field.hooked + 1 : 0;
    if (field.hooked < K.WAIT_TICKS * 5) return;
    match.players.forEach(function (p) { p.piece.y++; });
    field.hooked = 0;
  }

  return {
    name: 'Together', together: true, seats: [2, 2],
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
      var doomed = match.players.filter(function (p) { return p.motion.doomed; })[0];
      if (!doomed) return;
      var field = match.shared;
      field.lives--;
      events.push({ type: 'lifeLost', p: doomed.id, left: field.lives });
      match.players.forEach(function (p) {
        p.lives = field.lives;
        p.motion.doomed = p.motion.overflow = false;
      });
      if (field.lives <= 0) {
        match.over = true;
        events.push({ type: 'matchEnd', p: null, winner: null });
        return;
      }
      K.sweep(field, B.lives.keepRows, doomed.stats);
      field.clearRows = [];
      match.players.forEach(function (p) { K.rest(p, K.LIFE_WAIT_TICKS); });
    }
  };
});
