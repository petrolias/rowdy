/* Fish. The coolest one on the stairs. Pretends not to care who wins.
 * Built like: the shelf (corner of three). The move is mv-... in src/styles/motion.css, under [data-move=fish]. */
RowdyCast.add(function (K) {
  'use strict';
  var L = K.L, body = K.body, arm = K.arm, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'fish', name: 'Fish', group: 'brick',
    color: '#D93A2B', light: '#EA6E5F', ink: WHITE, pattern: 'scallops', // the card and the awning
    symbol: 'M1.8 12C5 5.5 11 4.2 15.6 9.4L22.4 4.8V19.2L15.6 14.6C11 19.8 5 18.5 1.8 12ZM5.6 10.8a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0Z',
    figure: function (mood) {
      var f = '#F2882E', s = '', face = { x: 45, y: 40, dx: 10, lid: f };
      if (mood === 'happy') s += arm('M32 80Q4 60 13 20', 13, 18, f) + arm('M92 82Q122 68 110 32', 110, 30, f);
      s += body([[0, 0], [0, 1], [1, 1]], 24, 22, 44, f, '#FFB26B', '#C56412');
      if (mood === 'idle') {
        face.lx = 2.4; face.ly = 3;
        s += eyes(face, 'smug') + mouth(46, 56, 20, 'smug') + arm('M94 82Q116 84 104 104', 104, 103, f) + L('M88 36h12l-12 13h12M101 12h9l-9 10h9', INK, 3.4);
      } else if (mood === 'happy') {
        face.ly = -0.5;
        s += eyes(face, 'open') + mouth(45, 55, 22, 'grin') + cheeks(45, 52, 18);
      } else {
        s += eyes(face, 'sad') + mouth(45, 58, 20, 'sad') + tear(62, 47) + arm('M30 80Q14 90 15 102', 15, 102, f) + arm('M94 82Q108 90 106 102', 106, 102, f);
      }
      return s;
    }
  };
});
