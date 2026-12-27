/* Rush: their pieces fall much faster for a few seconds. */
RowdySkills.add('rush', 2, function (K) {
  'use strict';
  return {
    name: 'Rush', on: 'rival', games: ['battle', 'clock', 'potato'],
    use: function (match, player, from, events) { K.startEffect(match, player, 'rush', from, K.B.skills.rush.seconds, events); }
  };
});
