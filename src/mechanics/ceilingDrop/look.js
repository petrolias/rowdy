/* Ceiling drop on the screen: the warning when the ceiling starts to come down. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, TEXT = 'Squeeze! The ceiling is coming down.';

  Looks.add('mechanic', 'ceilingDrop', {
    events: {
      ceilingStart: function (ev, a) {
        a.screens().forEach(function (mod) { mod.squeezeUntil = a.clock() + 3000; });
        a.say(TEXT);
      }
    },
    inWindow: function (mod, a) {
      mod.squeeze = a.el('div', 'squeeze', mod.win, TEXT);
      mod.squeeze.hidden = true;
    },
    over: function (mod, player, a) { if (mod.squeeze) a.show(mod.squeeze, mod.squeezeUntil > a.clock() && player.alive && a.playing()); }
  });
})();
