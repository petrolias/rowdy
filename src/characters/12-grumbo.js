/* Grumbo. From very far away. Came for the duck.
 * Built like: a stack of its own. The move is mv-... in src/styles/motion.css, under [data-move=grumbo]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, body = K.body, arm = K.arm, limb = K.limb, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK;
  return {
    id: 'grumbo', name: 'Grumbo', group: 'other',
    color: '#B6E03A', light: '#D8F288', ink: INK, pattern: 'rings', // the card and the awning
    symbol: 'M7 10C7 5.5 9 3 12 3S17 5.5 17 10C20.5 11 23 12.5 23 14.5C23 17 18 18.6 12 18.6S1 17 1 14.5C1 12.5 3.5 11 7 10ZM4.6 14.3a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM10.5 15.4a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM16.4 14.3a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM5.5 19.5L8 19.8L6.5 22.5H3.8ZM16 19.8L18.5 19.5L20.2 22.5H17.5Z',
    figure: function (mood) {
      var f = '#B6E03A', lt = '#D8F288', dk = '#87AD1E', s = '';
      function duck(x, y, rot) {
        return G(x, y, E(0, 5, 14, 9.5, '#FFDD55', 3) + C(-5, -7, 8.5, '#FFDD55', 3) + R(-8, -2, 9, 5, '#FFDD55') +
          P('M-12 -8L-21 -5L-12 -2Z', '#F2882E', 2.4) + C(-6, -9, 2, INK) + L('M0 5q5 5 10 0', '#E3B62B', 3), rot);
      }
      var droop = mood === 'sad';
      var a1 = droop ? 'M38 24Q18 6 12 30' : 'M40 22Q28 18 26 6', a2 = droop ? 'M82 24Q102 6 108 30' : 'M80 22Q92 18 94 6';
      s += L(a1, INK, 9) + L(a1, f, 4) + L(a2, INK, 9) + L(a2, f, 4);
      s += C(droop ? 12 : 26, droop ? 31 : 8, 6.5, '#F78FC4', 3) + C(droop ? 108 : 94, droop ? 31 : 8, 6.5, '#F78FC4', 3);
      s += body([[0, 0]], 32, 82, 26, f, lt, dk) + body([[0, 0]], 62, 82, 26, f, lt, dk);
      s += body([[0, 0], [1, 0], [2, 0]], 15, 22, 30, f, lt, dk) + body([[0, 0], [1, 0]], 30, 52, 30, f, lt, dk);
      var eo = { x: 60, y: 45, one: true, dx: 0, rx: 18, ry: 19 };
      s += eyes(eo, mood === 'happy' ? 'joy' : droop ? 'sad' : 'open');
      s += C(24, 66, 0.1, f) + cheeks(60, 58, 34);
      s += mouth(60, droop ? 72 : 71, 24, mood === 'happy' ? 'joy' : droop ? 'sad' : 'grin');
      if (mood === 'idle') s += arm('M32 70Q14 72 16 90', 16, 90, f) + arm('M88 74Q108 84 112 72', 111, 72, f) + limb(88, 74, 'r', duck(103, 62, -6));
      else if (mood === 'happy') s += arm('M30 62Q4 58 12 34', 12, 33, f) + arm('M90 62Q112 64 106 44', 106, 44, f) + limb(90, 62, 'r', duck(103, 27, 12));
      else s += arm('M32 70Q18 82 20 100', 20, 100, f) + arm('M88 70Q98 82 92 96', 92, 96, f) + limb(88, 70, 'r', duck(105, 99, 0)) + tear(84, 52);
      return s;
    }
  };
});
