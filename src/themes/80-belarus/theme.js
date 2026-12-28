/* Belarus: a brick castle with white niches, cornflowers, a stack of potato pancakes, a birch, a busy beaver and a bison calf for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2A2A45', W = '#FFFFFF', BRICK = '#C8603F', ROOF = '#A8412F', NICHE = '#FFF3DF', BLUE = '#4A6FE0', LEAF = '#4F9A4C',
    CAKE = '#EDAA45', CRUST = '#B9742A', BEAVER = '#96603C', BISON = '#8B5A3C', MANE = '#5E3826', CREAM = '#EBCBA3';

  function castle(x, y, s) {
    var o = R(-88, -108, 176, 108, BRICK, 3) + P('M-94 -106L-70 -148H70L94 -106Z', ROOF, 3), i, k;
    for (k = -1; k < 2; k += 2) {
      o += R(k * 100 - 30, -164, 60, 164, BRICK, 3) + P('M' + (k * 100 - 36) + ' -162L' + (k * 100) + ' -238L' + (k * 100 + 36) + ' -162Z', ROOF, 3) +
        C(k * 100, -242, 5, '#FFD83D', 2);
      for (i = 0; i < 2; i++) o += R(k * 100 - 18, -148 + i * 60, 36, 38, NICHE, 2.4, 17) + R(k * 100 - 6, -136 + i * 60, 12, 24, INK, 0, 6);
      o += R(k * 100 - 30, -30, 60, 8, NICHE, 2);
    }
    for (i = -2; i < 3; i++) o += R(i * 30 - 9, -98, 18, 30, NICHE, 2.4, 9);
    o += P('M-24 0V-28Q0 -56 24 -28V0Z', '#7A4A2C', 3) + L('M0 -40V-2', K.ink(), 2.4) + H.face(0, -127, 1.2);
    return G(x, y, s, o);
  }
  function cornflower(x, y, s) {
    var o = L('M0 0V-52M0 -18Q-18 -22 -22 -38', LEAF, 6) + E(14, -22, 15, 6, LEAF, 2.6), i, a, px, py;
    for (i = 0; i < 9; i++) { a = i * Math.PI * 2 / 9; px = Math.cos(a) * 25; py = -68 + Math.sin(a) * 25; o += C(px, py, 9, BLUE, 2.4); }
    return G(x, y, s, o + C(0, -68, 21, '#8FA8F5', 3) + H.face(0, -67, 0.95) + C(-22, -40, 8, BLUE, 2.4));
  }
  // draniki with a spoonful of sour cream
  function draniki(x, y, s) {
    var o = E(0, -8, 46, 10, W, 3) + E(0, -18, 36, 11, CAKE, 3) + E(2, -33, 34, 11, CAKE, 3), i;
    o += E(-1, -52, 34, 18, CAKE, 3) + L('M-28 -18l6 3M20 -17l8 -2M-22 -34l7 2M24 -32l6 -2', CRUST, 3) + H.face(-1, -50, 1.05);
    o += P('M-18 -66C-22 -80 -8 -78 -6 -84C4 -94 8 -80 18 -76C26 -68 12 -66 0 -68Z', W, 3);
    for (i = 0; i < 2; i++) o += E(-30 + i * 62, -74, 6, 10, LEAF, 2);
    return G(x, y, s, o);
  }
  function birch(x, y, s) {
    return G(x, y, s, R(-12, -70, 24, 70, W, 3, 3) + L('M-10 -56h9M2 -42h8M-10 -14h10M3 -8h7', K.ink(), 3) + C(-20, -72, 18, '#86BE4E', 3) + C(20, -72, 18, '#86BE4E', 3) + C(0, -88, 25, '#86BE4E', 3) + H.face(0, -28, 0.55));
  }
  function beaver(x, y, s) {
    return G(x, y, s, K.live('wag', E(-32, -10, 22, 10, MANE, 3) + L('M-46 -14l16 10M-36 -18l16 12', BEAVER, 2)) + E(0, -26, 24, 26, BEAVER, 3) + E(2, -20, 13, 16, CREAM, 2.4) +
      C(-16, -74, 8, BEAVER, 3) + C(18, -74, 8, BEAVER, 3) + C(1, -58, 23, BEAVER, 3) + H.eye(-7, -63, 6) + H.eye(10, -63, 6) + E(1, -51, 7, 5, MANE, 2) + R(-6, -46, 7, 11, W, 2, 2) + R(1, -46, 7, 11, W, 2, 2) +
      // the log it has been nibbling
      R(8, -30, 36, 14, '#C99257', 3, 4) + E(44, -23, 5, 7, CREAM, 2) + E(12, -22, 7, 6, BEAVER, 2.4) + E(-10, -2, 10, 5, MANE, 2.4) + E(14, -2, 10, 5, MANE, 2.4));
  }
  function bison() {
    var s = L('M-30 24V44M-14 28V46M10 28V46M26 24V44', K.ink(), 13) + L('M-30 24V42M-14 28V44M10 28V44M26 24V42', BISON, 8);
    s += K.live('wag', L('M-40 4Q-58 4 -56 22', K.ink(), 5) + C(-56, 26, 7, MANE, 3)) + E(-12, 10, 36, 25, BISON, 3.5);
    s += P('M-12 -18C-10 -46 20 -58 38 -44C60 -48 70 -24 58 -10C66 14 40 36 18 26C-6 30 -18 8 -12 -18Z', MANE, 3.5);
    s += P('M2 -30Q-16 -36 -10 -56Q-2 -42 12 -40ZM52 -30Q70 -36 64 -56Q56 -42 42 -40Z', CREAM, 3) + E(27, -10, 24, 26, BISON, 3.5) + E(27, 6, 18, 12, CREAM, 3);
    s += H.eye(19, -16, 7) + H.eye(36, -16, 7) + C(21, 4, 2.8, K.ink()) + C(33, 4, 2.8, K.ink()) + L('M21 11q6 4 12 0', K.ink(), 2.4) + E(9, -3, 5, 3.5, '#FF8E9E') + E(45, -3, 5, 3.5, '#FF8E9E');
    // a cornflower behind one ear
    var i, a; for (i = 0; i < 6; i++) { a = i * Math.PI / 3; s += C(48 + Math.cos(a) * 8, -38 + Math.sin(a) * 8, 5, BLUE, 2); }
    return s + C(48, -38, 5, '#FFD83D', 2);
  }

  return {
    id: 'belarus', name: 'Belarus', sky: '#C9DBFA', line: '#B3CBF5', ground: '#EEDD8E', ground2: '#7FAE57', house: '#FFF8EC',
    accent: '#4A62C4', accent2: '#96A8EC', ink: INK, wallInk: INK, boardA: '#F7F8FF', boardB: '#E8ECFB',
    monument: castle, props: [cornflower, draniki, birch, beaver],
    sky2: function () {
      var o = H.sun(1090, 112, 42) + H.cloud(300, 130, 1.1) + H.cloud(800, 120, 0.9) +
        H.hill(200, 690, 660, 150, '#A4C762') + H.hill(770, 690, 720, 110, '#C0D170'), x;
      for (x = 320; x < 920; x += 52) o += L('M' + x + ' 692v-24', LEAF, 4) + C(x, 664, 9, BLUE, 2.4) + C(x, 664, 3, W);
      return o;
    },
    pet: { move: 'hop', draw: bison }
  };
});
