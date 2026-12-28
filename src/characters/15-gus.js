/* Gus. The sofa itself. Has not got up since the football.
 * Built like: the sofa (five). The move is mv-... in src/styles/motion.css, under [data-move=gus]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, G = K.G, body = K.body, arm = K.arm, limb = K.limb, eyes = K.eyes, mouth = K.mouth, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'gus', name: 'Gus', group: 'brick',
    color: '#C9B458', light: '#E8DA97', ink: INK, pattern: 'checks', // the card and the awning
    symbol: 'M4.5 10V7Q4.5 4 7.5 4H16.5Q19.5 4 19.5 7V10H20Q23 10 23 13V19H20.5V21.5H17.5V19H6.5V21.5H3.5V19H1V13Q1 10 4 10ZM7 8.5V14H17V8.5Q17 6.5 15 6.5H9Q7 6.5 7 8.5Z',
    figure: function (mood) {
      var f = '#9C3B57', lt = '#CE7189', dk = '#6B2138', s = '';
      var corn = function (x, y, r) { return C(x, y, r, '#FFF6DC', 2.6) + C(x - r * 0.3, y - r * 0.2, r * 0.25, '#F2C94C'); };
      var bucket = function (x, y, rot) {
        return G(x, y, corn(-8, -13, 6) + corn(8, -13, 6) + corn(0, -17, 7) + P('M-14 -10H14L10 17H-10Z', WHITE, 3.2) + P('M-8 -8.5H-2L-2 15.5H-6ZM5 -8.5H11L8 15.5H4Z', '#D93A2B'), rot);
      };
      s += R(15, 106, 14, 8, dk, 3, 3) + R(91, 106, 14, 8, dk, 3, 3);
      if (mood === 'happy') s += arm('M14 74Q-4 54 9 24', 10, 23, f);
      if (mood !== 'sad') s += bucket(95, 58, 6);
      s += body([[0, 0], [1, 0], [0, 1], [1, 1], [2, 1]], 9, 40, 34, f, lt, dk);
      // a button and a patch, like any old sofa
      s += R(20, 88, 14, 13, '#E8B04A', 2.6, 2) + L('M22 92h3M29 97h3M23 98h2', INK, 1.8);
      var o = { x: 43, y: 58, dx: 10.5, rx: 8, ry: 8.8, lid: lt };
      if (mood === 'idle') s += eyes(o, 'smug') + mouth(44, 74, 20, 'smug', WHITE) + L('M34 82l2 3M42 84l1 3M51 82l1 3', dk, 2.2) + arm('M76 88Q92 104 98 88', 98, 86, f) +
        limb(76, 88, 'r', G(100, 78, R(-4, -9, 8, 17, '#33393C', 2.6, 2) + C(0, -5, 1.6, '#D93A2B') + C(0, 0, 1.3, WHITE), 18));
      else if (mood === 'happy') s += eyes(o, 'joy') + mouth(44, 70, 22, 'joy') + corn(74, 22, 5) + corn(92, 12, 6) + corn(110, 24, 5) + arm('M78 86Q104 98 110 80', 110, 79, f);
      else s += eyes(o, 'sad') + mouth(44, 74, 20, 'sad', WHITE) + tear(63, 66) + arm('M14 76Q0 88 8 100', 8, 99, f) + bucket(97, 59, 128) + corn(82, 70, 4.5) + corn(110, 71, 4.5);
      return s;
    }
  };
});
