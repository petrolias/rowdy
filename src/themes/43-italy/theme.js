/* Italy: the Colosseum and the leaning tower, a walking pizza, a tomato family and a cat on a scooter. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#4B1F2A', W = '#FFFFFF', STONE = '#F0C987', STONE2 = '#D9A25E', MARBLE = '#FFFDF2', RED = '#E5483C', GREEN = '#4E9F52', CHEESE = '#FFD34D', CRUST = '#D98A3D', MINT = '#8FD9C2', CAT = '#F29A3F';
  function arch(x, y, w, h) { return P('M' + x + ' ' + y + 'v' + -h + 'a' + w / 2 + ' ' + w / 2 + ' 0 0 1 ' + w + ' 0v' + h + 'Z', '#7A4A3A', 2.4); }
  function monument(x, y, s) {
    var o = P('M-130 0V-150H-84L-80 -166H-20L-16 -146L10 -140V-108L44 -100V0Z', STONE, 3.5) + L('M-130 -52H44M-130 -102H10', K.ink(), 3), i, t = '';
    for (i = 0; i < 6; i++) o += arch(-122 + i * 27, -2, 17, 30) + arch(-122 + i * 27, -56, 17, 28) + (i < 5 ? arch(-122 + i * 27, -108, 17, 22) : '');
    t += R(-32, -22, 64, 22, MARBLE, 3);
    for (i = 0; i < 6; i++) t += R(-28, -52 - i * 30, 56, 30, MARBLE, 3) + arch(-23, -52 - i * 30 + 27, 12, 14) + arch(-6, -52 - i * 30 + 27, 12, 14) + arch(11, -52 - i * 30 + 27, 12, 14) + R(-33, -56 - i * 30, 66, 7, STONE2, 2.4);
    t += R(-21, -234, 42, 26, MARBLE, 3) + P('M-25 -234Q0 -256 25 -234Z', RED, 3);
    return G(x, y, s, o + G(86, 0, 1, t, 9));
  }
  function legs(c) { return L('M-9 -22L-13 -2h-9M9 -22L13 -2h9', c, 5); }
  function pizza(x, y, s) {
    return G(x, y, s, legs(K.ink()) + P('M-36 -76Q0 -92 36 -76L0 -18Z', CHEESE, 3) + P('M-40 -74Q0 -100 40 -74L36 -66Q0 -88 -36 -66Z', CRUST, 3) + C(-17, -66, 7, RED, 2.4) + C(19, -65, 7, RED, 2.4) + C(0, -34, 6, RED, 2.4) + H.face(0, -54, 0.9) + L('M-24 -56q-18 4 -18 -14M24 -56q18 4 18 -14', K.ink(), 4.5));
  }
  function icecream(x, y, s) {
    return G(x, y, s, P('M-22 -42L0 0L22 -42Z', CRUST, 3) + L('M-14 -36L7 -14M14 -36L-7 -14', K.ink(), 2) + C(0, -52, 26, '#F89ABB', 3) + C(0, -80, 20, MINT, 3) + H.face(0, -52, 1) + C(2, -101, 7, RED, 3) + L('M3 -108q3 -9 11 -9', K.ink(), 2.6));
  }
  function tomato(x, y, r) { return C(x, y - r, r, RED, 3) + H.face(x, y - r + 2, r / 27) + P('M' + (x - r * 0.6) + ' ' + (y - r * 1.9) + 'L' + x + ' ' + (y - r * 1.7) + 'L' + (x + r * 0.6) + ' ' + (y - r * 1.9) + 'L' + (x + r * 0.1) + ' ' + (y - r * 2.1) + 'L' + x + ' ' + (y - r * 2.4) + 'L' + (x - r * 0.15) + ' ' + (y - r * 2.1) + 'Z', GREEN, 2.4); }
  function tomatoes(x, y, s) { return G(x, y, s, tomato(-20, 0, 25) + tomato(22, 0, 21) + tomato(4, 0, 13)); }
  function wheel(x, y) { return K.live('spin', C(x, y, 13, K.ink()) + C(x, y, 6, W, 2) + L('M' + (x - 6) + ' ' + y + 'h12', K.ink(), 2)); }
  function body(col) { return P('M-44 16Q-46 -10 -20 -10Q-4 -10 0 8H18L30 -24H40L36 18Q36 26 24 26H-30Z', col, 3.5) + L('M34 -22L30 -38h12', K.ink(), 5) + R(-36, -17, 30, 9, K.ink(), 2, 4) + C(39, -14, 6, CHEESE, 2.6); }
  function scooter(x, y, s) { return G(x, y, s, G(0, -40, 1, body(MINT) + wheel(-28, 27) + wheel(30, 27))); }
  function catpet() {
    var s = K.live('wag', L('M-36 -8Q-62 -10 -54 -40', K.ink(), 12) + L('M-36 -8Q-62 -10 -54 -40', CAT, 6));
    s += E(-14, -10, 20, 17, CAT, 3.5) + P('M-16 -30L-20 -58L-2 -46Q10 -50 22 -46L38 -58L36 -30C40 -2 -20 -2 -16 -30Z', CAT, 3.5);
    s += L('M8 -46v8M1 -44l2 7M16 -44l-2 7', '#C56412', 3.5) + H.eye(1, -30, 8) + H.eye(21, -30, 8) + P('M8 -21h7l-3.5 5Z', '#FF8E9E', 2) + L('M5 -13q6 6 12 0', K.ink(), 2.4) + L('M-10 -18l-14 -3M-10 -13l-13 3M32 -18l14 -3M32 -13l13 3', K.ink(), 2);
    s += G(0, 5, 1, body(RED)) + E(26, -6, 8, 6, CAT, 3) + wheel(-28, 32) + wheel(30, 32);
    return s;
  }
  return {
    id: 'italy', name: 'Italy', sky: '#FBE7B5', line: '#F4DA98', ground: '#E9A77B', ground2: '#C97F58', house: '#FFF8EC',
    accent: GREEN, accent2: RED, ink: INK, wallInk: INK, boardA: '#FFFBF0', boardB: '#FCF1DA',
    monument: monument, props: [pizza, icecream, tomatoes, scooter],
    sky2: function () { return H.sun(1090, 120, 44) + H.cloud(340, 140, 1) + H.cloud(860, 220, 0.8) + H.hill(480, 720, 500, 110, '#A9CB6B') + H.hill(830, 720, 420, 80, '#C2DA83'); },
    pet: { move: 'drive', draw: catpet }
  };
});
