/* Bomb: clears your three lowest rows at once. Nothing is sent. */
RowdySkills.add('bomb', { order: 1, keys: ['rows'] }, function (K, id) {
  'use strict';
  return {
    name: 'Bomb',
    use: function (match, player, from, events) {
      var field = K.fieldOf(match, player);
      var last = K.H - 1 - K.solidRowCount(field), rows = [];
      for (var y = last - K.common.skills[id].rows + 1; y <= last; y++) rows.push(y);
      events.push({ type: id, p: player.id, rows: rows.slice() });
      K.collectSkills(match, player, rows, events);
      K.removeRows(field, rows, player.stats);
      if (match.shared) field.clearRows = field.clearRows.length ? K.fullRows(field) : [];
      match.players.forEach(function (p) { if (p === player || match.shared) K.unstick(match, p); });
    },
    // the computer waits until its pile is high
    bot: function (level, view) { return view.tall >= (level.next ? 8 : 10); }
  };
});
