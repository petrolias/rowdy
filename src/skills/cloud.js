/* Cloud: a cloud hides part of their window for a short time. The drawing does the hiding. */
RowdySkills.add('cloud', 3, function (K) {
  'use strict';
  return {
    name: 'Cloud', on: 'rival', games: ['battle', 'clock', 'potato'],
    use: function (match, player, from, events) { K.startEffect(match, player, 'cloud', from, K.B.skills.cloud.seconds, events); }
  };
});
