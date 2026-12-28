/* Ukraine: a white cottage with painted flowers and a stork's nest, sunflowers, dumplings, a rooster in a pot, a well, and a young stork for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#233A2C', W = '#FFFFFF', WALL = '#FFFCF2', STRAW = '#E7B84C', STRAW2 = '#B8862C', WOOD = '#A8703D', BLUE = '#3E86C9',
    RED = '#E0473F', YEL = '#FFD026', SEED = '#8A5530', LEAF = '#4F9E48', CLAY = '#D3703F', DOUGH = '#FFEDC4', BEAK = '#F0622E';

  function flower(x, y, r, col) {
    var o = '', i, a;
    for (i = 0; i < 6; i++) { a = i * Math.PI / 3; o += C(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.65, col, 2); }
    return o + C(x, y, r * 0.65, YEL, 2);
  }
  function cottage(x, y, s) {
    var o = R(-102, -112, 204, 112, WALL, 3) + R(-102, -16, 204, 16, BLUE, 3), i;
    o += R(-24, -82, 48, 82, WOOD, 3, 4) + L('M0 -78v76', K.ink(), 2.4) + C(14, -42, 3.5, YEL, 2);
    for (i = -1; i < 2; i += 2) o += R(i * 62 - 22, -84, 44, 44, BLUE, 3, 3) + R(i * 62 - 15, -77, 30, 30, '#CFEBFA', 2.4) + L('M' + (i * 62) + ' -77v30M' + (i * 62 - 15) + ' -62h30', K.ink(), 2.4) +
      flower(i * 62 - 26, -28, 7, RED) + flower(i * 62, -26, 6, BLUE) + flower(i * 62 + 26, -28, 7, RED);
    o += P('M-130 -100Q-96 -132 -70 -196Q0 -214 70 -196Q96 -132 130 -100Q108 -90 86 -102Q64 -90 42 -102Q20 -90 0 -102Q-22 -90 -44 -102Q-66 -90 -88 -102Q-108 -90 -130 -100Z', STRAW, 3) +
      L('M-86 -130l-12 20M-50 -170l-12 50M-8 -188l-4 70M34 -180l8 56M70 -156l16 40', STRAW2, 4);
    // the nest, with two little heads
    o += E(34, -212, 34, 11, WOOD, 3) + L('M6 -214l56 6M10 -206l50 -12', STRAW2, 3) +
      K.live('wag', C(22, -232, 11, W, 3) + C(48, -236, 11, W, 3) + P('M30 -232l18 4l-19 5ZM56 -236l18 4l-19 5Z', BEAK, 2.4) + H.eye(22, -234, 4) + H.eye(48, -238, 4));
    return G(x, y, s, o);
  }
  function sunflower(x, y, s) {
    var o = L('M0 0V-52', LEAF, 8) + E(-17, -22, 17, 8, LEAF, 2.6) + E(17, -34, 17, 8, LEAF, 2.6), i, a;
    for (i = 0; i < 12; i++) { a = i * Math.PI / 6; o += C(Math.cos(a) * 25, -68 + Math.sin(a) * 25, 9, YEL, 2.4); }
    return G(x, y, s, o + C(0, -68, 23, SEED, 3) + H.face(0, -67, 1));
  }
  function dumplings(x, y, s) {
    function one(dx, dy) { return G(dx, dy, 1, P('M-22 6C-22 -26 22 -26 22 6Z', DOUGH, 3) + L('M-18 -6l5 3M-10 -14l3 5M0 -18v6M10 -14l-3 5M18 -6l-5 3', STRAW2, 2.4)); }
    return G(x, y, s, one(-20, -34) + one(20, -34) + one(0, -46) + H.face(0, -48, 0.7) + P('M-42 -34H42C40 -8 22 0 0 0C-22 0 -40 -8 -42 -34Z', BLUE, 3) +
      L('M-36 -23q9 9 18 0t18 0t18 0t18 0', W, 4) + L('M-6 -70q-6 -8 2 -14M12 -68q-6 -8 2 -14', K.ink(), 2.6));
  }
  function rooster(x, y, s) {
    var fence = L('M-34 0V-30M-12 0V-32M12 0V-30M34 0V-32', WOOD, 7) + L('M-42 -20q10 -8 21 0t21 0t21 0t21 0M-42 -8q10 8 21 0t21 0t21 0t21 0', STRAW2, 4);
    return G(x, y, s, fence + K.live('wag', P('M-14 -50Q-50 -70 -42 -96Q-28 -76 -20 -72Q-30 -92 -12 -100Q-14 -74 0 -62Z', '#2F8C78', 3)) +
      E(0, -48, 24, 19, '#E8792F', 3) + E(-4, -46, 13, 9, RED, 2.4) + C(16, -68, 17, '#E8792F', 3) + P('M28 -68L46 -62L28 -58Z', YEL, 2.6) + E(27, -54, 5, 8, RED, 2.4) +
      H.eye(12, -68, 5.5) + H.eye(24, -68, 5.5) +
      // the clay pot it wears as a hat
      G(14, -84, 1, P('M-20 6H20C26 -16 12 -24 0 -24C-12 -24 -26 -16 -20 6Z', CLAY, 3) + R(-23, 2, 46, 8, CLAY, 3, 3) + L('M-14 -8q7 -6 14 0t14 0', DOUGH, 3), -12));
  }
  function well(x, y, s) {
    var i, o = L('M-30 -30V-80M30 -30V-80', K.ink(), 9) + L('M-30 -30V-80M30 -30V-80', WOOD, 4) + P('M-46 -76L0 -104L46 -76Z', STRAW, 3) + L('M0 -76V-56', K.ink(), 2.5) +
      P('M-11 -58H11L8 -40H-8Z', WOOD, 3) + C(0, -57, 5, '#38B6C4', 2) + R(-36, -34, 72, 34, WOOD, 3, 4);
    for (i = 1; i < 3; i++) o += L('M-34 ' + (-34 + i * 11) + 'H34', K.ink(), 2);
    return G(x, y, s, o + flower(-24, -5, 5, RED) + flower(25, -5, 5, BLUE));
  }
  function stork() {
    var s = K.live('flap', P('M-16 -6C-34 -40 -58 -46 -68 -34C-58 -30 -62 -22 -52 -20C-54 -12 -44 -10 -40 -12C-34 0 -20 8 -8 6Z', K.ink(), 3.5));
    s += L('M-18 24L-54 40M-6 28L-40 48', BEAK, 5) + P('M-34 4L-58 14L-32 20Z', K.ink(), 3) + E(-8, 10, 32, 20, W, 3.5) + P('M2 4Q18 -2 16 -24L36 -18Q34 14 18 20Z', W) +
      L('M6 -2Q18 -8 17 -24M36 -18Q34 10 22 20', K.ink(), 3.5) + C(28, -28, 20, W, 3.5) + P('M44 -32L68 -22L42 -18Z', BEAK, 3) +
      H.eye(23, -33, 6.5) + H.eye(39, -33, 6.5) + E(20, -20, 5, 3.5, '#FF8E9E') + L('M32 -20q4 4 9 1', K.ink(), 2.4);
    return s;
  }

  return {
    id: 'ukraine', name: 'Ukraine', sky: '#A7DAF7', line: '#92CCEF', ground: '#F3D66B', ground2: '#8CBB52', house: '#FFF8E6',
    accent: '#C9483F', accent2: '#F29A8E', ink: INK, wallInk: INK, boardA: '#FFFBEF', boardB: '#F8EFD4',
    monument: cottage, props: [sunflower, dumplings, rooster, well],
    sky2: function () {
      var o = H.sun(1090, 112, 42) + H.cloud(310, 140, 1.1) + H.cloud(780, 110, 0.9) +
        H.hill(180, 690, 620, 160, '#A8CB62') + H.hill(720, 690, 700, 120, '#C2D465') + H.hill(1130, 690, 440, 200, '#9BC25C'), x;
      for (x = 300; x < 900; x += 74) o += L('M' + x + ' 690v-26', LEAF, 5) + C(x, 654, 14, YEL, 3) + C(x, 654, 6, SEED);
      return o;
    },
    pet: { move: 'fly', draw: stork }
  };
});
