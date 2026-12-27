/* Egypt: pyramids, a Sphinx with a plaster on its nose, a cool camel and a mummy cat. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#4A2A14', W = '#FFFFFF', SAND = '#F6CF6E', SAND2 = '#DDA845', STONE = '#EBB955', BLUE = '#2D7FC1', TEAL = '#2FAF9E', CAMEL = '#D99A55', RED = '#E5574E';
  function pyramid(x, w, h) {
    var o = P('M' + (x - w) + ' 0L' + x + ' ' + -h + 'L' + (x + w) + ' 0Z', STONE, 3) + P('M' + x + ' ' + -h + 'L' + (x + w) + ' 0H' + (x + w * 0.3) + 'Z', SAND2, 3), i, t;
    for (i = 1; i < 6; i++) { t = i / 6; o += L('M' + (x - w * (1 - t) + 4) + ' ' + -h * t + 'H' + (x + w * (1 - t) - 4), K.ink(), 1.8); }
    return o;
  }
  function sphinx() {
    return R(-30, -30, 130, 30, STONE, 3, 14) + R(70, -16, 56, 16, STONE, 3, 7) + L('M100 -14v12M112 -14v12', K.ink(), 2) +
      P('M22 -20L32 -100Q40 -128 66 -128Q94 -128 102 -100L112 -20Z', BLUE, 3) + L('M36 -92L32 -30M98 -92L102 -30M46 -112Q66 -122 88 -112', '#FFD83D', 7) +
      E(67, -80, 27, 32, SAND, 3) + H.eye(57, -88, 7) + H.eye(78, -88, 7) + L('M57 -63q10 10 20 0', K.ink(), 3) + E(49, -72, 6, 4, RED) + E(85, -72, 6, 4, RED) +
      // the plaster on its nose
      G(69, -75, 1, R(-9, -3.5, 18, 7, '#FFF3E0', 2, 3) + R(-3, -3.5, 6, 7, '#F4A08A', 1.4), -35);
  }
  function monument(x, y, s) { return G(x, y, s, pyramid(-10, 110, 230) + pyramid(78, 52, 120) + G(-58, 0, 0.92, sphinx())); }
  function camel(x, y, s) {
    return G(x, y, s, L('M-26 -26V-2M-12 -22V-2M10 -22V-2M22 -26V-2', K.ink(), 10) + L('M-26 -26V-4M-12 -22V-4M10 -22V-4M22 -26V-4', CAMEL, 5) +
      P('M-36 -30Q-40 -52 -22 -50Q-12 -80 6 -52Q20 -52 24 -44L28 -70Q30 -86 44 -82Q58 -78 52 -66L40 -62L36 -34Q20 -16 -8 -20Q-30 -18 -36 -30Z', CAMEL, 3) +
      R(30, -78, 13, 9, K.ink(), 2, 3) + R(44, -77, 12, 9, K.ink(), 2, 3) + L('M36 -63q7 5 13 -1', K.ink(), 2.4) + L('M32 -76l5 -2', W, 2));
  }
  function mummycat(x, y, s) {
    return G(x, y, s, P('M-22 0C-30 -30 -18 -42 -10 -46L-28 -56L-28 -86L-12 -74Q0 -78 12 -74L28 -86L28 -56L10 -46C18 -42 30 -30 22 0Z', '#FFF4DC', 3) +
      L('M-22 -10L22 -18M-20 -28L18 -36M-26 -50L20 -46M-14 -72L18 -72', SAND2, 3.5) + H.face(0, -60, 0.9) +
      K.live('wag', L('M20 -22Q42 -26 34 -4Q32 6 46 4', K.ink(), 9) + L('M20 -22Q42 -26 34 -4Q32 6 46 4', '#FFF4DC', 5)));
  }
  function pot(x, y, s) {
    return G(x, y, s, P('M-18 -64H18L14 -52C40 -40 30 -6 14 0H-14C-30 -6 -40 -40 -14 -52Z', TEAL, 3) + R(-22, -72, 44, 10, '#FFD83D', 3, 3) + L('M-28 -26l9 -8l9 8l9 -8l9 8l9 -8l9 8', '#FFD83D', 3.5) + H.face(0, -38, 0.8));
  }
  function palm(x, y, s) { return H.palm(x, y, s * 0.85); }
  function littlecamel() {
    var s = L('M-30 14V38M-16 18V40M8 18V40M22 14V38', K.ink(), 12) + L('M-30 14V36M-16 18V38M8 18V38M22 14V36', CAMEL, 6);
    s += K.live('wag', L('M-40 2Q-56 8 -52 24', K.ink(), 5));
    s += P('M-44 8Q-48 -20 -24 -18Q-12 -52 6 -20Q14 -20 16 -14L20 -30H44L38 8Q22 28 -6 22Q-36 24 -44 8Z', CAMEL, 3.5);
    s += R(-22, -14, 26, 20, RED, 3, 5) + L('M-18 -4h18', '#FFD83D', 4);
    s += E(33, -30, 23, 22, CAMEL, 3.5) + E(46, -20, 13, 10, '#F0C58C', 3) + H.eye(26, -34, 7.5) + H.eye(42, -35, 7.5) + L('M40 -17q7 6 13 -1', K.ink(), 2.6) + E(23, -21, 5, 3.5, '#FF8E9E');
    s += E(31, -49, 31, 8, '#FFD83D', 3) + P('M16 -50Q17 -60 31 -60Q46 -60 46 -50Z', '#FFD83D', 3) + L('M17 -51H45', BLUE, 4);
    return s;
  }
  return {
    id: 'egypt', name: 'Egypt', sky: '#F9BE7C', line: '#EFAE6A', ground: SAND, ground2: SAND2, house: '#FFF3DA',
    accent: BLUE, accent2: TEAL, ink: INK, wallInk: INK, boardA: '#FFF9EE', boardB: '#FAEFD9',
    monument: monument, props: [camel, mummycat, pot, palm],
    sky2: function () { return H.sun(1085, 120, 50) + H.cloud(320, 140, 0.9) + P('M-20 700Q180 590 420 700Q620 620 820 700Q1000 610 1220 690V720H-20Z', '#EDBB58', 3); },
    pet: { move: 'hop', draw: littlecamel }
  };
});
