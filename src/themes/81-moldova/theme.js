/* Moldova: the round stone fortress of Soroca, grapes, a warm pie, a carved well, a goose in a wreath of vine leaves, and a hedgehog for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2E2440', W = '#FFFFFF', STONE = '#F3E2BC', STONE2 = '#D6BC8A', ROOF = '#B5563F', WOOD = '#A8703D', GRAPE = '#8A55B8',
    GRAPE2 = '#A976D1', LEAF = '#5C9E45', CRUST = '#E3A54A', DOUGH = '#FFE2A0', BEAK = '#F6962E', SPINE = '#8A6446', CREAM = '#FFE9C6';

  function tower(x, w, h) {
    var o = R(x - w / 2, -h, w, h, STONE, 3), i;
    for (i = 0; i < 4; i++) o += R(x - w / 2 + i * w / 4 + 2, -h - 14, w / 4 - 6, 16, STONE, 3);
    return o + R(x - 6, -h + 24, 12, 26, INK, 0, 6) + L('M' + (x - w / 2 + 8) + ' ' + (-h + 70) + 'h18M' + (x + 6) + ' -30h18', STONE2, 4);
  }
  function fortress(x, y, s) {
    var o = R(-110, -110, 220, 110, STONE2, 3), i;
    for (i = 0; i < 9; i++) o += R(-108 + i * 25, -124, 15, 16, STONE2, 3);
    o += tower(-100, 62, 160) + tower(100, 62, 160) + tower(0, 84, 190);
    o += P('M-20 0V-44Q0 -70 20 -44V0Z', WOOD, 3) + L('M0 -56V0', K.ink(), 2.4) + H.face(0, -112, 1.3);
    o += E(-118, -6, 24, 14, LEAF, 3) + E(118, -6, 24, 14, LEAF, 3);
    return G(x, y, s, o);
  }
  function grapes(x, y, s) {
    var o = L('M-28 0V-86M28 0V-86M-36 -84H36', WOOD, 7), rows = [[-24, -8, 8, 24], [-16, 0, 16], [-8, 8], [0]], i, j;
    for (i = 0; i < rows.length; i++) for (j = 0; j < rows[i].length; j++) o += C(rows[i][j], -58 + i * 14, 10, j % 2 ? GRAPE2 : GRAPE, 2.6);
    o += P('M-4 -72Q-36 -76 -30 -96Q-12 -100 0 -80Q12 -102 32 -94Q34 -74 4 -72Z', LEAF, 2.8) + H.face(0, -44, 0.8);
    return G(x, y, s, o);
  }
  function pie(x, y, s) {
    var o = E(0, -8, 44, 10, W, 3) + P('M-38 -14C-42 -62 42 -62 38 -14Z', DOUGH, 3);
    o += L('M-36 -18q6 -10 12 0t13 0t13 0t13 0t12 0t10 0', CRUST, 5) + L('M-18 -44l10 -6M2 -48l12 2', CRUST, 4) + H.face(0, -30, 1);
    return G(x, y, s, o + L('M-10 -58q-7 -8 1 -16M12 -58q-7 -8 1 -16', K.ink(), 2.6));
  }
  function well(x, y, s) {
    var o = L('M-30 -30V-70M30 -30V-70', K.ink(), 9) + L('M-30 -30V-70M30 -30V-70', WOOD, 4) + P('M-48 -66L0 -102L48 -66Z', ROOF, 3) + C(0, -102, 5, STONE, 2.4);
    o += L('M-40 -66q8 8 16 0t16 0t16 0t16 0t16 0', CREAM, 4) + L('M0 -66V-52', K.ink(), 2.4) + P('M-10 -52H10L7 -36H-7Z', WOOD, 3);
    o += R(-36, -34, 72, 34, STONE, 3, 5) + L('M-34 -22H34M-34 -11H34M-12 -32v10M12 -22v11M-20 -11v9', STONE2, 3);
    return G(x, y, s, o);
  }
  // a goose that wears the vine like a crown
  function goose(x, y, s) {
    var o = L('M-10 -10V0M10 -10V0', BEAK, 5) + K.live('wag', P('M-28 -30L-46 -44L-30 -16Z', W, 3)) + E(-2, -26, 32, 20, W, 3) + L('M-18 -28q12 14 28 2', K.ink(), 2.4);
    o += P('M10 -34Q22 -48 14 -66L32 -68Q40 -40 24 -20Z', W) + L('M10 -34Q22 -48 14 -66M32 -68Q40 -40 24 -22', K.ink(), 3) + C(24, -70, 15, W, 3) + P('M36 -74L54 -66L35 -61Z', BEAK, 2.6);
    o += H.eye(20, -73, 5) + H.eye(31, -73, 5) + E(10, -86, 9, 5, LEAF, 2.4) + E(26, -89, 9, 5, LEAF, 2.4) + E(40, -84, 8, 5, LEAF, 2.4) + C(14, -80, 5, GRAPE, 2) + C(34, -82, 5, GRAPE2, 2);
    return G(x, y, s, o);
  }
  function hedgehog() {
    var s = L('M-24 30v10M-6 34v9M20 34v9M36 30v10', INK, 8);
    s += K.live('wag', P('M-52 28L-64 14L-52 8L-62 -10L-44 -10L-48 -30L-28 -24L-24 -46L-8 -32L4 -50L14 -32L32 -42L32 -22L46 -18L40 30Q0 46 -52 28Z', SPINE, 3.5));
    s += L('M-40 4l8 6M-28 -14l6 8M-8 -22l3 9M-30 18l9 3', CREAM, 3);
    s += P('M6 -14C36 -26 52 -4 66 14C60 24 56 24 52 26C40 42 4 40 0 18C-4 4 -2 -8 6 -14Z', CREAM, 3.5) + C(12, -16, 9, CREAM, 3) + C(66, 15, 6, INK);
    s += H.eye(20, 0, 7) + H.eye(38, 0, 7) + E(15, 15, 5, 3.5, '#FF8E9E') + L('M32 17q6 7 14 1', INK, 2.6);
    // the grapes it carries home
    s += C(-26, -38, 9, GRAPE, 2.4) + C(-12, -42, 9, GRAPE2, 2.4) + C(-20, -28, 9, GRAPE, 2.4) + E(-14, -53, 10, 6, LEAF, 2.4);
    return G(-3, 3, 0.9, s);
  }

  return {
    id: 'moldova', name: 'Moldova', sky: '#B5DEF4', line: '#A0D0EC', ground: '#E9D78C', ground2: '#93BE5A', house: '#FFF8E8',
    accent: '#8B4FA8', accent2: '#C99BDB', ink: INK, wallInk: INK, boardA: '#FBF7FE', boardB: '#F1E9F7',
    monument: fortress, props: [grapes, pie, well, goose],
    sky2: function () {
      var o = H.sun(1090, 110, 42) + H.cloud(300, 130, 1.1) + H.cloud(820, 160, 0.8) +
        H.hill(200, 690, 640, 150, '#A9CB63') + H.hill(760, 690, 720, 115, '#C0D46A') + H.hill(1140, 690, 440, 190, '#9CC25C'), x;
      for (x = 320; x < 900; x += 58) o += L('M' + x + ' 690v-34', WOOD, 5) + C(x - 6, 660, 9, LEAF, 2.4) + C(x + 7, 663, 8, LEAF, 2.4) + C(x, 674, 6, GRAPE);
      return o;
    },
    pet: { move: 'hop', draw: hedgehog }
  };
});
