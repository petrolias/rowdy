/* Floor rise on the screen: the warning when the floor starts to come up. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks;

  Looks.add('mechanic', 'floorRise', {
    events: {
      squeezeStart: function (ev, a) {
        a.screens().forEach(function (mod) { mod.squeezeUntil = a.clock() + 3000; });
        a.say('Squeeze! The floor is rising.');
      }
    },
    inWindow: function (mod, a) {
      mod.squeeze = a.el('div', 'squeeze', mod.win, 'Squeeze! The floor is rising.');
      mod.squeeze.hidden = true;
    },
    over: function (mod, player, a) { if (mod.squeeze) a.show(mod.squeeze, mod.squeezeUntil > a.clock() && player.alive && a.playing()); }
  });
})();
