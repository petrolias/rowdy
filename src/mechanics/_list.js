/* The mechanics: what a game type is made of. Every other file in this folder adds one. All have the same shape:
 *   RowdyMechanics.add(id, { keys, gives }, make)
 *   keys: the numbers it needs in its entry of a game type in src/balance/balance.json (all of them, no other)
 *   gives: what it brings that a skill may need (skill `needs`)
 *   make(K, N), N = those numbers, returns any of these hooks:
 *     board(match, count) -> width of one board for everybody
 *     start(match), lock(match, player, cells, events, locks) -> true when it dealt with the landed piece
 *     clear(match, clears, events), tick(match, events), rise(match, events), out(match, player), end(match, events)
 *     dropAtOnce() -> most sent junk rows that fall together
 * src/core/mechanics.js puts a game type together from them. See README.md here. */
(function () {
  'use strict';
  var RowdyMechanics = {
    list: {},
    add: function (id, about, make) { RowdyMechanics.list[id] = { about: about, make: make }; }
  };
  globalThis.RowdyMechanics = RowdyMechanics;
  if (typeof module !== 'undefined' && module.exports) { // in tests
    module.exports = RowdyMechanics;
    require('node:fs').readdirSync(__dirname).filter(function (f) { return f.endsWith('.js') && f[0] !== '_'; }).sort()
      .forEach(function (f) { require('./' + f); });
  }
})();
