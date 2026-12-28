/* Rush: their pieces fall much faster for a few seconds. */
RowdySkills.add('rush', { order: 2, keys: ['seconds', 'speed'] }, function (K, id) {
  'use strict';
  return {
    name: 'Rush',
    lasting: true,
    use: function (match, player, from, events) { K.startEffect(match, player, id, from, K.common.skills[id].seconds, events); },
    gravity: function (ticks) { return Math.max(3, Math.round(ticks * K.common.skills[id].speed)); }
  };
});
