/* Inky. Eight arms, one mask, no plan. Cleans the pool that nobody has.
 * Built like: the crate (square). The move is mv-... in src/styles/motion.css, under [data-move=inky]. */
RowdyCast.add(function (K) {
  'use strict';
  var L = K.L, R = K.R, C = K.C, body = K.body, eyes = K.eyes, mouth = K.mouth, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'inky', name: 'Inky', group: 'brick',
    color: '#F27A2A', light: '#FFA766', ink: INK, pattern: 'waves', // the card and the awning
    symbol: 'M12 1.8C17.5 1.8 20.5 5.5 20.5 10.5C20.5 13 19.5 14.5 20 16.5C20.5 18 22 18 23 16.5C23.5 21 18.5 23 16.5 19.5C16 22.8 12.8 22.8 12 19.8C11.2 22.8 8 22.8 7.5 19.5C5.5 23 .5 21 1 16.5C2 18 3.5 18 4 16.5C4.5 14.5 3.5 13 3.5 10.5C3.5 5.5 6.5 1.8 12 1.8ZM6.8 10a2 2.4 0 1 0 4 0a2 2.4 0 1 0 -4 0ZM13.2 10a2 2.4 0 1 0 4 0a2 2.4 0 1 0 -4 0Z',
    figure: function (mood) {
      var f = '#F27A2A', lt = '#FFA766', dk = '#C25712', s = '';
      function tentacle(d) { return L(d, INK, 19) + L(d, f, 12); }
      // the outer pair lifts when happy
      if (mood === 'happy') s += tentacle('M34 70C6 76 4 52 15 34') + tentacle('M86 70C114 76 116 52 105 34');
      else if (mood === 'sad') s += tentacle('M34 76C20 82 24 102 8 103') + tentacle('M86 76C100 82 96 102 112 103');
      else s += tentacle('M34 72C14 80 22 106 8 94') + tentacle('M86 72C108 80 100 60 110 54');
      s += tentacle('M46 76C46 92 30 90 30 102') + tentacle('M74 76C74 92 90 90 90 102') + tentacle('M60 78C60 94 52 96 57 103');
      s += body([[0, 0], [1, 0], [0, 1], [1, 1]], 24, 14, 36, f, lt, dk);
      s += C(34, 24, 3.4, lt) + C(43, 19, 2.2, lt) + C(33, 76, 2.6, WHITE) + C(86, 77, 2.6, WHITE);
      // snorkel
      var tube = 'M94 52Q104 50 102 34V9';
      s += L(tube, INK, 11.5) + L(tube, '#FFDD55', 5.5) + R(96, 5, 12, 8, '#D93A2B', 2.8, 2);
      // mask
      s += R(28, 30, 64, 32, '#BDEBFA', 4, 13) + R(20, 40, 8, 10, '#2F8F74', 3, 2) + R(92, 40, 8, 10, '#2F8F74', 3, 2);
      var eo = { x: 60, y: 46, dx: 14, rx: 8, ry: 9.5 };
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      s += L('M33 36q4 -3 9 -2', WHITE, 3);
      s += mouth(60, mood === 'sad' ? 70 : 69, 18, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'gasp');
      if (mood === 'idle') s += C(84, 14, 4.5, '#BDEBFA', 2.4) + C(77, 6, 3, '#BDEBFA', 2);
      if (mood === 'sad') s += tear(80, 62);
      return s;
    }
  };
});
