/* Lithuania: the red castle on its lake island, a tall tree cake, a potato dumpling flying as an airship, a basketball squirrel, a pine on a dune and an elk calf for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#22332E', W = '#FFFFFF', BRICK = '#C9543F', BRICK2 = '#99392C', ROOF = '#E27A4C', WATER = '#4AB0D6', LEAF = '#3F8F52',
    CAKE = '#F2B84B', CAKE2 = '#FFE09A', DOUGH = '#F6E3B4', ELK = '#A5744B', CREAM = '#F5DFBE', SAND = '#F3D994';

  function castle(x, y, s) {
    var o = E(0, -14, 134, 20, LEAF, 3), i;
    function tower(tx, w, h) {
      return R(tx - w / 2, -h - 22, w, h, BRICK, 3) + P('M' + (tx - w / 2 - 8) + ' ' + (-h - 20) + 'L' + tx + ' ' + (-h - 66) + 'L' + (tx + w / 2 + 8) + ' ' + (-h - 20) + 'Z', ROOF, 3) +
        R(tx - 7, -h - 2, 14, 24, K.ink(), 0, 7);
    }
    o += R(-104, -88, 208, 66, BRICK, 3) + tower(-96, 48, 112) + tower(96, 48, 112) + tower(0, 72, 156) + H.face(0, -118, 1.4) + P('M-18 -22V-46Q0 -70 18 -46V-22Z', '#8A5A33', 3);
    for (i = 0; i < 4; i++) o += R(-70 + i * 16 + (i > 1 ? 92 : 0), -70, 9, 18, K.ink(), 0, 4);
    o += L('M-62 -34h16M40 -40h16M-28 -92h16M16 -80h14', BRICK2, 4);
    o += P('M-134 -8q17 -10 34 0t34 0t33 0t33 0t34 0t33 0t33 0t34 0V4H-134Z', WATER, 3);
    return G(x, y, s, o);
  }
  // sakotis: the spiky cake baked on a spit
  function cake(x, y, s) {
    var o = E(0, -6, 36, 8, W, 3), i, w, yy;
    for (i = 0; i < 6; i++) { w = 30 - i * 3.6; yy = -8 - i * 14; o += P('M' + (-w) + ' ' + yy + 'L' + (-w - 12) + ' ' + (yy - 7) + 'L' + (-w + 3) + ' ' + (yy - 14) + 'H' + (w - 3) + 'L' + (w + 12) + ' ' + (yy - 7) + 'L' + w + ' ' + yy + 'Z', i % 2 ? CAKE2 : CAKE, 2.6); }
    return G(x, y, s, o + H.face(0, -30, 1));
  }
  // a cepelinas that really is an airship
  function airship(x, y, s) {
    return G(x, y, s, L('M-14 -36L-10 -18M14 -36L10 -18', K.ink(), 2.5) + R(-18, -20, 36, 18, BRICK, 3, 7) + C(-7, -12, 3.5, W, 1.6) + C(7, -12, 3.5, W, 1.6) +
      K.live('wag', P('M-42 -58L-58 -76Q-50 -58 -58 -40Z', LEAF, 2.6)) + P('M-46 -58C-30 -92 30 -92 46 -58C30 -24 -30 -24 -46 -58Z', DOUGH, 3) + H.face(8, -58, 1.15) +
      E(-22, -72, 9, 5, W) + E(2, -84, 12, 6, W, 2.4) + L('M2 -84q2 -10 10 -10', LEAF, 3));
  }
  function squirrel(x, y, s) {
    return G(x, y, s, K.live('wag', P('M-10 -4C-48 0 -50 -52 -24 -68C-30 -46 -10 -40 -8 -20Z', '#D9722F', 3)) + E(0, -22, 18, 21, '#D9722F', 3) + E(2, -18, 9, 13, CREAM, 2) +
      P('M-10 -54L-12 -76L2 -62ZM16 -54L20 -76L6 -62Z', '#D9722F', 2.6) + C(3, -48, 18, '#D9722F', 3) + H.eye(-3, -51, 6) + H.eye(12, -51, 6) + L('M0 -40q5 4 10 0', K.ink(), 2.4) +
      C(30, -24, 16, '#F08C2E', 3) + L('M14 -24h32M30 -40v32M20 -36q9 12 0 24M40 -36q-9 12 0 24', K.ink(), 2) + L('M8 -26l9 2', '#D9722F', 6) + E(-8, -3, 9, 5, '#D9722F', 2.4) + E(12, -3, 9, 5, '#D9722F', 2.4));
  }
  function pine(x, y, s) {
    return G(x, y, s, P('M-42 0Q-10 -30 42 0Z', SAND, 3) + L('M2 -12Q-6 -40 4 -66', '#8A5A33', 9) + E(-14, -54, 22, 12, LEAF, 3) + E(18, -66, 22, 12, LEAF, 3) + E(0, -82, 26, 15, LEAF, 3) + H.face(0, -82, 0.75));
  }
  function elk() {
    var s = L('M-24 26V46M-10 28V46M14 28V46M28 26V46', K.ink(), 10) + L('M-24 26V44M-10 28V44M14 28V44M28 26V44', ELK, 5);
    s += K.live('wag', P('M-34 6L-50 -4L-36 18Z', ELK, 3)) + E(-4, 16, 36, 22, ELK, 3.5) + E(-8, 24, 20, 11, CREAM);
    s += K.live('flap', P('M12 -44C-8 -38 -16 -52 -12 -64L-4 -52L-2 -66L6 -52L14 -58ZM38 -44C58 -38 66 -52 62 -64L54 -52L52 -66L44 -52L36 -58Z', '#E5C58E', 3));
    s += E(5, -34, 9, 14, ELK, 3) + E(45, -34, 9, 14, ELK, 3) + E(25, -18, 23, 25, ELK, 3.5) + E(27, -1, 19, 13, CREAM, 3);
    s += H.eye(17, -24, 7) + H.eye(34, -24, 7) + C(20, -3, 2.6, K.ink()) + C(35, -3, 2.6, K.ink()) + L('M22 5q6 4 12 0', K.ink(), 2.4);
    return G(0, 9, 1, s + E(8, -11, 5, 3.5, '#FF8E9E') + E(44, -11, 4, 3.5, '#FF8E9E'));
  }

  return {
    id: 'lithuania', name: 'Lithuania', sky: '#BFE6E4', line: '#A8DBD9', ground: '#EBDD9C', ground2: '#83B264', house: '#FFF9EA',
    accent: '#2F8A63', accent2: '#7CC4A0', ink: INK, wallInk: INK, boardA: '#F5FBF6', boardB: '#E5F2E9',
    monument: castle, props: [cake, airship, squirrel, pine],
    sky2: function () {
      var o = H.sun(1090, 112, 42) + H.cloud(320, 130, 1.1) + H.cloud(830, 170, 0.8) + G(640, 190, 1.2, airship(0, 0, 1)) +
        H.hill(200, 660, 560, 130, '#7EB06A') + H.hill(800, 660, 640, 100, '#94BF72');
      return o + P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', WATER, 3) + L('M380 668h50M700 662h60M900 678h40', W, 4);
    },
    pet: { move: 'hop', draw: elk }
  };
});
