/* Robo. Was built to do the dishes. Keeps score of everything, twice.
 * Built like: a stack of its own. The move is mv-... in src/styles/motion.css, under [data-move=robo]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, G = K.G, body = K.body, arm = K.arm, limb = K.limb, eyes = K.eyes, mouth = K.mouth, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'robo', name: 'Robo', group: 'other',
    color: '#8FA3AD', light: '#B9C8CF', ink: INK, pattern: 'bricks', // the card and the awning
    symbol: 'M10.5 6.2V4.6A2.4 2.4 0 1 1 13.5 4.6V6.2H20V10H22.5V17H20V22H4V17H1.5V10H4V6.2ZM7 10V14H10.5V10ZM13.5 10V14H17V10ZM7.5 17V19.5H16.5V17Z',
    figure: function (mood) {
      var f = '#8FA3AD', lt = '#C3D1D7', dk = '#66808C', s = '';
      function spanner(x, y, rot) {
        return G(x, y, R(-4, -6, 8, 30, lt, 3, 3) + P('M-10 -18Q-14 -6 -4 -3H4Q14 -6 10 -18L5 -15V-9H-5V-15Z', lt, 3), rot);
      }
      // antenna
      var tip = mood === 'sad' ? 'M60 18Q62 6 74 10' : 'M60 18V6';
      s += L(tip, INK, 4) + C(mood === 'sad' ? 76 : 60, mood === 'sad' ? 12 : 7, 6, mood === 'happy' ? '#FFDD55' : '#E8473A', 3);
      s += R(11, 36, 12, 18, dk, 3.4, 3) + R(97, 36, 12, 18, dk, 3.4, 3);
      s += body([[0, 0], [1, 0], [2, 0]], 18, 18, 28, f, lt, dk);
      s += body([[0, 0], [1, 0]], 32, 52, 28, f, lt, dk);
      s += body([[0, 0]], 30, 86, 24, dk, f, '#4A616C') + body([[0, 0]], 66, 86, 24, dk, f, '#4A616C');
      // screen face
      s += R(25, 23, 70, 36, '#D6FBF4', 3.2, 6);
      var eo = { x: 60, y: 35, dx: 16, rx: 7, ry: 7.5, line: INK };
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      if (mood === 'idle') s += R(46, 47, 28, 8, WHITE, 2.4, 2) + L('M53 47v8M60 47v8M67 47v8', INK, 2);
      else s += mouth(60, mood === 'happy' ? 48 : 49, 18, mood === 'happy' ? 'joy' : 'sad');
      // chest panel
      s += R(42, 64, 36, 20, WHITE, 2.8, 3) + C(52, 74, 5.5, lt, 2.4) + L(mood === 'sad' ? 'M52 74l-4 3' : 'M52 74l4 -3', '#D93A2B', 2.4) +
        C(65, 70, 3, '#E8473A', 1.8) + C(72, 70, 3, '#FFDD55', 1.8) + R(62, 76, 13, 4, '#2F8F74', 1.6);
      if (mood === 'idle') s += arm('M34 68Q14 72 14 94', 14, 95, lt) + arm('M86 68Q106 74 106 56', 106, 56, lt) + limb(86, 68, 'r', spanner(107, 40, 18));
      else if (mood === 'happy') s += arm('M34 68Q4 62 10 26', 10, 25, lt) + arm('M86 68Q114 66 108 42', 108, 42, lt) + limb(86, 68, 'r', spanner(108, 25, 30)) + L('M38 8l-6 -5M84 8l6 -5', INK, 3);
      else s += arm('M34 68Q18 80 18 100', 18, 100, lt) + arm('M86 68Q102 80 101 100', 101, 100, lt) + limb(86, 68, 'r', spanner(110, 100, 112)) + P('M98 70q8 10 4 14q-4 4 -8 0q-3 -4 4 -14Z', '#33393C', 2);
      return s;
    }
  };
});
