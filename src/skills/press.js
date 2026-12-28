/* Press: their ceiling comes down for a while. effects.press.rows says how far it is down now.
 * It stays `room` rows above the pile, so it only takes away space and never knocks anybody out. */
RowdySkills.add('press', { order: 4, keys: ['seconds', 'rows', 'room'] }, function (K) {
  'use strict';
  var P = K.common.skills.press;

  function fit(match, player) {
    var space = K.topRow(player) - K.HIDDEN - P.room;
    player.effects.press.rows = Math.max(0, Math.min(P.rows, space));
  }

  return {
    name: 'Press',
    use: function (match, player, from, events) { K.startEffect(match, player, 'press', from, P.seconds, events); },
    start: fit,
    tick: fit
  };
});
