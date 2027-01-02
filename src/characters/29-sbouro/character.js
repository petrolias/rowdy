/* Sbouro. A hamster in a racing helmet, very fast and always in the same place.
 * Built like: one round body. Its move is in move.css, next to this file. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, C = K.C, E = K.E, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'sbouro', name: 'Sbouro', group: 'other',
    color: '#2E9E8F', light: '#8FD9CC', ink: INK, pattern: 'chevrons',
    symbol: 'M2 6H14V9H2ZM6 11H22V14H6ZM2 16H14V19H2Z',
    figure: function (mood) {
      var f = '#F2A65A', pink = '#F78FC4';
      var s = C(30, 47, 11, f, 3.5) + C(90, 47, 11, f, 3.5) + C(30, 47, 5, pink) + C(90, 47, 5, pink) +
        E(60, 73, 40, 33, f, 4) + E(60, 84, 26, 19, '#FFF1D6') + L('M28 71l-14 -4M28 77l-14 2M92 71l14 -4M92 77l14 2', INK, 1.8) +
        E(44, 104, 10, 5, pink, 3) + E(76, 104, 10, 5, pink, 3);
      var o = { x: 60, y: 64, dx: 11 };
      if (mood === 'happy') s += eyes(o, 'joy') + mouth(60, 79, 18, 'joy') + cheeks(60, 74, 27) + L('M4 58h11M2 80h12M6 96h10M105 58h11M106 80h12M104 96h10', WHITE, 4);
      else if (mood === 'sad') s += eyes(o, 'sad') + mouth(60, 80, 15, 'sad') + tear(84, 70);
      else s += eyes(o, 'open') + mouth(60, 77, 14, 'grin') + cheeks(60, 74, 27) + L('M4 66h11M2 80h12M6 94h10', WHITE, 4);
      // the helmet slips over one ear when sad
      return s + K.G(0, 0, P('M26 48Q28 10 60 10T94 48Q60 38 26 48Z', '#E8463C', 4) + L('M60 12v29', WHITE, 7) + L('M36 33q3 -14 14 -18', '#FF8A7E', 4) +
        C(31, 43, 3, '#FFC928', 1.6) + C(89, 43, 3, '#FFC928', 1.6) + L('M27 48q0 18 6 27M93 48q0 18 -6 27', INK, 2.5), mood === 'sad' ? 7 : 0);
    }
  };
});
