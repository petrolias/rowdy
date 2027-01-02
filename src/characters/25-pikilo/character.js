/* Pikilo. A chameleon who cannot decide on a colour, and wears them all.
 * Built like: a head and a body, corner to corner. Its move is in move.css, next to this file. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, C = K.C, E = K.E, body = K.body, eyes = K.eyes, cheeks = K.cheeks, tear = K.tear, INK = K.INK;
  return {
    id: 'pikilo', name: 'Pikilo', group: 'other',
    color: '#F2882E', light: '#FFC184', ink: INK, pattern: 'dots', // the card and the awning
    symbol: 'M12 2A10 10 0 1 0 22 12C22 7 17 5 13.500 7C10 9 10 15 14 15.500C16 16 17.500 14 16.500 12.500C15.500 11 13 12 14 13.500C11 13 11.500 8.500 15 8.500C19 8.500 20 11 19.500 13A8 8 0 1 1 12 4Z',
    figure: function (mood) {
      var f = '#48B884', lt = '#8BE0B4', dk = '#2E8A61';
      // the patches change with the mood: that is the joke
      var c = mood === 'happy' ? ['#F28BB8', '#F6C945', '#5FB0E5'] : mood === 'sad' ? ['#7C8FB5', '#9AA8C9', '#6E7FA6'] : ['#F6C945', '#F28BB8', '#5FB0E5'];
      var tail = 'M108 88q12 -2 10 -16q-5 -11 -14 -3q-4 8 5 9';
      // head and body touch at one corner, like the pair that falls
      var s = body([[0, 0], [1, 1]], 12, 10, 50, f, lt, dk) + E(80, 95, 11, 9, c[0]) + E(100, 84, 9, 8, c[1]) + E(98, 103, 8, 5, c[2]) +
        C(20, 24, 4, c[0]) + C(53, 22, 4, c[2]) + L(tail, INK, 10) + L(tail, f, 4.5) +
        P('M16 10Q30 -8 46 10Z', f, 3.5) + C(24, 30, 13, lt, 3.5) + C(52, 30, 13, lt, 3.5);
      var look = mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open';
      s += eyes({ x: 24, y: 30, one: true, rx: 7.5, ry: 7.5, lx: 3 }, look) + eyes({ x: 52, y: 30, one: true, rx: 7.5, ry: 7.5, lx: -3, ly: -2 }, look) + cheeks(38, 45, 22);
      if (mood === 'sad') return s + L('M27 55q11 -8 22 0', INK, 3) + tear(62, 40);
      s += L('M25 47q13 9 28 0', INK, 3);
      return s + (mood === 'happy' ? P('M31 51q3 24 19 15q6 -8 -2 -13Z', '#F0758F', 2.6) : P('M34 51q4 13 11 0Z', '#F0758F', 2.6));
    }
  };
});
