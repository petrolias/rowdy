/* Famimu. A little dinosaur, still wearing the eggshell. Tiptoes, and the plates rattle anyway.
 * Built like: one round body. The move is mv-... in src/styles/08-motion.css, under [data-move=famimu]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, C = K.C, E = K.E, G = K.G, arm = K.arm, limb = K.limb, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'famimu', name: 'Famimu', group: 'other',
    color: '#F2735A', light: '#FFA48F', ink: INK, pattern: 'rings', // the card and the awning
    symbol: 'M12 1.5C17 1.5 21 9 21 14A9 8.5 0 0 1 3 14C3 9 7 1.5 12 1.5ZM4.5 12L8 15L10.5 11.5L13.5 15L16 11.5L19.5 14L19.3 12L16 9.5L13.5 13L10.5 9.5L8 13L4.8 10.5Z',
    figure: function (mood) {
      var f = '#62B84E', belly = '#D9F09A', dk = '#3F8A38', spike = '#FFC928', s = '', k;
      var tail = mood === 'sad' ? 'M88 90Q108 94 110 106' : mood === 'happy' ? 'M88 90Q116 86 110 58' : 'M88 92Q114 98 110 76';
      s += limb(88, 90, 'r', L(tail, INK, 18) + L(tail, f, 11));
      // plates down the back
      var plates = [[84, 30, 35], [95, 50, 70], [97, 70, 95]];
      for (k = 0; k < 3; k++) s += G(plates[k][0], plates[k][1], P('M-9 5L0 -11L9 5Z', spike, 3.2), plates[k][2]);
      if (mood === 'happy') s += arm('M32 76Q10 66 12 40', 12, 38, f) + arm('M88 76Q108 66 106 40', 106, 38, f);
      // feet, then one round body
      s += E(40, 106, 14, 7, f, 3.4) + E(80, 106, 14, 7, f, 3.4);
      s += P('M60 15C88 15 98 38 96 66C94 94 82 108 60 108C38 108 26 94 24 66C22 38 32 15 60 15Z', f, 4);
      s += E(60, 89, 21, 15, belly, 2.8) + L('M46 85h28M46 93h28', dk, 2.4);
      s += L('M32 46Q36 26 50 21', '#8FD873', 4);
      // the eggshell
      s += G(60, 17, P('M-20 4C-19 -12 -10 -17 0 -17S19 -12 20 4L13 -1L7 6L0 -1L-7 6L-13 -1Z', WHITE, 3.2), mood === 'happy' ? -12 : mood === 'sad' ? 12 : 4);
      s += eyes({ x: 60, y: 42, dx: 12, rx: 7.5, ry: 9 }, mood === 'sad' ? 'sad' : 'open') + cheeks(60, 58, 25) + C(55, 57, 1.6, INK) + C(65, 57, 1.6, INK);
      s += mouth(60, mood === 'sad' ? 67 : 64, 22, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'grin');
      if (mood === 'idle') s += arm('M32 78Q16 82 18 68', 18, 66, f) + arm('M88 78Q98 90 84 92', 83, 92, f);
      else if (mood === 'sad') s += arm('M32 80Q16 88 18 102', 18, 101, f) + arm('M88 80Q102 88 100 100', 100, 99, f) + tear(82, 48);
      return s;
    }
  };
});
