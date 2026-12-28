/* Yiayia. Everybody’s grandmother. Knits, feeds you, and never misses with the slipper.
 * Built like: the crate (square). The move is mv-... in src/styles/motion.css, under [data-move=yiayia]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, G = K.G, body = K.body, arm = K.arm, limb = K.limb, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'yiayia', name: 'Yiayia', group: 'other',
    color: '#7A3E8E', light: '#9E62B3', ink: WHITE, pattern: 'checks', // the card and the awning
    symbol: 'M1.5 15.5C1.5 11.5 5 10.2 8.5 10C11 6 16 4 19.5 7C23 10 23 14 22.5 16.5H1.5ZM11.5 10.6C13.5 8.4 16.5 7.8 18.6 9.4C16.5 11.4 13.6 11.8 11.5 10.6ZM1.5 18.5H22.5V21.5H1.5Z',
    figure: function (mood) {
      var f = '#7A3E8E', skin = '#FFD2A8', hair = '#C9D2D6', s = '';
      function slipper(x, y, rot) {
        return G(x, y, P('M-9 12C-13 0 -13 -18 0 -19C13 -18 13 0 9 12C6 19 -6 19 -9 12Z', '#E8655A', 3.4) +
          P('M-10.5 -2C-9 -14 9 -14 10.5 -2Q0 -7 -10.5 -2Z', '#FFDD55', 2.8) + C(0, -8, 3, WHITE, 2), rot);
      }
      s += body([[0, 0], [1, 0], [0, 1], [1, 1]], 22, 36, 37, f, '#9E62B3', '#5A2B6A');
      // face, hair and bun
      s += C(59, 12, 11, hair, 3.4) + L('M46 6L72 17', '#D9713F', 3) + L('M52 10q5 -5 11 -2', INK, 2);
      s += R(30, 27, 58, 45, skin, 3.4, 18);
      s += P('M29 44C24 20 44 17 59 19C76 17 94 22 89 44C86 33 76 29 66 33C62 27 54 27 50 33C42 29 32 33 29 44Z', hair, 3.4);
      var eo = { x: 59, y: 47, dx: 12, rx: 6, ry: 6.6 };
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      s += '<g fill="none" stroke="' + INK + '" stroke-width="2.6"><circle cx="47" cy="47" r="10"/><circle cx="71" cy="47" r="10"/><path d="M57 46q2 -3 4 0M37 45l-7 -3M81 45l7 -3"/></g>';
      s += cheeks(59, 60, 22) + mouth(59, 62, 16, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'smug');
      // apron with flowers
      s += P('M42 76H76L84 108H34Z', WHITE, 3) + L('M42 76L34 72M76 76L84 72', WHITE, 3.5);
      s += C(48, 87, 3, '#F78FC4') + C(66, 83, 3, '#F78FC4') + C(58, 98, 3, '#F78FC4') + C(73, 99, 3, '#F78FC4') + C(43, 101, 3, '#F78FC4');
      if (mood === 'idle') s += arm('M92 82Q112 76 107 50', 107, 50, skin) + limb(92, 82, 'r', slipper(105, 30, 24)) + arm('M24 82Q8 90 14 102', 14, 101, skin) + L('M84 10l8 -5M88 20l10 -2', INK, 2.8);
      else if (mood === 'happy') s += arm('M92 82Q116 68 108 40', 108, 40, skin) + limb(92, 82, 'r', slipper(108, 21, 8)) + arm('M26 82Q4 68 12 40', 12, 38, skin);
      else s += arm('M24 84Q10 94 14 104', 14, 103, skin) + arm('M94 84Q110 90 104 100', 104, 99, skin) + limb(94, 84, 'r', slipper(105, 95, 165)) + tear(80, 55);
      return s;
    }
  };
});
