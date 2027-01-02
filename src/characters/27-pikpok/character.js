/* Pik Pok. Two ladybirds who count each other's spots. One always stands a step higher.
 * Built like: two corner to corner. Its move is in move.css, next to this file. */
RowdyCast.add(function (K) {
  'use strict';
  var L = K.L, C = K.C, body = K.body, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK;
  return {
    id: 'pikpok', name: 'Pik Pok', group: 'brick',
    color: '#5FB0E5', light: '#BDE3FA', ink: INK, pattern: 'checks',
    symbol: 'M7 4A5 5 0 1 0 7 14A5 5 0 1 0 7 4ZM17 10A5 5 0 1 0 17 20A5 5 0 1 0 17 10Z',
    figure: function (mood) {
      // one body of two corners, so they are the pair that falls
      var x0 = 12, y0 = 20, z = 45, red = '#E8463C';
      var face = function (x, y, spots) {
        var s = L('M' + (x + 13) + ' ' + y + 'q-2 -11 -9 -12M' + (x + 32) + ' ' + y + 'q2 -11 9 -12', INK, 3) + C(x + 4, y - 12, 3.5, INK) + C(x + 41, y - 12, 3.5, INK);
        spots.forEach(function (p) { s += C(x + p[0], y + p[1], 4, INK); });
        var o = { x: x + 22.5, y: y + 17, dx: 8, rx: 6, ry: 7 };
        if (mood === 'happy') return s + eyes(o, 'joy') + mouth(x + 22.5, y + 30, 14, 'joy') + cheeks(x + 22.5, y + 27, 16);
        if (mood === 'sad') return s + eyes(o, 'sad') + mouth(x + 22.5, y + 32, 12, 'sad') + tear(x + 35, y + 23);
        return s + eyes(o, 'open') + mouth(x + 22.5, y + 30, 12, 'grin') + cheeks(x + 22.5, y + 27, 16);
      };
      return body([[1, 0], [0, 1]], x0, y0, z, red, '#FF7B6E', '#B92D25') +
        face(x0, y0 + z, [[7, 38], [38, 38]]) + face(x0 + z, y0, [[7, 38], [38, 38], [38, 7]]);
    }
  };
});
