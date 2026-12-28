/* Lola. Sees over every wall, and rings somebody about it.
 * Built like: the broom (five). The move is mv-... in src/styles/motion.css, under [data-move=lola]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, body = K.body, arm = K.arm, limb = K.limb, eyes = K.eyes, mouth = K.mouth, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'lola', name: 'Lola', group: 'brick',
    color: '#4A4E9E', light: '#8C92DC', ink: WHITE, pattern: 'stripes', // the card and the awning
    symbol: 'M1 6.5H23V9.5H22.2Q22 17.5 16.7 17.5Q12.6 17.5 12.4 10.8H11.6Q11.4 17.5 7.3 17.5Q2 17.5 1.8 9.5H1Z',
    figure: function (mood) {
      var f = '#B9A3F2', lt = '#E2D8FD', dk = '#8A72CF', s = '', k;
      var shades = function (x, y, rot) { return G(x, y, P('M-17 -5H17V0Q15 9 8.5 9Q2.5 9 1.5 0H-1.5Q-2.5 9 -8.5 9Q-15 9 -17 0Z', '#22262B', 2.4) + L('M-12 -1l3 4M5 -1l3 4', WHITE, 2), rot); };
      var phone = function (x, y, rot) { return G(x, y, R(-6, -10.5, 12, 21, '#33393C', 2.8, 3) + R(-3.5, -7, 7, 11, '#8FE3EA', 0, 1), rot); };
      s += P(mood === 'sad' ? 'M78 18Q92 18 94 30Q82 30 74 24Z' : 'M78 18Q86 10 83 0Q72 4 71 16Z', f, 3.4) + P(mood === 'sad' ? 'M58 18Q44 18 42 30Q54 30 62 24Z' : 'M64 16Q64 4 53 0Q50 10 58 18Z', f, 3.4);
      s += C(28, 92, 7.5, lt, 3.2);
      if (mood === 'happy') s += arm('M78 80Q106 78 104 48', 104, 46, f) + arm('M60 80Q30 78 28 50', 28, 49, f) + limb(60, 80, 'l', phone(25, 36, -14));
      s += body([[1, 0], [1, 1], [1, 2], [1, 3], [0, 3]], 31, 14, 25, f, lt, dk);
      // wool on top and on the back
      for (k = 0; k < 3; k++) s += C(77 - k * 8.5, 14 - (k === 1 ? 2.5 : 0), 5.6, lt, 2.8);
      for (k = 0; k < 3; k++) s += C(51 - k * 8, 90, 5, lt, 2.6);
      s += R(67, 107, 5, 8, dk) + R(41, 107, 5, 8, dk);
      s += E(73, 45, 12, 8, lt, 3) + L('M78 43v1M72.5 42.5v1', INK, 3);
      var o = { x: 68, y: 28, dx: 6.8, rx: 5.8, ry: 6.8, lx: 1 };
      if (mood === 'idle') s += eyes(o, 'open') + shades(68, 21, 5) + mouth(73, 48.5, 11, 'smug');
      else if (mood === 'happy') s += shades(68, 15, 0) + eyes(o, 'joy') + mouth(73, 46, 11, 'joy');
      else s += eyes(o, 'sad') + mouth(73, 47, 10, 'sad') + tear(54, 35) + shades(64, 14, -24);
      s += R(52, 59, 33, 11, '#F27A2A', 3.2, 5) + P('M62 68l-10 3l3 17l10 -2Z', '#F27A2A', 3.2) + C(77, 64.5, 1.7, WHITE) + C(69, 64.5, 1.7, WHITE) + C(61, 64.5, 1.7, WHITE) + C(58, 78, 1.7, WHITE);
      if (mood === 'idle') s += arm('M60 82Q32 86 36 62', 36, 61, f) + limb(60, 82, 'l', phone(34, 49, -16)) + arm('M78 84Q96 90 92 102', 92, 101, f);
      else if (mood === 'sad') s += arm('M78 82Q96 90 94 104', 94, 103, f) + arm('M60 82Q40 80 20 100', 20, 99, f) + limb(60, 82, 'l', phone(14, 106, -74));
      return s;
    }
  };
});
