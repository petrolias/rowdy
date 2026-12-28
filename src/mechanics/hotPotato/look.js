/* Hot potato on the screen: the potato over a window, its flight, its boom and the ticking. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  Looks.add('mechanic', 'hotPotato', {
    events: {
      'attack:potato': function (ev, a) {
        a.Sound.play('throw');
        a.fly(ev.p, ev.to, 'bomb', 1, undefined, a.now);
        a.say(a.who(ev.to) + ' has the potato.');
      },
      bombNew: function (ev, a) { a.Sound.play('prank'); a.say(a.who(ev.p) + ' has the potato.'); },
      boom: function (ev, a) {
        if (ev.rows) a.loss(ev.p, 'bomb', 'fuse', '+' + ev.rows);
        a.Sound.play('boom');
        a.say('Boom! ' + a.who(ev.p) + ' gets ' + ev.rows + ' rows.');
      }
    },
    sounds: {
      prank: function (S) { S.notes('square', [330, 262], 0.09, 0.25, 1200); },
      boom: function (S) {
        S.tone({ type: 'sine', f: 90, to: 30, dur: 0.45, gain: 1 });
        S.noise({ filter: 'lowpass', f: 600, dur: 0.3, gain: 0.7 });
      }
    },
    // the flying potato, in a 40 unit box centred on 0,0
    flights: {
      bomb: function (g, h) {
        var k;
        h.inkShape(g, 'M-19 4C-21 -9 -10 -14 0 -12C7 -10 11 -15 18 -8C24 0 20 14 10 15C2 17 -3 13 -9 15C-16 16 -18 12 -19 4Z', '#C68A4A', 3.4);
        var eyes = [-6, 6];
        for (k = 0; k < 2; k++) {
          h.inkShape(g, D.circ(eyes[k], 0, 4.6), D.WHITE, 1.8);
          h.inkShape(g, D.circ(eyes[k], 1.4, 2), D.INK, 0);
        }
        g.strokeStyle = D.INK; g.lineWidth = 2.4; g.lineCap = 'round';
        g.stroke(new Path2D('M-4 9Q0 6 4 9M6 -12Q7 -20 14 -20'));
        h.inkShape(g, 'M18 -28L20 -23L26 -23.5L22 -19.5L24 -14L19 -17L14 -15L15.5 -20L12 -24L17 -23.5Z', '#FFDD55', 2);
      }
    },
    // what hangs over the window of whoever holds it, instead of the rows on the way
    coming: function (match, p, a) {
      var bomb = match.bomb;
      if (!bomb || !bomb.live || bomb.holder !== p || a.inFlight(p, 'bomb')) return null;
      var seconds = Math.ceil(bomb.fuse / 60);
      return {
        key: 'b' + seconds,
        draw: function (parent) {
          var potato = a.el('span', 'potato', parent);
          a.svg(potato, a.Art.icon('fuse', 24));
          a.el('b', '', potato, String(seconds));
          a.hoverText(parent, 'You have the potato');
        }
      };
    },
    tick: function (match, a) {
      var bomb = match.bomb;
      if (bomb && bomb.live && bomb.fuse <= 300 && bomb.fuse > 0 && bomb.fuse % 60 === 0) a.Sound.play('tick');
    }
  });
})();
