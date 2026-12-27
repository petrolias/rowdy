/* India: the Taj Mahal, a cup of tea, a mango, a toy elephant, marigold garlands and a little elephant. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#4A1E3A', W = '#FFFFFF', MARBLE = '#FFF9F0', SHADE = '#EBD9D0', PINK = '#EE5A8B', TEAL = '#1FA39A', MANGO = '#FFB52E', GREEN = '#4E9F52', ELE = '#A9B6D9', ELE2 = '#F2A9C4', ORANGE = '#F6862A';
  function dome(x, y, w, h) {
    return R(x - w * 0.8, y - 8, w * 1.6, 10, SHADE, 2.6) + P('M' + (x - w * 0.8) + ' ' + (y - 8) + 'C' + (x - w * 1.3) + ' ' + (y - h * 0.6) + ' ' + (x - w * 0.2) + ' ' + (y - h * 0.7) + ' ' + x + ' ' + (y - h) + 'C' + (x + w * 0.2) + ' ' + (y - h * 0.7) + ' ' + (x + w * 1.3) + ' ' + (y - h * 0.6) + ' ' + (x + w * 0.8) + ' ' + (y - 8) + 'Z', MARBLE, 3) + L('M' + x + ' ' + (y - h) + 'v-14', '#D99A2B', 4) + C(x, y - h - 16, 4, '#FFD34D', 2);
  }
  function gate(x, y, w, h) { return P('M' + (x - w / 2) + ' ' + y + 'V' + (y - h * 0.65) + 'Q' + (x - w / 2) + ' ' + (y - h * 0.85) + ' ' + x + ' ' + (y - h) + 'Q' + (x + w / 2) + ' ' + (y - h * 0.85) + ' ' + (x + w / 2) + ' ' + (y - h * 0.65) + 'V' + y + 'Z', '#B98AA6', 2.6); }
  function minaret(x) { return R(x - 9, -176, 18, 160, MARBLE, 3) + R(x - 13, -70, 26, 8, SHADE, 2.6) + R(x - 13, -124, 26, 8, SHADE, 2.6) + dome(x, -176, 14, 30); }
  function monument(x, y, s) {
    return G(x, y, s, minaret(-116) + minaret(116) + R(-130, -18, 260, 18, SHADE, 3) + R(-84, -122, 168, 104, MARBLE, 3) + dome(-58, -122, 22, 44) + dome(58, -122, 22, 44) + R(-44, -140, 88, 122, MARBLE, 3) + dome(0, -140, 46, 104) +
      gate(0, -18, 50, 102) + gate(-64, -24, 24, 40) + gate(64, -24, 24, 40) + gate(-64, -74, 24, 40) + gate(64, -74, 24, 40));
  }
  function tea(x, y, s) {
    return G(x, y, s, E(0, -6, 40, 7, TEAL, 3) + L('M24 -48q24 0 14 18q-6 8 -18 6', K.ink(), 11) + L('M24 -48q24 0 14 18q-6 8 -18 6', PINK, 5) + P('M-28 -58H28C28 -22 16 -8 0 -8C-16 -8 -28 -22 -28 -58Z', PINK, 3) + E(0, -58, 28, 6, '#C98A52', 3) + H.face(0, -35, 1) +
      K.live('wag', L('M-8 -68q-8 -9 0 -17t0 -15M10 -68q-8 -9 0 -17', W, 4.5)));
  }
  function mango(x, y, s) {
    return G(x, y, s, L('M-10 -12L-13 -2h-8M10 -12L13 -2h8', K.ink(), 5) + P('M6 -76C40 -78 44 -32 22 -14C2 2 -34 -6 -34 -34C-34 -58 -14 -52 6 -76Z', MANGO, 3) + E(10, -22, 16, 9, ORANGE) + L('M6 -76l3 -9', K.ink(), 4) + P('M9 -83Q26 -100 42 -86Q28 -74 9 -83Z', GREEN, 2.6) + H.face(-3, -37, 1));
  }
  function toy(x, y, s) {
    var w = K.live('spin', C(-22, -8, 8, MANGO, 3) + L('M-28 -8h12', K.ink(), 2)) + K.live('spin', C(20, -8, 8, MANGO, 3) + L('M14 -8h12', K.ink(), 2));
    return G(x, y, s, R(-38, -20, 76, 8, PINK, 3, 3) + E(-6, -40, 30, 21, TEAL, 3) + R(-26, -30, 12, 12, TEAL, 3) + R(4, -30, 12, 12, TEAL, 3) + C(20, -54, 19, TEAL, 3) + E(8, -54, 10, 14, ELE2, 3) + L('M32 -46q16 10 8 26', K.ink(), 12) + L('M32 -46q16 10 8 26', TEAL, 7) + H.eye(24, -59, 5.5) +
      P('M-24 -58H0L-4 -32H-22Z', PINK, 3) + C(-13, -46, 5, '#FFD34D', 2) + w);
  }
  function flower(x, y, r) { return C(x, y, r, ORANGE, 2.4) + C(x, y, r * 0.5, '#FFD34D'); }
  function garland(x, y, s) {
    var o = L('M-32 0V-82M32 0V-82', K.ink(), 6), i, t;
    for (i = 0; i < 7; i++) { t = i / 6; o += flower(-32 + 64 * t, -82 + 100 * t * (1 - t), 9) + flower(-32 + 64 * t, -52 + 116 * t * (1 - t), 8); }
    return G(x, y, s, o + P('M-6 -57q6 16 12 0Z', GREEN, 2) + C(-32, -84, 7, MANGO, 2.6) + C(32, -84, 7, MANGO, 2.6));
  }
  function elephant() {
    var s = L('M-28 18V38M-10 22V40M14 22V40', K.ink(), 17) + L('M-28 18V37M-10 22V39M14 22V39', ELE, 11);
    s += K.live('wag', L('M-38 2q-16 4 -14 18', K.ink(), 5)) + E(-10, 8, 33, 25, ELE, 3.5);
    s += E(16, -16, 29, 27, ELE, 3.5) + K.live('flap', E(-9, -18, 18, 23, ELE, 3.5) + E(-9, -18, 10, 14, ELE2));
    s += L('M39 -8Q52 14 62 -4', K.ink(), 17) + L('M39 -8Q52 14 62 -4', ELE, 11) + H.eye(16, -24, 8) + H.eye(34, -25, 8) + E(12, -10, 6, 4, '#FF8E9E') + L('M24 -5q7 7 14 0', K.ink(), 2.6) + L('M11 -44q3 -11 10 -10M18 -43q6 -9 13 -6', K.ink(), 2.6);
    var i; for (i = 0; i < 6; i++) s += flower(-8 + i * 9, 8 + [0, 8, 11, 11, 8, 1][i], 6.5);
    return s;
  }
  return {
    id: 'india', name: 'India', sky: '#FFC65C', line: '#F7B847', ground: '#8FD3B6', ground2: '#5FB794', house: '#FFF2E2',
    accent: PINK, accent2: TEAL, ink: INK, wallInk: INK, boardA: '#FFF9EF', boardB: '#FDEFD6',
    monument: monument, props: [tea, mango, toy, garland],
    sky2: function () { return H.sun(1085, 120, 44) + H.cloud(330, 150, 1) + H.cloud(860, 230, 0.8) + P('M380 700H820L800 728H400Z', '#4FB4E0', 3) + L('M450 710h50M600 716h70M720 708h40', W, 4); },
    pet: { move: 'hop', draw: elephant }
  };
});
