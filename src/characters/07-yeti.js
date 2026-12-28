/* Yeti. Always warm, always with an ice lolly. Shakes the building when happy.
 * Built like: the crate (square). The move is mv-... in src/styles/motion.css, under [data-move=yeti]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, E = K.E, G = K.G, body = K.body, arm = K.arm, limb = K.limb, eyes = K.eyes, mouth = K.mouth, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'yeti', name: 'Yeti', group: 'brick',
    color: '#DDF1FA', light: '#A9D6EA', ink: INK, pattern: 'zigzag', // the card and the awning
    symbol: 'M12 9C17 9 19.5 12 18.5 15.5C17.5 18 18 22.5 12.5 22.5C7 22.5 7.5 18.5 6 16C4 12.5 7 9 12 9ZM2 7a2.3 2.6 0 1 0 4.6 0a2.3 2.6 0 1 0 -4.6 0ZM7.2 4a2.3 2.6 0 1 0 4.6 0a2.3 2.6 0 1 0 -4.6 0ZM12.8 4a2.3 2.6 0 1 0 4.6 0a2.3 2.6 0 1 0 -4.6 0ZM18 7a2.1 2.4 0 1 0 4.2 0a2.1 2.4 0 1 0 -4.2 0Z',
    figure: function (mood) {
      var f = '#DDF1FA', lt = WHITE, dk = '#A9D6EA', blue = '#8CC3E6', s = '';
      function lolly(x, y, rot, melt) {
        return G(x, y, R(-3, 10, 6, 17, '#D9B182', 2.8, 2) + P('M-11 12V-7Q-11 -18 0 -18Q11 -18 11 -7V12Z', '#F2557A', 3.2) +
          P('M-11 1H11V12H-11Z', '#FFDD55', 2.8) + (melt ? P('M-11 10q3 12 7 4q4 8 8 1q4 9 7 -3Z', '#FFDD55', 2.4) : L('M-5 -12v8', '#FFB3C4', 3)), rot);
      }
      // horns
      s += P('M36 30C20 28 16 14 20 4C24 14 32 18 44 20Z', '#D9B182', 3.4) + P('M84 30C100 28 104 14 100 4C96 14 88 18 76 20Z', '#D9B182', 3.4);
      s += body([[0, 0], [1, 0], [0, 1], [1, 1]], 24, 26, 36, f, lt, dk);
      // fur tufts
      s += P('M38 29L42 14L50 24L58 9L65 23L75 13L81 29Z', f, 3.4) + R(36, 27, 47, 7, f);
      s += P('M25 62l-10 4l9 3l-8 7l9 0zM95 62l10 4l-9 3l8 7l-9 0z', f, 3);
      // feet
      s += E(37, 103, 19, 8.5, blue, 3.4) + E(83, 103, 19, 8.5, blue, 3.4) + L('M29 105v5M38 106v5M82 106v5M91 105v5', INK, 2.6);
      s += R(34, 37, 52, 42, blue, 3, 19);
      var eo = { x: 60, y: 49, dx: 11, rx: 7, ry: 8 };
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      s += E(60, 60, 7, 5, '#3D7FB8', 2.4);
      if (mood === 'sad') s += mouth(60, 70, 22, 'sad');
      else {
        s += mouth(60, 68, mood === 'happy' ? 24 : 22, mood === 'happy' ? 'joy' : 'grin');
        if (mood === 'idle') s += P('M52 67l3 7l3 -6ZM63 67l3 6l3 -7Z', WHITE, 1.6);
      }
      if (mood === 'idle') s += arm('M28 76Q10 80 14 96', 14, 96, f) + limb(92, 80, 'r', lolly(104, 46, 16)) + arm('M92 80Q112 82 104 66', 103, 66, f);
      else if (mood === 'happy') s += limb(92, 72, 'r', lolly(106, 22, 18)) + arm('M28 72Q2 62 12 30', 12, 28, f) + arm('M92 72Q116 66 108 42', 107, 42, f);
      else s += arm('M28 76Q12 86 14 100', 14, 100, f) + arm('M92 76Q108 84 104 92', 104, 92, f) + limb(92, 76, 'r', lolly(106, 92, 150, true)) + tear(78, 56);
      return s;
    }
  };
});
