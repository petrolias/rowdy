/* Klak. Two wooden swords who duel about everything, and always call it a draw.
 * Built like: two sticks, side by side. The move is mv-... in src/styles/08-motion.css, under [data-move=klak]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, G = K.G, arm = K.arm, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear;
  return {
    id: 'klak', name: 'Klak', group: 'other',
    color: '#2E7D5B', light: '#5FA985', ink: K.WHITE, pattern: 'diagonal', // the card and the awning
    symbol: 'M4 4L6.5 1L9 4V15H11V18H8V23H5V18H2V15H4ZM15 4L17.5 1L20 4V15H22V18H19V23H16V18H13V15H15Z',
    figure: function (mood) {
      var f = '#D9A15E', lt = '#F2C98D', dk = '#A86F35', grip = '#8A4B2A', s = '';
      // one sword, point up, standing on its knob; (0, 0) is the knob
      var sword = function (x, rot, look) {
        var p = P('M-15 -34V-92L0 -108L15 -92V-34Z', f, 3.8) + R(-12, -90, 4, 54, lt) + R(8, -90, 5, 54, dk) +
          R(-7, -34, 14, 28, grip, 3.4, 3) + L('M-6 -26l12 4M-6 -18l12 4', lt, 2.4) +
          R(-23, -40, 46, 11, dk, 3.4, 5) + C(0, -5, 6.5, dk, 3.4);
        var o = { x: 0, y: -68, dx: 6.6, rx: 5, ry: 6.2 };
        p += eyes(o, look) + cheeks(0, -57, 10) + mouth(0, look === 'sad' ? -53 : -55, 11, look === 'joy' ? 'joy' : look === 'sad' ? 'sad' : 'grin');
        return G(x, 110, p, rot);
      };
      var look = mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open';
      if (mood === 'happy') s += arm('M24 70Q4 58 12 34', 12, 32, lt) + arm('M96 70Q116 58 108 34', 108, 32, lt);
      s += sword(36, mood === 'happy' ? -8 : mood === 'sad' ? 9 : -3, look) + sword(84, mood === 'happy' ? 8 : mood === 'sad' ? -9 : 3, look);
      if (mood === 'idle') s += arm('M22 76Q6 84 12 98', 12, 97, lt) + arm('M98 76Q114 84 108 98', 108, 97, lt);
      else if (mood === 'sad') s += arm('M24 80Q8 92 14 106', 14, 105, lt) + arm('M96 80Q112 92 106 106', 106, 105, lt) + tear(46, 46);
      return s;
    }
  };
});
