/* The ways to play. Every other file in this folder adds one. All have the same shape:
 *   id, name, order, seats: [fewest, most], together, squeezeAt (tick the floor starts to rise, 0 = never)
 *   init(match), onLock(match, player, cells, events, locks), onClears(match, clears, events),
 *   onTick(match, events), judge(match, events), onTopOut(match, player, events), revive(match, player, events),
 *   onOut(match, player)
 * What a mode leaves out it takes from the rival games, src/modes/rivals.js (RowdyModes.rivals). */
(function () {
  'use strict';
  var RowdyModes = {
    list: [],
    add: function (id, order, make) {
      RowdyModes.list.push({
        order: order,
        make: function (K) {
          var mode = make(K), base = RowdyModes.rivals(K);
          Object.keys(base).forEach(function (k) { if (mode[k] === undefined) mode[k] = base[k]; });
          mode.id = id;
          return mode;
        }
      });
      RowdyModes.list.sort(function (a, b) { return a.order - b.order; });
    }
  };
  globalThis.RowdyModes = RowdyModes;
  if (typeof module !== 'undefined' && module.exports) { // in tests
    module.exports = RowdyModes;
    require('./rivals.js');
    require('node:fs').readdirSync(__dirname).filter(function (f) { return f.endsWith('.js') && f[0] !== '_' && f !== 'rivals.js'; }).sort()
      .forEach(function (f) { require('./' + f); });
  }
})();
