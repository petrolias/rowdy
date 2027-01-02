/* Tokso. Comes out after every quarrel, and is very pleased with its six colours.
 * Built like: an arch. Its move is in move.css, next to this file. */
RowdyCast.add(function (K) {
  'use strict';
  var L = K.L, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK;
  return {
    id: 'tokso', name: 'Tokso', group: 'other',
    color: '#5FB0E5', light: '#BDE3FA', ink: INK, pattern: 'waves',
    symbol: 'M2 20C2 0 22 0 22 20H17C17 7 7 7 7 20Z',
    figure: function (mood) {
      // one arch; its ends are cut flat on the ground
      var dome = function (rx, ry, c, w) {
        return '<path d="M' + (60 - rx) + ' 108C' + (60 - rx) + ' ' + K.n1(108 - ry * 1.33) + ' ' + (60 + rx) + ' ' + K.n1(108 - ry * 1.33) + ' ' + (60 + rx) + ' 108" fill="none" stroke="' + c + '" stroke-width="' + w + '"/>';
      };
      var s = dome(34, 68, INK, 49);
      ['#E8463C', '#F2882E', '#F6C945', '#48B884', '#3E9BE0', '#7A5BC7'].forEach(function (c, i) { s += dome(51.5 - i * 7, 86 - i * 7, c, 7.3); });
      s += L('M2 108.500h39M79 108.500h39', INK, 3.5);
      var o = { x: 60, y: 39, dx: 11, rx: 8.5, ry: 9.5 };
      if (mood === 'happy') return s + eyes(o, 'joy') + mouth(60, 54, 20, 'joy') + cheeks(60, 51, 23);
      if (mood === 'sad') return s + eyes(o, 'sad') + mouth(60, 56, 16, 'sad') + tear(82, 48);
      return s + eyes(o, 'open') + mouth(60, 53, 16, 'grin') + cheeks(60, 50, 23);
    }
  };
});
