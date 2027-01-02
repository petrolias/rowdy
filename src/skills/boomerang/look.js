/* Boomerang on the screen: its icon, its picture, its sound and the flight back. */
(function () {
  'use strict';
  var Looks = globalThis.RowdyLooks, D = Looks.pen;

  Looks.add('skill', 'boomerang', {
    line: 'The next skill sent at you flies back.',
    icon: [['M19.8 8.2A9.3 9.3 0 1 0 21 15.6', null, 2.3],
      ['M22.8 5.4L21.4 11.4L16.6 8.4Z', D.INK, 1.4],
      ['M6.6 15.4L10.4 8.8Q12 6.8 13.6 8.8L17.8 15.4Q18.4 17.8 16.2 17.8L11.8 13.6L9 16.8Q7.2 18.2 6.2 16.6Z', '#F2882E', 1.6]],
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
