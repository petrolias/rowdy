/* Effects: what the board or a window does when rows clear or a rival hits it. One file per effect, named by its id.
   An effect registers itself with RowdyFx.add(id, {...}); whoever shows it calls RowdyFx.get(id). See README.md. */
(function () {
  'use strict';

  var FX = globalThis.RowdyFx = globalThis.RowdyFx || {};
  var made = {};
  FX.add = function (id, fx) { made[id] = fx; };
  FX.get = function (id) { return made[id]; };
})();
