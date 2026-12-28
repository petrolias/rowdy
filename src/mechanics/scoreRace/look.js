/* Score race on the screen: the time left over each window, the choices before the start and who went up a level. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks;

  function fmtTime(ticks) {
    var s = Math.ceil(ticks / 60);
    return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60);
  }

  Looks.add('mechanic', 'scoreRace', {
    choices: { minutes: 'Minutes', startLevel: 'Start level', finishLevel: 'Finish level' },
    events: {
      raceLevel: function (ev, a) {
        a.cheer(ev.p);
        a.say(a.who(ev.p) + ' is on level ' + ev.level + '.');
      }
    },
    awning: function (mod, a) { mod.clock = a.el('div', 'clock', mod.awning); },
    over: function (mod, player, a) {
      if (!mod.clock) return;
      var text = fmtTime(player.clock);
      if (mod.cache.clock !== text) { mod.cache.clock = text; mod.clock.textContent = text; a.setClass(mod.clock, 'low', player.clock <= 600); }
    },
    tick: function (match, a) {
      if (match.tick % 60 === 0 && match.race.end - match.tick <= 600) a.Sound.play('tick');
    }
  });
})();
