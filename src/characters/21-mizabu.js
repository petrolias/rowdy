/* Mizabu. A cat who naps across two stairs, so everybody has to step over.
 * Built like: the zigzag (two on two). The move is mv-... in src/styles/08-motion.css, under [data-move=mizabu]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, C = K.C, body = K.body, arm = K.arm, limb = K.limb, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK;
  return {
    id: 'mizabu', name: 'Mizabu', group: 'brick',
    color: '#5B3F8F', light: '#8A6FBF', ink: K.WHITE, pattern: 'zigzag', // the card and the awning
    symbol: 'M12 11C16 11 20 16 18.5 19.5C17 23 14 20.5 12 20.5S7 23 5.5 19.5C4 16 8 11 12 11ZM1.5 11a2.5 3 0 1 0 5 0a2.5 3 0 1 0 -5 0ZM6 5.5a2.5 3 0 1 0 5 0a2.5 3 0 1 0 -5 0ZM13 5.5a2.5 3 0 1 0 5 0a2.5 3 0 1 0 -5 0ZM17.5 11a2.5 3 0 1 0 5 0a2.5 3 0 1 0 -5 0Z',
    figure: function (mood) {
      var f = '#F2994A', lt = '#FFC386', dk = '#C46A22', s = '';
      var tail = mood === 'sad' ? 'M104 90Q118 94 112 106' : mood === 'happy' ? 'M104 86Q120 66 108 42' : 'M104 86Q120 76 110 58';
      s += limb(104, 86, 'r', L(tail, INK, 12) + L(tail, f, 6));
      // ears
      s += P('M12 46L14 22L34 42Z', f, 3.6) + P('M74 46L72 22L52 42Z', f, 3.6) + P('M17 39L18 30L26 40Z', '#F0758F') + P('M69 39L68 30L60 40Z', '#F0758F');
      if (mood === 'happy') s += arm('M14 74Q-2 56 8 30', 9, 28, f);
      s += body([[0, 0], [1, 0], [1, 1], [2, 1]], 9, 42, 34, f, lt, dk);
      s += L('M37 44v7M43 44v9M49 44v7M86 78v7M95 78v7', dk, 3.6);
      var o = { x: 43, y: 63, dx: 12, rx: 7, ry: 8 };
      s += eyes(o, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      s += P('M40 72h6l-3 3.5Z', '#F0758F', 2) + cheeks(43, 75, 23) + L('M16 70L3 67M16 77L4 79M70 70L83 67M70 77L82 79', INK, 2);
      s += mouth(43, mood === 'sad' ? 81 : 80, 15, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'smug');
      if (mood === 'idle') s += arm('M18 84Q14 100 30 102', 31, 102, f) + arm('M76 92Q70 104 58 102', 57, 102, f);
      else if (mood === 'sad') s += arm('M18 82Q4 92 10 106', 10, 105, f) + tear(63, 68);
      return s;
    }
  };
});
