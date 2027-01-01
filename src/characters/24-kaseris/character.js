/* Kaseris. A proud wedge of cheese with a big moustache, who smells lovely and says so.
 * Built like: a wedge full of holes, with a shepherd's cap. Its move is in move.css, next to this file. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, C = K.C, E = K.E, arm = K.arm, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear;
  return {
    id: 'kaseris', name: 'Kaseris', group: 'other',
    color: '#F2C230', light: '#FFE38A', ink: '#3A2A10', pattern: 'dots', // the card and the awning
    symbol: 'M2 18L17 4Q22 7 22 12V21H2ZM8 16a2 2 0 1 0 .1 0ZM16 10a2.4 2.4 0 1 0 .1 0Z',
    figure: function (mood) {
      var f = '#FFD35C', lt = '#FFE9A0', rind = '#E39A2D', dk = '#C98A1E', cap = '#2F4A7A', hair = '#5A3A1E', s = '';
      var look = mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open';
      var hole = function (x, y, rx, ry) { return E(x, y, rx, ry, dk, 2.6); };
      if (mood === 'happy') s += arm('M22 66Q4 56 10 34', 10, 32, lt) + arm('M98 66Q116 56 110 34', 110, 32, lt);
      s += E(44, 111, 11, 5, rind, 3.4) + E(78, 111, 11, 5, rind, 3.4);
      s += P('M16 46L84 24Q104 32 106 48V104Q106 110 100 110H20Q14 110 14 104V52Q14 47 16 46Z', f, 3.8) +
        P('M16 47L84 24Q104 32 106 48Q62 40 16 55Z', lt, 3) + P('M97 47Q106 46 106 50V104Q106 110 100 110H96Z', rind, 3) +
        L('M20 58v40', lt, 4);
      s += hole(30, 98, 7, 6) + hole(85, 97, 5, 5) + hole(93, 63, 4, 6) + hole(62, 40, 7, 3.4) + hole(27, 66, 3.5, 3.5);
      var o = { x: 60, y: 66, dx: 13, rx: 7, ry: 8.4 };
      s += eyes(o, look) + cheeks(60, 79, 25) + mouth(60, look === 'sad' ? 93 : 90, 16, look === 'joy' ? 'joy' : look === 'sad' ? 'sad' : 'grin');
      s += P('M60 81Q52 76 45 81Q40 85 36 80Q37 92 48 90Q56 89 60 84Q64 89 72 90Q83 92 84 80Q80 85 75 81Q68 76 60 81Z', hair, 2.6);
      s += P('M24 40Q22 20 44 16Q66 12 68 27Q48 30 24 40Z', cap, 3.6) + L('M23 41Q46 31 70 27', K.INK, 6) + C(45, 16, 3.5, cap, 2.6);
      if (mood === 'idle') s += arm('M16 76Q2 84 8 96', 8, 95, lt) + arm('M104 76Q118 84 112 96', 112, 95, lt);
      else if (mood === 'sad') s += arm('M18 80Q4 92 10 106', 10, 105, lt) + arm('M102 80Q116 92 110 106', 110, 105, lt) + tear(44, 76);
      return s;
    }
  };
});
