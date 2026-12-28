/* Clock: adds seconds to your own clock. */
RowdySkills.add('clock', 6, function (K) {
  'use strict';
  return {
    name: 'Clock',
    use: function (match, player) { player.clock += K.sec(K.common.skills.clock.seconds); }
  };
});
