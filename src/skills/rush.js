/* Rush: their pieces fall much faster for a few seconds. */
RowdySkills.add('rush', { order: 2, keys: ['seconds', 'speed'] }, function (K) {
  'use strict';
  return {
    name: 'Rush',
    use: function (match, player, from, events) { K.startEffect(match, player, 'rush', from, K.common.skills.rush.seconds, events); }
  };
});
