/* Name. The personality, in one or two short sentences.
 * Built like: which piece. Its move is in move.css, next to this file. */
RowdyCast.add(function (K) {
  'use strict';
  var body = K.body, arm = K.arm, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, WHITE = K.WHITE;
  return {
    id: 'myid', name: 'Name', group: 'brick', // 'brick': the one neighbour of a piece; 'other': everybody else
    color: '#1D4FB8', light: '#4F7ED6', ink: WHITE, pattern: 'stripes', // the card and the awning
    symbol: 'M12 2L22 22H2Z', // one path on a 24 grid
    figure: function (mood) { // box 120 x 110, feet on y = 110; mood: 'idle', 'happy' or 'sad'
      var f = '#FFDD55', s = body([[0, 0], [1, 0]], 26, 42, 34, f, '#FFF1A6', '#E3B62B');
      if (mood === 'happy') s += arm('M28 90Q8 74 16 42', 16, 40, f) + eyes({ x: 60, y: 58 }, 'open') + mouth(60, 70, 20, 'joy') + cheeks(60, 68, 21);
      else if (mood === 'sad') s += eyes({ x: 60, y: 58 }, 'sad') + mouth(60, 73, 18, 'sad') + tear(79, 66);
      else s += eyes({ x: 60, y: 58 }, 'open') + mouth(60, 70, 18, 'grin') + cheeks(60, 68, 21);
      return s;
    }
  };
});
