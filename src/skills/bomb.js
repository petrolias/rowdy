/* Bomb: clears your three lowest rows at once. Nothing is sent. */
RowdySkills.add('bomb', 1, function (K) {
  'use strict';
  return {
    name: 'Bomb', on: 'self', games: ['battle', 'clock', 'potato', 'coop', 'solo'],
    use: function (match, player, from, events) {
      var field = K.fieldOf(match, player);
      var last = K.H - 1 - K.solidRowCount(field), rows = [];
      for (var y = last - K.B.skills.bomb.rows + 1; y <= last; y++) rows.push(y);
      events.push({ type: 'bomb', p: player.id, rows: rows.slice() });
      K.collectSkills(match, player, rows, events);
      K.removeRows(field, rows, player.stats);
      if (match.shared) field.clearRows = field.clearRows.length ? K.fullRows(field) : [];
      match.players.forEach(function (p) { if (p === player || match.shared) K.unstick(match, p); });
    }
  };
});
