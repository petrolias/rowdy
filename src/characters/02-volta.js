/* Volta. Sees every disaster coming, and is always right a second too late.
 * Built like: the lamp (L). The move is mv-... in src/styles/motion.css, under [data-move=volta]. */
RowdyCast.add(function (K) {
  'use strict';
  var body = K.body, arm = K.arm, eyes = K.eyes, mouth = K.mouth, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'volta', name: 'Volta', group: 'brick',
    color: '#FFC928', light: '#FFE27F', ink: INK, pattern: 'chevrons', // the card and the awning
    symbol: 'M13.5 1.5L4 13.8H10.2L8.5 22.5L20 9.6H13.2L17 1.5Z',
    figure: function (mood) {
      var f = '#6B2E7E', s = '';
      if (mood === 'happy') s += arm('M40 46Q14 38 18 14', 18, 13, f) + arm('M60 40Q104 40 102 12', 102, 12, f);
      s += body([[0, 0], [0, 1], [0, 2], [1, 2]], 30, 8, 34, f, '#9551AB', '#4C1D5C');
      var o = { x: 47, y: 26, line: WHITE, ly: -0.5 };
      if (mood === 'idle') {
        o.lx = -2; o.ly = -2;
        s += eyes(o, 'gasp') + mouth(47, 41, 18, 'gasp') + arm('M34 62Q10 66 16 88', 16, 89, f) + arm('M62 80Q92 66 100 82', 100, 83, f);
      } else if (mood === 'happy') s += eyes(o, 'open') + mouth(47, 40, 20, 'joy');
      else s += eyes(o, 'sad') + mouth(47, 43, 18, 'sad', WHITE) + tear(65, 34) + arm('M36 58Q18 72 20 96', 20, 97, f) + arm('M62 60Q80 70 78 88', 78, 89, f);
      return s;
    }
  };
});
