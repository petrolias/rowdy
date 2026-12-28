/* Poopy. A very happy little pile who smells of nothing but strawberries, or so it says.
 * Built like: three soft floors and a curl on top. Its moves are in src/ui/page/31-pick-neighbour.js. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, C = K.C, E = K.E, arm = K.arm, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'poop', name: 'Poopy', group: 'other',
    color: '#7FCBF2', light: '#BDE6FB', ink: INK, pattern: 'stars', // the card and the awning
    symbol: 'M13 2Q18 5 16 8.5Q21 9 19.5 14Q24 16 21 21H3Q0 16 4.5 14Q3 9 8 8.5Q8 5 13 2Z',
    figure: function (mood) {
      var f = '#A8673A', hi = '#C98A55', s = '';
      if (mood === 'happy') s += arm('M22 90Q4 74 12 42', 12, 40, f) + arm('M98 90Q116 74 108 42', 108, 40, f);
      s += P('M20 80Q2 84 6 98Q8 110 26 110H94Q112 110 114 98Q118 84 100 80Z', f, 4); // the bottom floor
      s += P('M30 56Q14 60 17 72Q18 84 34 84H86Q102 84 103 72Q106 60 90 56Z', f, 4);
      s += P('M42 58Q28 56 30 44Q32 34 46 34Q42 22 56 18Q70 14 68 4Q84 12 78 30Q94 32 92 46Q90 58 76 58Z', f, 4);
      s += L('M38 44Q40 38 48 39M27 70Q29 64 38 64M16 94Q19 88 28 88', hi, 4);
      if (mood === 'happy') s += eyes({ x: 60, y: 58, ly: -0.5 }, 'open') + mouth(60, 78, 22, 'joy') + cheeks(60, 74, 27);
      else if (mood === 'sad') s += eyes({ x: 60, y: 59 }, 'sad') + mouth(60, 81, 18, 'sad') + tear(80, 66);
      else s += eyes({ x: 60, y: 58, lx: 2 }, 'open') + mouth(60, 77, 20, 'grin') + cheeks(60, 73, 27);
      // a friendly fly
      s += E(100, 20, 5, 4, WHITE, 2) + E(108, 20, 5, 4, WHITE, 2) + C(104, 25, 4.5, INK) + L('M96 34q-6 4 -10 2', INK, 1.8);
      if (mood === 'idle') s += arm('M20 94Q6 90 10 70', 10, 68, f) + arm('M100 94Q114 98 110 106', 110, 104, f);
      if (mood === 'sad') s += arm('M22 94Q10 98 10 104', 10, 104, f) + arm('M98 94Q110 98 110 104', 110, 104, f);
      return s;
    }
  };
});
