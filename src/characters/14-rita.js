/* Rita. Sings in the bath, from morning till the neighbours knock.
 * Built like: the bath (U). The move is mv-... in src/styles/motion.css, under [data-move=rita]. */
RowdyCast.add(function (K) {
  'use strict';
  var L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, body = K.body, arm = K.arm, limb = K.limb, eyes = K.eyes, mouth = K.mouth, tear = K.tear, INK = K.INK, WHITE = K.WHITE;
  return {
    id: 'rita', name: 'Rita', group: 'brick',
    color: '#B81C66', light: '#EE86B7', ink: WHITE, pattern: 'scallops', // the card and the awning
    symbol: 'M8.5 3.5L20.5 1V15.5A3.8 3.1 0 1 1 17.3 12.6V6.8L11.7 8V18.5A3.8 3.1 0 1 1 8.5 15.6Z',
    figure: function (mood) {
      var f = '#2FB3C0', s = '', dk = '#1B7C87';
      var brush = function (x, y, rot) { return G(x, y, R(-2.6, -2, 5.2, 24, '#C98A4B', 2.6, 2.4) + E(0, -8, 8.5, 7, '#FFE9A8', 2.8) + L('M-4 -8h8M-3 -11.5h6', INK, 1.6), rot); };
      s += C(24, 109, 6, '#FFC928', 3.2) + C(96, 109, 6, '#FFC928', 3.2);
      // foam in the gap
      s += R(40, 36, 40, 40, WHITE) + C(52, 60, 3, '#BFE9F0') + C(66, 52, 4, '#BFE9F0');
      if (mood === 'happy') s += arm('M16 82Q-4 62 10 26', 11, 24, f);
      s += body([[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]], 9, 39, 34, f, '#8BE0E7', dk);
      // it runs over the edge
      s += C(36, 40, 7, WHITE, 3) + C(84, 40, 7, WHITE, 3) + C(48, 37, 9, WHITE, 3) + C(72, 37, 9, WHITE, 3) + C(60, 34, 10, WHITE, 3) + R(40, 37, 40, 10, WHITE) + C(57, 32, 2.6, '#BFE9F0') + C(74, 38, 2.2, '#BFE9F0') + C(88, 26, 4, WHITE, 2.4) + C(80, 18, 2.6, WHITE, 2.2);
      var o = { x: 60, y: 81, dx: 10, rx: 7, ry: 7.8 };
      var lashes = L('M42 76l-5 -4M78 76l5 -4M44 72l-3 -5M76 72l3 -5', INK, 2.6);
      if (mood === 'idle') s += eyes(o, 'open') + lashes + E(60, 98, 6.5, 6, INK) + E(60, 101, 4, 2.6, '#F0758F') + arm('M108 88Q122 108 92 104', 91, 103, f) + limb(108, 88, 'r', brush(80, 96, -52)) + arm('M12 86Q0 98 14 104', 14, 103, f);
      else if (mood === 'happy') s += eyes(o, 'joy') + lashes + mouth(60, 91, 18, 'joy') + arm('M104 82Q124 62 109 32', 109, 32, f) + limb(104, 82, 'r', brush(108, 16, 14)) +
        L('M32 20V6l10 -2v12', INK, 3) + E(29.5, 20, 3.6, 3, INK) + E(39.5, 16, 3.6, 3, INK);
      else s += eyes(o, 'sad') + mouth(60, 98, 16, 'sad') + tear(79, 85) + arm('M12 86Q0 98 14 104', 14, 103, f) + arm('M108 88Q120 98 106 104', 106, 103, f) + limb(108, 88, 'r', brush(100, 97, 118));
      return s;
    }
  };
});
