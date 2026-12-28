/* Cut time on the screen: the clock over each window, the seconds taken and the ticking. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  function fmtClock(ticks) {
    if (ticks < 600) return (Math.floor(ticks / 6) / 10).toFixed(1);
    var s = Math.ceil(ticks / 60);
    return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60);
  }

  Looks.add('mechanic', 'cutTime', {
    events: {
      'attack:time': function (ev, a) {
        a.Sound.play('steal');
        a.fly(ev.to, ev.p, 'steal', 1, undefined, a.now);
        a.loss(ev.to, 'clock', 'alarm', '\u2212' + Math.round(ev.amount / 60));
        a.say(a.who(ev.p) + ' stole ' + Math.round(ev.amount / 60) + ' seconds from ' + a.who(ev.to) + '.');
      }
    },
    sounds: {
      steal: function (S) {
        S.tone({ type: 'triangle', f: 988, to: 1319, dur: 0.08, gain: 0.45 });
        S.tone({ type: 'triangle', f: 988, to: 1319, at: 0.1, dur: 0.08, gain: 0.45 });
      }
    },
    // the flying alarm clock, in a 40 unit box centred on 0,0
    flights: {
      steal: function (g, h) {
        h.inkShape(g, 'M-17 -7Q-19 -20 -6 -17Z', '#FFDD55', 2.6);
        h.inkShape(g, 'M17 -7Q19 -20 6 -17Z', '#FFDD55', 2.6);
        g.strokeStyle = D.INK; g.lineWidth = 4; g.lineCap = 'round';
        g.stroke(new Path2D('M-9 13L-13 18M9 13L13 18'));
        h.inkShape(g, D.circ(0, 0, 16), h.who.color, 3);
        h.inkShape(g, D.circ(0, 0, 11), D.WHITE, 2.2);
        g.lineWidth = 2.8;
        g.stroke(new Path2D('M0 -7V0L6 3'));
      }
    },
    awning: function (mod, a) { mod.clock = a.el('div', 'clock', mod.awning); },
    over: function (mod, player, a) {
      if (!mod.clock || player.clock === null) return;
      var text = fmtClock(Math.max(0, player.clock));
      if (mod.cache.clock !== text) { mod.cache.clock = text; mod.clock.textContent = text; a.setClass(mod.clock, 'low', player.clock < 600); }
    },
    tick: function (match, a) {
      if (match.tick % 60 === 0 && match.players.some(function (pl) { return pl.alive && pl.clock < 600; })) a.Sound.play('tick');
    }
  });
})();
