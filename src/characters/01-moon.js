/* Moon. Lives at the top, sleeps by day. Cheerful about everything, above all about your bad luck.
 * Built like: three below, one on top. The move is mv-... in src/styles/motion.css, under [data-move=moon]. */
RowdyCast.add(function (K) {
  'use strict';
  var body = K.body, arm = K.arm, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, WHITE = K.WHITE;
  return {
    id: 'moon', name: 'Moon', group: 'brick',
    color: '#1D4FB8', light: '#4F7ED6', ink: WHITE, pattern: 'stripes', // the card and the awning
    symbol: 'M15.5 2.2A10.2 10.2 0 1 0 21.8 17.6A8.6 8.6 0 0 1 15.5 2.2Z',
    figure: function (mood) {
      var f = '#FFDD55', s = '';
      if (mood === 'happy') s += arm('M22 90Q2 74 13 38', 13, 35, f) + arm('M98 90Q118 74 107 38', 107, 35, f);
      else if (mood === 'idle') s += arm('M96 92Q118 76 108 38', 108, 34, f);
      s += body([[1, 0], [0, 1], [1, 1], [2, 1]], 9, 42, 34, f, '#FFF1A6', '#E3B62B');
      if (mood === 'idle') s += eyes({ x: 60, y: 62, lx: 2, ly: -0.5 }, 'open') + mouth(60, 77, 18, 'grin') + cheeks(60, 73, 21);
      else if (mood === 'happy') s += eyes({ x: 60, y: 61, ly: -0.5 }, 'open') + mouth(60, 76, 20, 'joy') + cheeks(60, 73, 21);
      else s += eyes({ x: 60, y: 62 }, 'sad') + mouth(60, 80, 18, 'sad') + tear(79, 70) + arm('M22 92Q8 98 10 104', 10, 103, f) + arm('M98 92Q112 98 110 104', 110, 103, f);
      return s;
    }
  };
});
