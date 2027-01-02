/* Fotis. A firefighter firefly who puts out his own lamp by mistake.
 * Built like: a stack of its own. Its move is in move.css, next to this file. */
RowdyCast.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G, limb = K.limb, eyes = K.eyes, mouth = K.mouth, cheeks = K.cheeks, tear = K.tear, INK = K.INK;
  return {
    id: 'fotis', name: 'Fotis', group: 'other',
    color: '#1E2A5E', light: '#33437F', ink: K.WHITE, pattern: 'stars',
    symbol: 'M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1Z',
    figure: function (mood) {
      var coat = '#E8463C', skin = '#6A579C', gold = '#FFC928';
      // the lamp is the joke: bright when happy, out when sad
      var lamp = mood === 'sad' ? '#8E8A7A' : '#FFE34D';
      var glow = function (r, o) { return '<circle cx="84" cy="86" r="' + r + '" fill="#FFE34D" opacity="' + o + '"/>'; };
      var s = mood === 'sad' ? '' : glow(mood === 'happy' ? 31 : 27, 0.16) + glow(22, 0.24);
      s += P('M40 68Q4 42 2 64Q2 86 40 78Z', '#CDEBFF', 3) + P('M74 66Q100 32 114 48Q124 66 80 78Z', '#CDEBFF', 3) + L('M34 70q-14 -8 -24 -8M80 64q14 -14 24 -14', '#7FB7E0', 2);
      s += G(82, 86, E(2, 1, 22, 17, lamp, 4) + L('M7 -14q7 15 0 30M17 -8q4 9 0 18', mood === 'sad' ? '#6E6A5C' : '#F2A51E', 4) + E(-5, -6, 6, 4, '#FFFBE0'), -28);
      s += L('M46 101v7M66 101v7', INK, 8) + E(42, 108, 8, 4, INK) + E(70, 108, 8, 4, INK);
      s += E(55, 88, 19, 18, coat, 4) + L('M39 91q16 7 32 0', gold, 5);
      s += C(56, 51, 30, skin, 4) + E(56, 60, 23, 18, '#FFE1C2');
      var o = { x: 56, y: 54, dx: 11, rx: 8.5, ry: 10 };
      if (mood === 'happy') s += eyes(o, 'joy') + mouth(56, 69, 17, 'joy') + cheeks(56, 66, 20);
      else if (mood === 'sad') s += eyes(o, 'sad') + mouth(56, 70, 13, 'sad') + tear(75, 62);
      else s += eyes(o, 'open') + mouth(56, 69, 14, 'grin') + cheeks(56, 66, 20);
      s += P('M29 34Q31 3 56 3T83 34Z', coat, 4) + L('M40 14q5 -6 11 -7', '#FF8A7E', 4) + R(22, 31, 68, 9, coat, 3.5, 4.5) +
        P('M47 13H65Q65 27 56 30Q47 27 47 13Z', gold, 3) + C(56, 20, 3.5, coat);
      var hose = function (d, x, y) { return limb(40, 86, 'l', L(d, INK, 12) + L(d, skin, 6) + R(x, y, 22, 10, '#C9D3DA', 3, 3) + R(x - 4, y - 2, 8, 14, gold, 3, 2)); };
      // happy: the water goes up and comes down on everybody
      if (mood === 'happy') return s + hose('M40 86Q20 80 18 60', 7, 50) + tear(4, 26) + tear(16, 14) + tear(100, 12) + tear(112, 28);
      if (mood === 'sad') return s + hose('M40 86Q28 98 24 99', 10, 94);
      return s + hose('M40 86Q26 88 23 80', 12, 72) + tear(4, 55) + tear(13, 61);
    }
  };
});
