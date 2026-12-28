/* Spike. A cactus with a balloon. An optimist, against all advice.
 * Built like: two, standing. The move is mv-... in src/styles/motion.css, under [data-move=spike]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, C = K.C, E = K.E, G = K.G, body = K.body, limb = K.limb, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK, WHITE = K.WHITE, n1 = K.n1;
  return {
    id: 'spike', name: 'Spike', group: 'other',
    color: '#3F8F3A', light: '#67B05F', ink: WHITE, pattern: 'diagonal', // the card and the awning
    symbol: 'M8.5 22.5V16H6C3.5 16 2 14.5 2 12V8.5C2 6 6 6 6 8.5V12H8.5V5C8.5 .5 15.5 .5 15.5 5V9.5H18V6C18 3.5 22 3.5 22 6V9.5C22 12 20.5 13.5 18 13.5H15.5V22.5Z',
    figure: function (mood) {
      var f = '#3F8F3A', lt = '#67B05F', dk = '#2C6B2A', s = '';
      function balloon(x, y) { return E(x, y, 13, 16, '#E8473A', 3.2) + P('M' + (x - 4) + ' ' + (y + 20) + 'h8l-4 -5Z', '#E8473A', 2.4) + L('M' + (x - 6) + ' ' + (y - 8) + 'q3 -4 7 -4', '#FF9C92', 3.4); }
      if (mood === 'idle') s += L('M103 37Q112 52 101 66', INK, 2) + balloon(103, 18);
      else if (mood === 'happy') s += L('M104 34Q98 42 104 48', INK, 2) + balloon(104, 15);
      // arms: elbows of joined squares
      var lUp = mood === 'sad' ? 82 : mood === 'happy' ? 34 : 46;
      var rUp = mood === 'sad' ? 82 : mood === 'happy' ? 46 : 62;
      function limb(d) { return L(d, INK, 24) + L(d, f, 17); }
      s += limb('M40 70H18V' + lUp) + limb('M80 80H101V' + rUp);
      s += body([[0, 0], [0, 1]], 36, 16, 47, f, lt, dk);
      s += L('M45 24l-4 -3M76 30l5 -3M42 84l-5 2M76 90l5 2M48 102l-3 3M68 100l3 4M14 68l-6 2M104 82l6 2M60 90v5', INK, 2.4);
      var eo = { x: 60, y: 43, dx: 10.5, rx: 7.5, ry: 8.5 };
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      s += cheeks(60, 56, 17) + mouth(60, mood === 'sad' ? 63 : 59, 22, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'grin');
      // flower
      var petals = '', k;
      for (k = 0; k < 5; k++) petals += C(n1(Math.sin(k * 1.2566) * 7.5), n1(-Math.cos(k * 1.2566) * 7.5), 6.4, '#F78FC4', 2.8);
      petals += C(0, 0, 4.6, '#FFDD55', 2.4);
      if (mood === 'sad') s += G(83, 30, petals, 40) + P('M48 6q9 -4 10 5q-8 3 -10 -5Z', '#F78FC4', 2.4) + tear(77, 52);
      else s += G(46, 15, petals, mood === 'happy' ? 20 : -8);
      if (mood === 'sad') s += L('M101 99Q96 108 110 106', INK, 2) + P('M90 107q4 -9 12 -5q2 6 -4 7q-5 1 -8 -2Z', '#E8473A', 2.8);
      return s;
    }
  };
});
