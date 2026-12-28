/* Zirelda. A giraffe who hears all the gossip from upstairs, and passes it on downstairs.
 * Built like: the bar (four, standing). The move is mv-... in src/styles/08-motion.css, under [data-move=zirelda]. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, body = K.body, arm = K.arm, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK;
  return {
    id: 'zirelda', name: 'Zirelda', group: 'brick',
    color: '#2B7FA3', light: '#63ACCB', ink: K.WHITE, pattern: 'dots', // the card and the awning
    symbol: 'M21.5 2.5C22 14 16 21 6.5 19.5L3.5 22.5L1.8 20.8L4.8 17.8C2.5 9 9.5 2 21.5 2.5ZM7 17L16.5 8L15.3 6.8L5.8 15.8Z',
    figure: function (mood) {
      var f = '#FFD24A', lt = '#FFE9A0', dk = '#D89A22', spot = '#B5652B', s = '';
      // horns and ears
      s += L('M53 14L50 3M67 14L70 3', INK, 7) + L('M53 14L50 3M67 14L70 3', f, 2.4) + C(50, 3.5, 4, spot, 2.6) + C(70, 3.5, 4, spot, 2.6);
      var droop = mood === 'sad' ? 10 : 0;
      s += P('M48 ' + (18 + droop) + 'Q30 ' + (8 + droop * 2) + ' 28 ' + (20 + droop * 2) + 'Q36 ' + (30 + droop) + ' 50 27Z', f, 3.4);
      s += P('M72 ' + (18 + droop) + 'Q90 ' + (8 + droop * 2) + ' 92 ' + (20 + droop * 2) + 'Q84 ' + (30 + droop) + ' 70 27Z', f, 3.4);
      if (mood === 'happy') s += arm('M50 82Q24 78 24 48', 24, 46, f) + arm('M70 82Q96 78 96 48', 96, 46, f);
      s += body([[0, 0], [0, 1], [0, 2], [0, 3]], 47.5, 10, 25, f, lt, dk);
      s += E(56, 68, 5, 4.5, spot) + E(65, 80, 4, 5, spot) + E(55, 93, 4.5, 4, spot) + E(66, 103, 4, 3, spot);
      var o = { x: 60, y: 25, dx: 7, rx: 5.8, ry: 7 };
      s += eyes(o, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      // the muzzle
      s += E(60, 45, 17, 12, lt, 3.2) + C(53, 39.5, 1.6, INK) + C(67, 39.5, 1.6, INK) + cheeks(60, 34, 14);
      s += mouth(60, mood === 'sad' ? 45 : 46, 14, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'grin');
      if (mood === 'idle') s += arm('M50 80Q30 86 32 100', 32, 99, f) + arm('M70 80Q96 80 94 60', 94, 58, f);
      else if (mood === 'sad') s += arm('M50 82Q34 90 34 104', 34, 103, f) + arm('M70 82Q86 90 86 104', 86, 103, f) + tear(77, 30);
      return s;
    }
  };
});
