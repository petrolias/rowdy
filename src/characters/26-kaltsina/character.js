/* Kaltsina. A caterpillar with a different sock on every foot, late because of it.
 * Built like: the long stair (five), the head up on two. Its move is in move.css, next to this file. */
RowdyCast.add(function (K) {
  'use strict';
  var L = K.L, C = K.C, R = K.R, body = K.body, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK;
  return {
    id: 'kaltsina', name: 'Kaltsina', group: 'brick',
    color: '#F6C945', light: '#FFE58F', ink: INK, pattern: 'stripes',
    symbol: 'M8 2H15V13L20 15C23 17 22 22 18 22H12C9 22 8 20 8 18ZM8 5V8H15V5Z',
    figure: function (mood) {
      var a = '#8CCB3F', sock = function (x, c, t) { return R(x, 97, 10, 13, c, 3, 4) + L('M' + (x + 1) + ' 102h8', t, 3); };
      var s = sock(38, '#E8463C', K.WHITE) + sock(65, '#3E7BF0', '#F6C945') + sock(92, K.WHITE, '#E8463C');
      // five cells: two up for the head, three down for the rest
      s += body([[0, 0], [1, 0], [1, 1], [2, 1], [3, 1]], 5, 43, 27.5, a, '#B9E473', '#639D26');
      s += C(46, 85, 5, '#F6C945', 2) + C(73.5, 85, 5, '#F6C945', 2) + C(101, 85, 5, '#F6C945', 2);
      // the feelers stand up when happy and hang when sad
      var ly = mood === 'sad' ? 40 : mood === 'happy' ? 14 : 20;
      s += L('M16 43Q12 ' + (ly - 2) + ' 5 ' + ly + 'M49 43Q53 ' + (ly - 2) + ' 63 ' + ly, INK, 3.5) + C(7, ly, 6, '#F28BB8', 3) + C(63, ly, 6, '#F28BB8', 3);
      var o = { x: 32, y: 56, dx: 11, rx: 8, ry: 9 };
      if (mood === 'happy') return s + eyes(o, 'joy') + mouth(32, 71, 19, 'joy') + cheeks(32, 68, 21);
      if (mood === 'sad') return s + eyes(o, 'sad') + mouth(32, 73, 15, 'sad') + tear(51, 64);
      return s + eyes(o, 'open') + mouth(32, 71, 16, 'grin') + cheeks(32, 68, 21);
    }
  };
});
