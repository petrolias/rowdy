/* Clock: adds seconds to your own clock. */
RowdySkills.add('clock', { order: 6, keys: ['seconds'], needs: ['clock'] }, function (K, id) {
  'use strict';
  return {
    name: 'Clock',
    use: function (match, player) { player.clock += K.sec(K.common.skills[id].seconds); },
    // the computer adds time when it runs low, or to make room in its pocket
    bot: function (level, view) { return view.me.clock < 45 * 60 || view.full; }
  };
});
