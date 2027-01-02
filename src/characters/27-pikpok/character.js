/* Pik Pok. Two dice who never show the same number, and each says theirs is the better one.
 * Built like: two corner to corner. Its move is in move.css, next to this file. */
RowdyCast.add(function (K) {
  'use strict';
  var C = K.C, body = K.body, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK;
  return {
    id: 'pikpok', name: 'Pik Pok', group: 'brick',
    color: '#5FB0E5', light: '#BDE3FA', ink: INK, pattern: 'checks',
    symbol: 'M3 3H21V21H3ZM6 6V9.500H9.500V6ZM14.500 14.500V18H18V14.500Z',
    figure: function (mood) {
      // one body of two corners, so they are the pair that falls
      var x0 = 12, y0 = 20, z = 45, white = K.WHITE;
      var face = function (x, y, spots) {
        var s = '';
        spots.forEach(function (p) { s += C(x + p[0], y + p[1], 4.2, INK); });
        var o = { x: x + 22.5, y: y + 17, dx: 8, rx: 6, ry: 7 };
        if (mood === 'happy') return s + eyes(o, 'joy') + mouth(x + 22.5, y + 30, 14, 'joy') + cheeks(x + 22.5, y + 27, 16);
        if (mood === 'sad') return s + eyes(o, 'sad') + mouth(x + 22.5, y + 32, 12, 'sad') + tear(x + 35, y + 23);
        return s + eyes(o, 'open') + mouth(x + 22.5, y + 30, 12, 'grin') + cheeks(x + 22.5, y + 27, 16);
      };
      // two on one die, four on the other: they never agree
      return body([[1, 0], [0, 1]], x0, y0, z, white, '#FFFFFF', '#C9D3DA') +
        face(x0, y0 + z, [[7, 7], [38, 38]]) + face(x0 + z, y0, [[7, 7], [38, 7], [7, 38], [38, 38]]);
    }
  };
});
