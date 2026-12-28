/* Tex. Sheriff of the third floor. Afraid of the cat.
 * Built like: the boot (J). The move is mv-... in src/styles/motion.css, under [data-move=tex]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, G = K.G, body = K.body, arm = K.arm, limb = K.limb, eyes = K.eyes, mouth = K.mouth, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'tex', name: 'Tex', group: 'brick',
    color: '#8A4B2A', light: '#CB8C5F', ink: WHITE, pattern: 'diagonal', // the card and the awning
    symbol: 'M12 1.5L15.1 8.5L22.7 9.3L17 14.4L18.6 21.9L12 18L5.4 21.9L7 14.4L1.3 9.3L8.9 8.5Z',
    figure: function (mood) {
      var f = '#E8BE78', lt = '#FBE0AE', dk = '#BB8A42', s = '', hat = '#7A4526';
      var rope = function (x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="19" ry="8" fill="none" stroke="' + INK + '" stroke-width="7"/><ellipse cx="' + x + '" cy="' + y + '" rx="19" ry="8" fill="none" stroke="#F6D79F" stroke-width="3"/>'; };
      // spur and heel
      s += C(97, 101, 7, '#C9D3D8', 3) + L('M97 91v20M87 101h20M90 94l14 14M104 94l-14 14', INK, 2) + C(97, 101, 3.5, '#C9D3D8', 2);
      if (mood === 'happy') s += arm('M62 80Q32 78 34 50', 34, 49, f) + limb(86, 78, 'r', L('M106 46Q110 30 100 18', INK, 7) + L('M106 46Q110 30 100 18', '#F6D79F', 3) + rope(97, 11)) + arm('M86 78Q112 74 106 48', 106, 47, f);
      s += body([[1, 0], [1, 1], [1, 2], [0, 2]], 27, 21, 31, f, lt, dk);
      s += L('M33 101q7 -7 14 0M33 107q7 -7 14 0', dk, 2.6) + R(24, 111, 68, 5, hat, 2.6, 2);
      s += G(73, 80, P('M0 -9L2.7 -3L9 -2.7L4 1.8L5.6 8L0 4.6L-5.6 8L-4 1.8L-9 -2.7L-2.7 -3Z', '#FFC928', 2.4), 0);
      var o = { x: 73, y: 39, dx: 8, rx: 6.5, ry: 7.4 };
      s += eyes(o, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      if (mood === 'happy') s += mouth(73, 56, 15, 'joy');
      if (mood === 'sad') s += mouth(73, 61, 13, 'sad') + tear(88, 45);
      // the moustache does most of the talking
      s += mood === 'sad' ? P('M73 50Q64 46 56 54Q52 60 50 66Q62 64 73 56Q84 64 96 66Q94 60 90 54Q82 46 73 50Z', hat, 2.6) : P('M73 50Q64 45 57 51Q52 55 46 50Q48 63 60 61Q68 60 73 55Q78 60 86 61Q98 63 100 50Q94 55 89 51Q82 45 73 50Z', hat, 2.6);
      s += G(73, 24, P('M-17 -2Q-19 -23 -9 -21Q0 -15 9 -21Q19 -23 17 -2Z', hat, 3.2) + R(-17, -7, 34, 6, '#D93A2B', 2.2) + P('M-35 -5Q-24 1 0 1T35 -5Q30 8 0 8T-35 -5Z', '#8F5530', 3.2), mood === 'happy' ? -7 : mood === 'sad' ? 6 : 0);
      if (mood === 'idle') s += arm('M62 72Q36 72 46 88', 47, 87, f) + arm('M86 72Q112 74 100 88', 99, 87, f);
      else if (mood === 'sad') s += arm('M62 76Q40 82 40 66', 40, 65, f) + arm('M86 76Q106 84 104 98', 104, 97, f);
      return s;
    }
  };
});
