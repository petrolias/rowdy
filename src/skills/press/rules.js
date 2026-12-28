/* Press: their ceiling comes down for a while. The `rows` of the effect say how far it is down now.
 * It stays `room` rows above the pile, so it only takes away space and never knocks anybody out. */
RowdySkills.add('press', { order: 4, keys: ['seconds', 'rows', 'room'] }, function (K, id) {
  'use strict';
  var P = K.common.skills[id];

  function fit(match, player) {
    var space = K.topRow(player) - K.HIDDEN - P.room;
    player.effects[id].rows = Math.max(0, Math.min(P.rows, space));
  }

  return {
    name: 'Press',
    lasting: true,
    use: function (match, player, from, events) { K.startEffect(match, player, id, from, P.seconds, events); },
    start: fit,
    tick: fit,
    // a new piece starts below the ceiling, if there is room
    spawnY: function (match, player, field, type, x, y) {
      var rows = player.effects[id].rows;
      return K.collides(field, type, 0, x, y + rows) ? y : y + rows;
    }
  };
});
