/* Kaseris. A proud triangle of cheese with a big moustache, who smells lovely and says so.
 * Built like: a triangle full of holes, with a shepherd's cap. Its move is in move.css, next to this file. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, C = K.C, E = K.E, arm = K.arm, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear;
  return {
    id: 'kaseris', name: 'Kaseris', group: 'other',
    color: '#F2C230', light: '#FFE38A', ink: '#3A2A10', pattern: 'dots', // the card and the awning
    symbol: 'M12 2L23 21H1ZM12 8a2 2 0 1 0 .1 0ZM8 15a2 2 0 1 0 .1 0ZM16 16a2 2 0 1 0 .1 0Z',
    figure: function (mood) {
      var f = '#FFD35C', lt = '#FFE9A0', rind = '#E39A2D', dk = '#C98A1E', cap = '#2F4A7A', hair = '#5A3A1E', s = '';
      var look = mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open';
      var hole = function (x, y, rx, ry) { return E(x, y, rx, ry, dk, 2.6); };
      if (mood === 'happy') s += arm('M32 68Q10 60 12 36', 12, 34, lt) + arm('M88 68Q110 60 108 36', 108, 34, lt);
      s += E(40, 111, 11, 5, rind, 3.4) + E(80, 111, 11, 5, rind, 3.4);
      s += P('M54 18Q60 8 66 18L111 100Q116 110 104 110H16Q4 110 9 100Z', f, 3.8) + P('M66 18L111 100Q116 110 104 110H98Q106 108 101 99L60 22Z', rind, 3) +
        L('M52 29L20 88', lt, 4);
      s += hole(28, 97, 7, 6) + hole(89, 98, 6, 5) + hole(63, 103, 4, 3.4) + hole(60, 41, 5, 4) + hole(27, 82, 3.5, 3.5);
      var o = { x: 60, y: 66, dx: 12, rx: 6.6, ry: 8 };
      s += eyes(o, look) + cheeks(60, 79, 23) + mouth(60, look === 'sad' ? 93 : 90, 16, look === 'joy' ? 'joy' : look === 'sad' ? 'sad' : 'grin');
      s += P('M60 81Q52 76 45 81Q40 85 36 80Q37 92 48 90Q56 89 60 84Q64 89 72 90Q83 92 84 80Q80 85 75 81Q68 76 60 81Z', hair, 2.6);
      s += P('M40 29Q38 8 60 6Q82 8 80 29Q60 24 40 29Z', cap, 3.6) + L('M38 31Q60 24 84 31', K.INK, 6) + C(60, 6, 3.5, cap, 2.6);
      if (mood === 'idle') s += arm('M27 78Q8 84 12 98', 12, 97, lt) + arm('M93 78Q112 84 108 98', 108, 97, lt);
      else if (mood === 'sad') s += arm('M28 80Q10 92 14 106', 14, 105, lt) + arm('M92 80Q110 92 106 106', 106, 105, lt) + tear(46, 76);
      return s;
    }
  };
});
