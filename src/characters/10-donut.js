/* Donut. Bitten, and still in a good mood. Rolls to work.
 * Built like: round. The move is mv-... in src/styles/motion.css, under [data-move=donut]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, arm = K.arm, eyes = K.eyes, cheeks = K.cheeks, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'donut', name: 'Donut', group: 'other',
    color: '#F28BB8', light: '#FFC0DA', ink: INK, pattern: 'hearts', // the card and the awning
    symbol: 'M12 2Q13.6 2 14.9 2.4Q14.6 6 17.6 6.4Q18 9.8 21.7 9.1Q22 10.5 22 12A10 10 0 1 1 12 2ZM8.3 12a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0 -7.4 0Z',
    figure: function (mood) {
      var dough = '#E8B06A', pink = '#F28BB8', s = '';
      if (mood === 'happy') s += arm('M22 66Q2 56 10 24', 10, 23, dough) + arm('M98 72Q120 64 112 34', 112, 33, dough);
      // feet
      s += E(42, 105, 13, 6.5, '#C9874A', 3.4) + E(78, 105, 13, 6.5, '#C9874A', 3.4);
      var ring = 'M36 12H76Q74 24 87 25Q87 38 104 38V80Q104 102 82 102H38Q16 102 16 80V34Q16 12 36 12Z';
      s += P(ring, dough, 4);
      s += P('M36 16H71Q71 27 83 29Q85 41 100 42V70Q94 80 88 71Q83 66 79 76Q73 88 66 78Q60 72 54 80Q47 92 40 80Q37 72 30 75Q20 80 20 66V34Q20 16 36 16Z', pink);
      s += L('M23 34Q23 19 37 18', '#FFC0DA', 4);
      // sprinkles
      var spr = [[31, 29, 30, '#3E7BF0'], [52, 21, -20, '#FFDD55'], [66, 24, 50, WHITE], [27, 49, -60, '#FFDD55'], [93, 50, 20, '#2F8F74'], [91, 66, -40, WHITE], [28, 66, 40, WHITE]];
      for (var i = 0; i < spr.length; i++) s += G(spr[i][0], spr[i][1], R(-5, -2.2, 10, 4.4, spr[i][3], 1.6, 2), spr[i][2]);
      var eo = { x: 57, y: 39, dx: 12, rx: 7.5, ry: 8.5 };
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      // the hole
      if (mood === 'sad') s += P('M42 74Q44 56 60 56T78 74Q60 66 42 74Z', INK, 3.4) + tear(82, 45);
      else if (mood === 'happy') s += P('M36 54H84Q82 82 60 82T36 54Z', INK, 3.4) + R(47, 55.5, 11, 8, WHITE, 0, 2) + R(62, 55.5, 11, 8, WHITE, 0, 2) + E(60, 75, 11, 5, '#F0758F');
      else s += E(60, 65, 17, 12.5, INK, 3.4) + R(50, 53.5, 9, 7, WHITE, 0, 2) + E(64, 72, 9, 4, '#F0758F');
      s += cheeks(60, 55, 33);
      // crumbs from the bite
      s += C(91, 15, 3.6, dough, 2.2) + C(102, 24, 2.6, dough, 2) + C(83, 6, 2, dough, 1.8);
      if (mood === 'idle') s += arm('M20 72Q6 80 12 92', 12, 92, dough) + arm('M100 72Q116 76 110 90', 110, 90, dough);
      if (mood === 'sad') s += arm('M20 74Q8 86 10 100', 10, 100, dough) + arm('M100 74Q112 86 110 100', 110, 100, dough);
      return s;
    }
  };
});
