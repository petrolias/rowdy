/* Bruno. A sausage dog with mustard on his back. Always running, always late.
 * Built like: the mat (three in a row). The move is mv-... in src/styles/motion.css, under [data-move=bruno]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, body = K.body, limb = K.limb, eyes = K.eyes, mouth = K.mouth, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'bruno', name: 'Bruno', group: 'brick',
    color: '#1F7472', light: '#63B5B0', ink: WHITE, pattern: 'waves', // the card and the awning
    symbol: 'M7 9.5H17A3.3 3.3 0 1 1 20.5 12A3.3 3.3 0 1 1 17 14.5H7A3.3 3.3 0 1 1 3.5 12A3.3 3.3 0 1 1 7 9.5Z',
    figure: function (mood) {
      var f = '#C27A3E', dk = '#8A5023', s = '', x;
      var tail = mood === 'sad' ? 'M14 66Q2 76 6 94' : mood === 'happy' ? 'M14 60Q-2 46 10 28' : 'M14 60Q2 52 5 38';
      s += limb(14, 62, 'l', L(tail, INK, 12) + L(tail, f, 6));
      for (x = 0; x < 4; x++) s += R([15, 32, 78, 95][x], 78, 12, 33, x % 2 ? f : dk, 3.2, 5);
      s += body([[0, 0], [1, 0], [2, 0]], 9, 50, 34, f, '#E3A56B', dk);
      s += L('M17 60q4.5 -8 9 0t9 0t9 0t9 0', '#FFC928', 4.6);
      s += E(111, 66, 6.5, 5.5, INK) + C(109, 64, 1.6, WHITE);
      var o = { x: 92, y: 62, dx: 7.6, rx: 6.2, ry: 7.4, lx: 1.6 };
      if (mood === 'idle') s += eyes(o, 'open') + mouth(95, 75, 14, 'grin') + P('M96 79q7 -1 7 6q0 6 -4 6t-5 -6Z', '#F0758F', 2.2);
      else if (mood === 'happy') s += eyes(o, 'joy') + mouth(95, 71, 15, 'joy');
      else s += eyes(o, 'sad') + mouth(96, 75, 14, 'sad') + tear(82, 72);
      // the ear is the other limb
      s += limb(73, 50, 'r', P(mood === 'happy' ? 'M80 54Q72 38 58 34Q50 36 54 46Q62 58 72 62Z' : 'M80 52Q64 48 60 64Q58 82 67 83Q78 80 81 62Z', dk, 3.4));
      return s;
    }
  };
});
