/* The ways to play. Every file in this folder adds one, in this order. */
(function () {
  'use strict';
  var RowdyModes = { list: [], add: function (id, make) { RowdyModes.list.push({ id: id, make: make }); } };
  globalThis.RowdyModes = RowdyModes;
  if (typeof module !== 'undefined' && module.exports) { // in tests
    module.exports = RowdyModes;
    ['junk', 'pranks', 'thief', 'potato'].forEach(function (id) { require('./' + id + '.js'); });
  }
})();
