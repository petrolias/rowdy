/* Boomerang on the screen: its icon, its picture, its sound and the flight back. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  Looks.add('skill', 'boomerang', {
    line: 'The next skill sent at you flies back.',
    icon: [['M2.500 15.500L9.500 4Q12 1 15.500 3.500L21.800 11.500Q23 14.500 20.500 15.500Q18.500 16.500 16.800 14.500L12.500 9L7.500 18Q6 20.500 3.500 19.500Q1.500 18.500 2.500 15.500Z', '#F2882E', 1.9],
      ['M5 15L11.500 5Q12.800 4 14 5L19.500 12', 'none:#FFE3B3', 1.700], ['M4 13.500L9.500 16.500M20.800 11L16.500 14.500', null, 1.500],
      ['M9.500 21.500Q16 22 21 18.500', null, 1.700]],
    picture: function (H) {
      var moving = H.moving, line_ = H.line_, brick = H.brick, id = H.brickIds, INK = D.INK;
      var wood = '<path d="M54 54Q50 50 53 45L73 21Q79 15 86 20L108 40Q112 46 107 50Q102 53 97 49L80 34L65 55Q60 61 54 54Z" fill="#F2882E" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        line_('M58 47L77 25Q80 23 83 25L101 41', '#FFE3B3', 3) + line_('M57 42l11 9M103 39l-9 11', INK, 2.5);
      return H.street('#A9DDC2', '#90CDAE') + H.house(52, 18, 56, 61, '#7A4FC2') + brick(id[0], 56, 79, 8, true) + brick(id[3], 88, 79, 8, true) +
        moving('back', wood + line_('M48 34q3-13 15-19M72 62q16 3 28-6', INK, 2.5)) +
        H.doll(0, 2, 40, 50, 'happy') + H.doll(1, 110, 40, 50, 'sad');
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
