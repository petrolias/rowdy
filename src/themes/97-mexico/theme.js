/* Mexico: a step pyramid, a smiling cactus, a star pinata, a plate of tacos, a runaway avocado, and an axolotl for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#3A1F4A', W = '#FFFFFF', STONE = '#EBD3A2', STONE2 = '#CFAE76', LEAF = '#4FA94D', LEAF2 = '#3B8A3E',
    PINK = '#E8458B', TEAL = '#14A3A0', YEL = '#FFD83D', ORANGE = '#F6962E', AXO = '#FFB3C7', GILL = '#F0568A';

  // a step pyramid with a long stair and a little house on top
  function pyramid(x, y, s) {
    var o = '', i, w;
    for (i = 0; i < 6; i++) {
      w = 130 - i * 16;
      o += P('M' + (-w) + ' ' + (-i * 30) + 'L' + (-w + 9) + ' ' + (-i * 30 - 30) + 'H' + (w - 9) + 'L' + w + ' ' + (-i * 30) + 'Z', i % 2 ? STONE2 : STONE, 3);
    }
    o += P('M-30 0L-17 -180H17L30 0Z', STONE, 3);
    for (i = 1; i < 12; i++) o += L('M' + (-30 + i * 1.08) + ' ' + (-i * 15) + 'H' + (30 - i * 1.08), K.ink(), 2);
    o += R(-32, -222, 64, 42, STONE, 3) + R(-40, -232, 80, 12, STONE2, 3) + R(-10, -208, 20, 28, INK, 2.4) + R(-24, -244, 48, 12, STONE, 3);
    o += E(-120, -4, 24, 14, LEAF, 3) + E(122, -3, 22, 13, LEAF, 3);
    return G(x, y, s, o);
  }
  function cactus(x, y, s) {
    return G(x, y, s, P('M-12 -28H-30Q-42 -28 -42 -42V-58Q-34 -68 -26 -58V-44H-12Z', LEAF2, 3) + P('M12 -40H28V-60Q36 -70 44 -60V-38Q44 -26 30 -26H12Z', LEAF2, 3) +
      P('M-16 0V-70Q-16 -90 0 -90Q16 -90 16 -70V0Z', LEAF, 3) + L('M-8 -16v-6M8 -28v-6M-7 -76v-6M8 -72v-6', K.ink(), 2) + H.face(0, -52, 0.8) +
      C(0, -92, 8, PINK, 2.6) + C(0, -92, 3, YEL));
  }
  // a seven-point star full of sweets, on its pole
  function pinata(x, y, s) {
    var o = L('M-30 0V-96H6', '#8A5A33', 6) + L('M4 -96v12', K.ink(), 2.4), i, a, cols = [PINK, TEAL, YEL, ORANGE, LEAF];
    for (i = 0; i < 7; i++) {
      a = i * Math.PI * 2 / 7 - Math.PI / 2;
      o += P('M' + (4 + Math.cos(a - 0.4) * 18).toFixed(1) + ' ' + (-52 + Math.sin(a - 0.4) * 18).toFixed(1) + 'L' + (4 + Math.cos(a) * 40).toFixed(1) + ' ' + (-52 + Math.sin(a) * 40).toFixed(1) +
        'L' + (4 + Math.cos(a + 0.4) * 18).toFixed(1) + ' ' + (-52 + Math.sin(a + 0.4) * 18).toFixed(1) + 'Z', cols[i % 5], 2.6);
    }
    return G(x, y, s, o + C(4, -52, 20, PINK, 3) + H.face(4, -52, 0.7));
  }
  function tacos(x, y, s) {
    function taco(dx) {
      return G(dx, -12, 1, C(-12, -26, 7, LEAF, 2.4) + C(0, -30, 7, '#E5484D', 2.4) + C(12, -26, 7, LEAF, 2.4) +
        P('M-28 0C-28 -38 28 -38 28 0Z', YEL, 3) + C(-12, -10, 2, ORANGE) + C(10, -16, 2, ORANGE) + H.face(0, -11, 0.55), 1);
    }
    return G(x, y, s, E(0, -8, 56, 10, TEAL, 3) + taco(-24) + taco(26));
  }
  // an avocado running away from the spoon
  function avocado(x, y, s) {
    return G(x - 2 * s, y, s * 0.76, L('M-10 -18L-24 -2M10 -18L18 -2H28', K.ink(), 5) +
      P('M0 -86C16 -86 16 -66 24 -52C40 -22 24 -10 0 -10C-24 -10 -40 -22 -24 -52C-16 -66 -16 -86 0 -86Z', LEAF2, 3) +
      P('M0 -76C9 -76 10 -60 17 -48C28 -26 17 -18 0 -18C-17 -18 -28 -26 -17 -48C-10 -60 -9 -76 0 -76Z', '#D8EC8A', 2) + C(0, -30, 10, '#9B5B2E', 2.6) + H.face(0, -52, 0.7) +
      L('M-22 -42L-38 -54M22 -42L36 -56', K.ink(), 4) + L('M44 -30L54 -4', '#9AA4AE', 6) + E(41, -38, 8, 11, '#C9D0D6', 2.6) + L('M-44 -30h-12M-42 -18h-10', K.ink(), 2.4));
  }
  function axolotl() {
    var gills = '', i;
    for (i = 0; i < 3; i++) {
      gills += L('M-24 ' + (-18 + i * 10) + 'L' + (-46 + i * 2) + ' ' + (-36 + i * 17), GILL, 8) + L('M32 ' + (-18 + i * 10) + 'L' + (54 - i * 2) + ' ' + (-36 + i * 17), GILL, 8);
    }
    var s = K.live('wag', P('M-22 18C-44 20 -54 2 -60 -8C-62 20 -50 40 -18 34Z', AXO, 3.5));
    s += E(2, 24, 28, 17, AXO, 3.5) + L('M-12 36l-6 10M14 38l6 10', K.ink(), 9) + L('M-12 36l-6 10M14 38l6 10', AXO, 4);
    s += gills + E(4, -8, 36, 28, AXO, 3.5);
    s += H.eye(-12, -12, 7) + H.eye(20, -12, 7) + L('M-8 4q12 12 24 0', K.ink(), 3) + E(-20, 2, 6, 4, '#FF7A99') + E(30, 2, 6, 4, '#FF7A99');
    return s + C(48, -40, 4, W, 2) + C(56, -52, 6, W, 2);
  }

  return {
    id: 'mexico', name: 'Mexico', sky: '#9ADBE8', line: '#86CCDB', ground: '#F4D9A6', ground2: '#AFC464', house: '#FFF4E4',
    accent: PINK, accent2: TEAL, ink: INK, wallInk: INK, boardA: '#FFF7F0', boardB: '#FCEADD',
    monument: pyramid, props: [cactus, pinata, tacos, avocado],
    sky2: function () {
      var s = H.sun(1085, 112, 42) + H.cloud(320, 140, 1) + H.cloud(820, 100, 0.8), i;
      // marigolds along the far field
      s += H.hill(380, 712, 520, 110, '#C6D77E');
      for (i = 0; i < 9; i++) s += C(215 + i * 40, 676 - (i % 3) * 8, 9, ORANGE, 2.4) + C(215 + i * 40, 676 - (i % 3) * 8, 3, YEL);
      return s;
    },
    pet: { move: 'swim', draw: axolotl }
  };
});
