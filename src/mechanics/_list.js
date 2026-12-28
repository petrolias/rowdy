/* The mechanics: what a game type is made of. A file here adds one, or the rules.js of a folder when the mechanic
 * also shows something on the screen. All have the same shape:
 *   RowdyMechanics.add(id, { keys, gives }, make)
 *   keys: the numbers it needs in its entry of a game type in src/balance/balance.json (all of them, no other)
 *   gives: what it brings that a skill may need (skill `needs`)
 *   choices: keys the players may pick before the start; their numbers are { pick: [...], first: n }
 *   make(K, N), N = those numbers, returns any of these hooks:
 *     board(match, count) -> width of one board for everybody
 *     start(match, choices), lock(match, player, cells, events, locks) -> true when it dealt with the landed piece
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
    require('node:fs').readdirSync(__dirname, { withFileTypes: true }).filter(function (f) { return f.name[0] !== '_'; })
      .map(function (f) { return f.isDirectory() ? f.name + '/rules.js' : f.name; }).filter(function (f) { return f.endsWith('.js'); })
      .sort().forEach(function (f) { require('./' + f); });
  }
})();
