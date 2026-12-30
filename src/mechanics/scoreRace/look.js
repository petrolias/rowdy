/* Score race on the screen: the time left over each window, the choices before the start and who went up a level. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks;

  function fmtTime(ticks) {
    var s = Math.ceil(ticks / 60);
    return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60);
  }

  // the little pictures of the choices: a stopwatch, a flag and a finish flag, in the colour of the text around them
  function sign(inner) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.6">' + inner + '</svg>';
  }

  Looks.add('mechanic', 'scoreRace', {
    choices: { minutes: 'Minutes', startLevel: 'Start level', finishLevel: 'Finish level' },
    signs: {
      minutes: sign('<circle cx="12" cy="13" r="8.5"/><path d="M12 8v5l3 2M9 2h6"/>'),
      startLevel: sign('<path d="M5 22V3"/><path d="M5 4h14l-4 4.5 4 4.5H5z" fill="currentColor"/>'),
      finishLevel: sign('<path d="M4 22V3"/><path d="M5 3h15v12H5z" stroke-width="1.6"/><path fill="currentColor" stroke="none" d="M5 3h5v4H5zM15 3h5v4h-5zM10 7h5v4h-5zM5 11h5v4H5zM15 11h5v4h-5z"/>')
    },
    units: { minutes: '′' },
    track: ['startLevel', 'finishLevel'], // these two share one bar, from the start to the finish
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
