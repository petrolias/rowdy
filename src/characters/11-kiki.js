/* Kiki. Half out of the shell. Shouts first, looks later.
 * Built like: the crate (square). The move is mv-... in src/styles/motion.css, under [data-move=kiki]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, body = K.body, eyes = K.eyes, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'kiki', name: 'Kiki', group: 'other',
    color: '#FFF1D6', light: '#F2C879', ink: INK, pattern: 'stars', // the card and the awning
    symbol: 'M12 1.5C16 1.5 19 6 20.2 10.5L16.5 9L14 12L11 9L8 12.2L3.8 10.5C5 6 8 1.5 12 1.5ZM3.4 13.5L8 15.3L11 12.2L14 15.2L16.6 12.2L20.7 13.8C21 19 17 22.5 12 22.5S3 19 3.4 13.5Z',
    figure: function (mood) {
      var f = '#FFF1D6', lt = WHITE, dk = '#E9D2A4', orange = '#F2882E', s = '';
      function wing(x, y, rot, flip) {
        return G(x, y, P(flip ? 'M0 -9C-14 -18 -28 -10 -30 -2L-21 -1L-27 7L-16 7L-19 15C-8 16 2 10 0 -9Z' : 'M0 -9C14 -18 28 -10 30 -2L21 -1L27 7L16 7L19 15C8 16 -2 10 0 -9Z', f, 3.4), rot);
      }
      // legs
      s += L('M46 94V106M74 94V106', INK, 8) + L('M46 94V106M74 94V106', orange, 3.6) + L('M36 108H54M64 108H82', INK, 6.5) + L('M37 108H53M65 108H81', orange, 3);
      // tail
      s += P('M84 66C96 56 98 44 110 42C106 52 114 52 116 56C108 60 114 66 112 72C104 70 100 80 86 82Z', dk, 3.4);
      if (mood === 'happy') s += wing(30, 66, 42, true) + wing(90, 66, -42, false);
      s += body([[0, 0], [1, 0], [0, 1], [1, 1]], 26, 28, 34, f, lt, dk);
      var eo = { x: 60, y: 48, dx: 12.5, rx: 10, ry: 11 };
      if (mood === 'sad') eo.y = 50;
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'panic');
      // beak and wattle
      if (mood === 'sad') s += P('M48 66Q60 58 72 66L60 76Z', orange, 3);
      else s += E(60, 80, 5, 7, '#E8473A', 2.8) + P('M49 62Q60 58 71 62L60 69Z', orange, 3) + P('M52 70Q60 72 68 70L60 79Z', '#D9661A', 3);
      // comb and colander
      var hat = P('M-6 -18C-12 -30 0 -32 1 -25C4 -34 16 -30 9 -18Z', '#E8473A', 3) +
        P('M-31 8C-30 -28 30 -28 31 8Z', '#A9BBC3', 3.4) + R(-36, 5, 72, 8, '#C9D6DC', 3, 4) +
        C(-18, -3, 2.6, INK) + C(-6, -10, 2.6, INK) + C(7, -10, 2.6, INK) + C(19, -3, 2.6, INK) + C(0, -1, 2.6, INK) + L('M-23 -7q4 -8 11 -10', WHITE, 3);
      s += G(mood === 'sad' ? 62 : 60, mood === 'sad' ? 30 : 26, hat, mood === 'sad' ? 13 : mood === 'happy' ? -12 : -5);
      if (mood === 'idle') {
        s += wing(29, 70, 18, true) + wing(91, 70, -18, false) + L('M10 28l8 6M6 44h9M110 24l-8 6', INK, 3);
        s += P('M8 92q10 -12 18 -6q-6 12 -18 6Z', WHITE, 2.4) + P('M98 6q12 -4 14 6q-10 6 -14 -6Z', WHITE, 2.4);
      } else if (mood === 'sad') s += wing(32, 76, -48, true) + wing(88, 76, 48, false) + tear(84, 58);
      return s;
    }
  };
});
