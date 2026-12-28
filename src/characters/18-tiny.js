/* Tiny. The heaviest wrestler in town, and the shyest.
 * Built like: the clunker (plus). The move is mv-... in src/styles/motion.css, under [data-move=tiny]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, G = K.G, body = K.body, arm = K.arm, limb = K.limb, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'tiny', name: 'Tiny', group: 'other',
    color: '#5FB0E5', light: '#ACDCF8', ink: INK, pattern: 'stars', // the card and the awning
    symbol: 'M3.5 6H7.5V10.5H16.5V6H20.5V8.5H23V15.5H20.5V18H16.5V13.5H7.5V18H3.5V15.5H1V8.5H3.5Z',
    figure: function (mood) {
      var f = '#31478A', lt = '#6480CC', dk = '#1B2A59', gold = '#FFC928', s = '', k;
      var daisy = function (x, y, rot, droop) {
        var p = '', cx = droop ? 9 : 0, cy = droop ? -11 : -22;
        for (var a = 0; a < 6; a++) p += C(cx + 5.4 * Math.cos(a * 1.0472), cy + 5.4 * Math.sin(a * 1.0472), 3.7, WHITE, 2);
        return G(x, y, L(droop ? 'M0 4Q0 -20 9 -14' : 'M0 4Q-2 -8 0 -18', INK, 5.6) + L(droop ? 'M0 4Q0 -20 9 -14' : 'M0 4Q-2 -8 0 -18', '#67B05F', 2.6) + p + C(cx, cy, 3.7, gold, 1.8), rot);
      };
      if (mood === 'happy') s += arm('M16 58Q-4 40 10 16', 11, 15, f) + limb(104, 58, 'r', daisy(110, 14, 10)) + arm('M104 58Q124 42 110 18', 109, 17, f);
      s += body([[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], 9, 12, 34, f, lt, dk);
      // the mask, laced at the top
      s += P('M42 17Q54 14 60 24Q66 14 78 17Q80 38 66 38Q61 37 60 33Q59 37 54 38Q40 38 42 17Z', gold, 2.6);
      s += L('M56 13l8 4M64 13l-8 4', WHITE, 2.2);
      var o = { x: 60, y: 27, dx: 8, rx: 5.6, ry: 6.4, line: WHITE };
      s += eyes(o, mood === 'happy' ? 'open' : mood === 'sad' ? 'sad' : 'open');
      if (mood === 'idle') s += mouth(60, 40, 11, '', WHITE) + cheeks(60, 40, 12);
      else if (mood === 'happy') s += mouth(60, 38, 13, 'joy') + cheeks(60, 40, 13.5);
      else s += mouth(60, 38, 11, 'sad', WHITE) + tear(80, 34);
      s += L('M30 58q6 5 12 0M78 58q6 5 12 0', dk, 3);
      s += R(42, 82, 36, 9, gold, 2.8, 2) + C(60, 86.5, 7.5, '#D93A2B', 2.8) + G(60, 86.5, P('M0 -4.5L1.4 -1.4H4.5L2 .800L3 4L0 2.2L-3 4L-2 .800L-4.5 -1.4H-1.4Z', WHITE), 0);
      for (k = 0; k < 2; k++) s += R(45 + k * 17, 106, 13, 8, '#D93A2B', 2.8, 3);
      if (mood === 'idle') s += arm('M18 74Q12 100 34 92', 35, 91, f) + limb(102, 74, 'r', daisy(86, 88, 8)) + arm('M102 74Q108 100 87 92', 86, 91, f);
      else if (mood === 'sad') s += arm('M18 74Q8 92 14 106', 14, 105, f) + limb(102, 74, 'r', daisy(105, 100, 14, true)) + arm('M102 74Q112 92 106 104', 105, 103, f);
      return s;
    }
  };
});
