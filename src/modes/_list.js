/* The game types, by name. Every folder here is one; its rules.js adds it:
 *   RowdyModes.add(id, { name })
 * What the game type is made of is its entry in src/balance/balance.json. See README.md here. */
(function () {
  'use strict';
  var RowdyModes = {
    list: {},
    add: function (id, about) { RowdyModes.list[id] = about; }
  };
  globalThis.RowdyModes = RowdyModes;
  if (typeof module !== 'undefined' && module.exports) { // in tests
    module.exports = RowdyModes;
    require('node:fs').readdirSync(__dirname, { withFileTypes: true }).filter(function (f) { return f.isDirectory() && f.name[0] !== '_'; })
      .map(function (f) { return f.name; }).sort().forEach(function (f) { require('./' + f + '/rules.js'); });
  }
})();
