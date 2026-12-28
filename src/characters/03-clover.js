/* Clover. In a nightcap since Tuesday. Wins by accident.
 * Built like: two and two, a step apart. The move is mv-... in src/styles/motion.css, under [data-move=clover]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, G = K.G, body = K.body, arm = K.arm, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'clover', name: 'Clover', group: 'brick',
    color: '#7FE0C0', light: '#C2F3E2', ink: INK, pattern: 'dots', // the card and the awning
    symbol: 'M12 2C14.6 2 16.6 4 16.6 6.6C16.6 7.9 16.1 9 15.3 9.8C15.9 9.3 16.5 9 17.2 9C19.7 9 21.8 11.1 21.8 13.6S19.7 18.2 17.2 18.2C15.5 18.2 14.1 17.3 13.3 16C13.6 19 15 21 16.5 22H9.5C11 21 10.4 19 10.7 16C9.9 17.3 8.5 18.2 6.8 18.2C4.3 18.2 2.2 16.1 2.2 13.6S4.3 9 6.8 9C7.5 9 8.1 9.3 8.7 9.8C7.9 9 7.4 7.9 7.4 6.6C7.4 4 9.4 2 12 2Z',
    figure: function (mood) {
      var f = '#F78FC4', cap = '#7FE0C0', s = '', face = { x: 63, y: 60, line: INK };
      if (mood === 'happy') s += arm('M20 92Q2 80 11 46', 11, 44, f) + arm('M96 56Q116 48 108 20', 108, 18, f);
      s += body([[1, 0], [2, 0], [0, 1], [1, 1]], 9, 42, 34, f, '#FFBFDF', '#D7639F');
      var hat = P('M-22 6C-16 -14 10 -22 26 -6C18 -8 12 -2 12 6Z', cap, 3.4) + C(27, -5, 6.5, WHITE, 3.2) + R(-25, 4, 42, 9, WHITE, 3.2, 4);
      if (mood === 'happy') {
        s += eyes(face, 'joy') + mouth(63, 74, 20, 'joy') + cheeks(63, 70, 21) + G(34, 17, hat, -18) + L('M30 36l-3 6M46 34v7M60 34l3 6', INK, 2.6);
      } else if (mood === 'idle') {
        s += eyes(face, 'sleep') + mouth(63, 71, 18, 'yawn') + G(64, 34, hat, 0) + arm('M80 96Q90 108 98 92', 98, 91, f);
        s += R(92, 82, 19, 19, WHITE, 3, 3) + L('M111 86q8 0 7 6q-1 6 -7 5', INK, 3.2) + R(94.5, 89, 14, 5, cap);
      } else {
        s += eyes(face, 'sad') + mouth(63, 77, 18, 'sad') + tear(82, 66) + G(64, 36, hat, 14);
      }
      return s;
    }
  };
});
