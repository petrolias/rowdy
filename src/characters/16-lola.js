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
      s += P(mood === 'sad' ? 'M42 18Q28 18 26 30Q38 30 46 24Z' : 'M42 18Q34 10 37 0Q48 4 49 16Z', f, 3.4) + P(mood === 'sad' ? 'M62 18Q76 18 78 30Q66 30 58 24Z' : 'M56 16Q56 4 67 0Q70 10 62 18Z', f, 3.4);
      s += C(92, 92, 7.5, lt, 3.2);
      if (mood === 'happy') s += arm('M42 80Q14 78 16 48', 16, 46, f) + arm('M60 80Q90 78 92 50', 92, 49, f) + limb(60, 80, 'r', phone(95, 36, 14));
      s += body([[0, 0], [0, 1], [0, 2], [0, 3], [1, 3]], 39, 14, 25, f, lt, dk);
      // wool on top and on the back
      for (k = 0; k < 3; k++) s += C(43 + k * 8.5, 14 - (k === 1 ? 2.5 : 0), 5.6, lt, 2.8);
      for (k = 0; k < 3; k++) s += C(69 + k * 8, 90, 5, lt, 2.6);
      s += R(48, 107, 5, 8, dk) + R(74, 107, 5, 8, dk);
      s += E(47, 45, 12, 8, lt, 3) + L('M42 43v1M47.5 42.5v1', INK, 3);
      var o = { x: 52, y: 28, dx: 6.8, rx: 5.8, ry: 6.8, lx: -1 };
      if (mood === 'idle') s += eyes(o, 'open') + shades(52, 21, -5) + mouth(47, 48.5, 11, 'smug');
      else if (mood === 'happy') s += shades(52, 15, 0) + eyes(o, 'joy') + mouth(47, 46, 11, 'joy');
      else s += eyes(o, 'sad') + mouth(47, 47, 10, 'sad') + tear(66, 35) + shades(56, 14, 24);
      s += R(35, 59, 33, 11, '#F27A2A', 3.2, 5) + P('M58 68l10 3l-3 17l-10 -2Z', '#F27A2A', 3.2) + C(43, 64.5, 1.7, WHITE) + C(51, 64.5, 1.7, WHITE) + C(59, 64.5, 1.7, WHITE) + C(62, 78, 1.7, WHITE);
      if (mood === 'idle') s += arm('M60 82Q88 86 84 62', 84, 61, f) + limb(60, 82, 'r', phone(86, 49, 16)) + arm('M42 84Q24 90 28 102', 28, 101, f);
      else if (mood === 'sad') s += arm('M42 82Q24 90 26 104', 26, 103, f) + arm('M60 82Q80 80 100 100', 100, 99, f) + limb(60, 82, 'r', phone(106, 106, 74));
      return s;
    }
  };
});
