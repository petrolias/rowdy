/* Morocco: a tiled city gate before snowy mountains, mint tea, a tagine, goats up an argan tree, and a little fennec fox for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#3A2117', W = '#FFFFFF', CLAY = '#D9744A', CLAY2 = '#B5532F', TILE = '#1F7FB8', TEAL = '#1FA39A', SAND = '#F2CF8A',
    LEAF = '#4F9A4A', WOOD = '#8A5A3B', SILVER = '#D5DCE3', FOX = '#F4C27A', CREAM = '#FFF0D0', PINK = '#F6B0B8', YEL = '#FFD83D', CHEEK = '#FF8E9E';

  // a great gate with horseshoe arches and blue tiles
  function arch(cx, w, h) {
    return 'M' + (cx - w * 0.82) + ' 0V' + (-h) + 'C' + (cx - w * 1.5) + ' ' + (-h - w * 1.7) + ' ' + (cx + w * 1.5) + ' ' + (-h - w * 1.7) + ' ' + (cx + w * 0.82) + ' ' + (-h) + 'V0Z';
  }
  function gate(x, y, s) {
    var o = R(-128, -200, 256, 200, SAND, 3), i;
    for (i = 0; i < 12; i++) o += P('M' + (-128 + i * 21.8) + ' -200v-18h13v18Z', TEAL, 2.4);
    o += R(-116, -188, 232, 176, TILE, 3);
    for (i = 0; i < 10; i++) o += K.star(-99 + i * 22, -172, 8, i % 2 ? W : YEL);
    for (i = 0; i < 5; i++) o += K.star(-99, -142 + i * 27, 6, W) + K.star(99, -142 + i * 27, 6, W);
    o += P(arch(0, 52, 86), CREAM, 3) + P(arch(0, 39, 80), '#7A3B22', 3) + L('M0 -126V0', K.ink(), 3) + C(-9, -52, 4, YEL, 2) + C(9, -52, 4, YEL, 2);
    o += P(arch(-80, 17, 48), CREAM, 2.6) + P(arch(80, 17, 48), CREAM, 2.6) + P(arch(-80, 11, 44), '#7A3B22', 2) + P(arch(80, 11, 44), '#7A3B22', 2);
    return G(x, y, s, o + R(-136, -10, 272, 10, CLAY, 3));
  }
  // a silver teapot pouring mint tea
  function tea(x, y, s) {
    return G(x, y, s, E(2, -5, 46, 7, YEL, 2.6) +
      P('M-30 -44Q-48 -58 -46 -70L-38 -72Q-38 -60 -24 -54Z', SILVER, 2.6) + L('M14 -56Q38 -54 26 -26', K.ink(), 8) + L('M14 -56Q38 -54 26 -26', SILVER, 3) +
      P('M-18 -8H14L10 -18C32 -28 30 -58 10 -60H-14C-34 -58 -36 -28 -14 -18Z', SILVER, 3) + P('M-15 -60Q-2 -86 11 -60Z', SILVER, 3) + C(-2, -78, 5, YEL, 2.4) + H.face(-2, -40, 1) +
      P('M26 -36H44L41 -8H29Z', '#BFEADF', 2.4) + P('M28 -28H42L41 -10H29Z', '#E8A93C') + E(32, -38, 7, 4, LEAF, 2) + E(40, -40, 7, 4, LEAF, 2));
  }
  function tagine(x, y, s) {
    return G(x, y, s, L('M-10 -76q-8 -8 0 -16M8 -78q-8 -8 0 -14', W, 4) +
      P('M-36 -24Q-20 -40 -9 -70H9Q20 -40 36 -24Z', CLAY, 3) + E(0, -72, 11, 7, CLAY2, 3) + H.face(0, -40, 0.95) +
      P('M-44 -24H44Q38 0 18 0H-18Q-38 0 -44 -24Z', CLAY2, 3) + L('M-34 -16l8 6l8 -6l8 6l8 -6l8 6l8 -6l8 6', CREAM, 3));
  }
  // goats who climbed an argan tree and stayed for lunch
  function goats(x, y, s) {
    function goat(gx, gy, sc, col) {
      return G(gx, gy, sc, L('M-12 -8V4M10 -8V4', K.ink(), 6) + E(0, -12, 20, 12, col, 2.6) + P('M8 -32q-2 -14 -10 -12q8 3 5 12ZM22 -32q2 -14 10 -12q-8 3 -5 12Z', SAND, 2) +
        E(15, -23, 13, 12, col, 2.6) + H.eye(11, -26, 3.8) + H.eye(21, -26, 3.8) + E(18, -16, 6, 4, PINK, 1.8));
    }
    return G(x, y, s, P('M-10 0Q-2 -30 -26 -52L-16 -56L0 -34L14 -60L24 -55Q4 -30 12 0Z', WOOD, 3) +
      E(-24, -62, 30, 17, LEAF, 3) + E(26, -66, 30, 17, LEAF, 3) + E(0, -82, 30, 15, '#6FB35A', 3) +
      goat(-30, -72, 0.9, W) + goat(24, -82, 0.9, '#C9936A') + L('M-6 -54q4 4 0 8', LEAF, 4) + C(34, -52, 4, YEL, 2) + C(-40, -52, 4, YEL, 2));
  }
  function fennec() {
    var s = K.live('wag', P('M-28 26C-62 30 -66 -4 -48 -14C-50 4 -38 12 -20 12Z', FOX, 3.5) + P('M-55 -5Q-54 -12 -48 -14Q-50 -6 -47 0Z', WOOD, 2));
    s += E(-6, 22, 26, 22, FOX, 3.5) + E(2, 30, 13, 13, CREAM, 2) + E(-12, 43, 11, 6, FOX, 3) + E(18, 43, 11, 6, FOX, 3);
    s += K.live('flap', P('M-20 -20L-50 -60Q-18 -58 -2 -36Z', FOX, 3.5) + P('M22 -36Q36 -58 66 -60L42 -18Z', FOX, 3.5) +
      P('M-20 -28L-38 -50Q-20 -48 -10 -36Z', PINK, 2) + P('M28 -36Q40 -48 56 -50L40 -28Z', PINK, 2));
    s += P('M-22 -18C-20 -46 40 -46 42 -18Q46 6 10 14Q-26 6 -22 -18Z', FOX, 3.5) + E(10, 1, 17, 12, CREAM, 2) +
      H.eye(-2, -18, 8) + H.eye(22, -18, 8) + E(10, -3, 5, 4, K.ink()) + L('M3 6q7 6 14 0', K.ink(), 2.4) + E(-14, -4, 5, 3.5, CHEEK) + E(34, -4, 5, 3.5, CHEEK);
    return s;
  }

  return {
    id: 'morocco', name: 'Morocco', sky: '#9ED8EE', line: '#8ACBE4', ground: '#EDB877', ground2: '#C9824E', house: '#F6C9A0',
    accent: CLAY2, accent2: TEAL, ink: INK, wallInk: INK, boardA: '#FFF6EC', boardB: '#FBE7D5',
    monument: gate, props: [tea, tagine, goats, function (x, y, s) {
      // a shop's pyramids of spice
      function cone(cx, h, col) { return P('M' + (cx - 17) + ' -22Q' + (cx - 6) + ' ' + (-22 - h * 0.6) + ' ' + cx + ' ' + (-22 - h) + 'Q' + (cx + 6) + ' ' + (-22 - h * 0.6) + ' ' + (cx + 17) + ' -22Z', col, 3) + R(cx - 19, -24, 38, 24, CREAM, 3, 6); }
      return G(x, y, s, cone(-34, 42, '#D93A2B') + cone(34, 38, LEAF) + cone(0, 58, '#F2A93B') + H.face(0, -12, 0.7));
    }],
    sky2: function () {
      function peak(x, w, h) {
        return P('M' + (x - w) + ' 710L' + x + ' ' + (710 - h) + 'L' + (x + w) + ' 710Z', '#B58A9C', 3) +
          P('M' + x + ' ' + (710 - h) + 'l' + (w * 0.22) + ' ' + (h * 0.22) + 'l-' + (w * 0.11) + ' -10l-' + (w * 0.11) + ' 16l-' + (w * 0.12) + ' -16l-' + (w * 0.1) + ' 10Z', W, 3);
      }
      return H.sun(110, 110, 42) + H.cloud(420, 120, 1) + H.cloud(900, 160, 0.8) + peak(330, 260, 250) + peak(640, 280, 320) + peak(910, 230, 220) +
        H.hill(200, 712, 600, 120, SAND) + H.hill(900, 712, 700, 110, '#E5A961') + H.palm(380, 672, 1.3) + H.palm(440, 690, 0.9) + H.palm(860, 680, 1.1);
    },
    pet: { move: 'hop', draw: function () { return G(-2, 4, 0.92, fennec()); } }
  };
});
