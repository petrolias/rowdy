/* Boomerang on the screen: its icon, its picture, its sound and the flight back. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  Looks.add('skill', 'boomerang', {
    line: 'The next skill sent at you flies back.',
    icon: [['M2.6 13.8Q6.8 4.6 15.2 2.7Q20.4 3.6 20.9 9.8Q21.1 15.8 19.4 21.2L15.1 20.3Q15.7 13.2 13.4 9.6Q9 10 6.1 16Z', '#F2882E', 1.9],
      ['M6.3 12.9Q10.8 6.9 17.7 8.6Q18.5 13 17.9 18.7', 'none:#FFE3B3', 1.6],
      ['M5.2 11.8L7.8 14.6M15.4 17.5L19.7 18', null, 1.5],
      ['M1.8 18.6Q4 20.6 7 20.9M10 22.4Q13.5 23.1 16.5 22.3', null, 1.6]],
    picture: function (H) {
      var doll = H.doll, moving = H.moving, INK = D.INK, stack = H.stack;
      return stack + doll(1, 112, 44, 46, 'sad') + moving('back', '<path d="M66 38q20 -26 40 0l-9 5q-11 -13 -22 0z" fill="#F2882E" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>');
    },
    sounds: {
      boomerang: function (S) {
        S.tone({ type: 'triangle', f: 330, to: 880, dur: 0.22, gain: 0.45 });
        S.tone({ type: 'triangle', f: 880, to: 330, at: 0.22, dur: 0.22, gain: 0.45 });
      }
    },
    spin: true,
    event: function (ev, a) { // there and back again
      a.Sound.play('boomerang');
      a.fly(ev.p, ev.to, 'skill', 1, 'boomerang', a.now);
      a.say(a.who(ev.p) + ' sent it back!');
      a.cheer(ev.p);
    }
  });
})();
