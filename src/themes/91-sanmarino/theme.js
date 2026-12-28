/* San Marino: three towers on a high ridge, a layered wafer cake, a bunch of grapes, an old stone gate,
   a snail that carries its own little tower, and a hedgehog for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2F2238', W = '#FFFFFF', STONE = '#F2DDB4', STONE2 = '#CFAE7E', ROCK = '#A9A39B', ROCK2 = '#837D78', GREEN = '#6BA357',
    ROOF = '#C8604A', CHOC = '#7A4A32', GRAPE = '#8E5BB5', SPIKE = '#8A6448', SKIN = '#FFE0BC', YEL = '#FFD83D';

  function tower(x, y, w, h) {
    var o = R(x - w / 2, y - h, w, h, STONE, 3) + R(x - w / 2 - 6, y - h - 12, w + 12, 14, STONE2, 3), i;
    for (i = 0; i < 4; i++) o += R(x - w / 2 - 6 + i * (w + 2) / 3, y - h - 22, 10, 11, STONE2, 2.6);
    o += P('M' + (x - w * 0.34) + ' ' + (y - h - 22) + 'L' + x + ' ' + (y - h - 56) + 'L' + (x + w * 0.34) + ' ' + (y - h - 22) + 'Z', ROOF, 3);
    // a feather on top of each tower
    o += L('M' + x + ' ' + (y - h - 56) + 'v-12', K.ink(), 3) + P('M' + x + ' ' + (y - h - 66) + 'q6 -18 22 -14q-4 14 -22 14Z', W, 2.4);
    return o + R(x - 6, y - h + 12, 12, 18, CHOC, 2.4, 6) + L('M' + (x - w / 2 + 6) + ' ' + (y - 14) + 'h12M' + (x + 2) + ' ' + (y - 24) + 'h12', STONE2, 4);
  }
  function mountain(x, y, s) {
    var o = P('M-140 0L-112 -68L-84 -88L-60 -78L-26 -122L14 -128L38 -86L64 -92L84 -106L112 -90L140 0Z', ROCK, 3);
    o += L('M-90 -68L-80 -20M-20 -106L-30 -44M20 -100L40 -40M86 -86L96 -40', ROCK2, 6) + P('M-140 0Q-96 -56 -40 -30Q14 -62 64 -32Q112 -50 140 0Z', GREEN, 3);
    o += tower(-86, -84, 36, 56) + tower(-4, -124, 44, 68) + tower(86, -100, 32, 52);
    return G(x, y, s * 0.9, o);
  }
  function cake(x, y, s) {
    var o = E(0, -7, 46, 9, W, 3), i;
    for (i = 0; i < 4; i++) o += R(-34, -20 - i * 11, 68, 11, i % 2 ? '#EFC67E' : CHOC, 2.6, 4);
    o += R(-34, -64, 68, 13, CHOC, 3, 6) + H.face(0, -34, 0.9);
    for (i = 0; i < 3; i++) o += P('M' + (-27 + i * 20) + ' -63l7 -15l7 15Z', '#EFC67E', 2.6);
    return G(x, y, s, o);
  }
  function grapes(x, y, s) {
    var o = '', rows = [[-24, -62], [0, -64], [24, -62], [-13, -42], [13, -42], [0, -22]], i;
    for (i = 0; i < rows.length; i++) o += C(rows[i][0], rows[i][1], 15, GRAPE, 3) + C(rows[i][0] - 5, rows[i][1] - 5, 3.5, '#C9A6E4');
    o += C(0, -46, 17, GRAPE, 3) + H.face(0, -46, 0.8) + L('M0 -74q0 -10 8 -14', CHOC, 5) + P('M6 -82Q26 -96 40 -78Q24 -70 6 -82Z', GREEN, 3);
    return G(x, y, s, o);
  }
  function gate(x, y, s) {
    var o = R(-40, -68, 80, 68, STONE, 3) + P('M-22 0V-30Q0 -58 22 -30V0Z', CHOC, 3) + L('M0 -44V0', K.ink(), 2.4) + C(-6, -18, 2.6, YEL) + C(6, -18, 2.6, YEL), i;
    for (i = 0; i < 4; i++) o += R(-40 + i * 23, -82, 11, 15, STONE2, 3);
    return G(x, y, s, o + L('M-34 -56h16M14 -54h18M-36 -10h10M28 -26h8', STONE2, 4));
  }
  function snail(x, y, s) {
    var o = P('M-46 0Q-38 -16 -10 -14H14Q14 -40 30 -44Q48 -44 46 -24Q44 -4 30 0Z', '#B9D77A', 3);
    o += L('M28 -42L22 -62M40 -40L46 -60', K.ink(), 3) + H.eye(22, -65, 6) + H.eye(46, -63, 6) + L('M31 -26q6 5 11 0', K.ink(), 2.6) + E(28, -30, 4, 3, '#FF8E9E');
    o += C(-10, -34, 25, '#F2A65A', 3) + L('M-10 -34a6 6 0 1 1 8 6a14 14 0 1 1 -16 -18a20 20 0 0 1 32 8', K.ink(), 2.6);
    o += K.live('wag', R(-22, -82, 22, 26, STONE, 2.6) + R(-25, -88, 7, 8, STONE2, 2) + R(-14, -88, 7, 8, STONE2, 2) + R(-4, -88, 7, 8, STONE2, 2) + R(-15, -74, 8, 12, CHOC, 2, 4));
    return G(x, y, s, o);
  }
  function hedgehog() {
    var d = 'M-48 30L-58 14L-46 8L-60 -10L-44 -12L-52 -34L-33 -30L-32 -50L-16 -40L-6 -56L6 -42L22 -52L26 -36L44 -38L40 -20L56 -14L42 -2L40 30Z';
    var s = K.live('wag', P(d, SPIKE, 3.5)) + L('M-38 -6l8 6M-30 -26l8 7M-12 -36l4 9M10 -34l-2 9M-42 14l9 3', '#C9A27E', 3.5);
    s += E(4, 10, 34, 30, SKIN, 3.5) + E(-16, 40, 13, 8, SKIN, 3) + E(24, 40, 13, 8, SKIN, 3);
    s += H.eye(-6, 0, 9) + H.eye(20, 0, 9) + E(8, 14, 7, 5.5, K.ink()) + C(10, 12, 2, W) + P('M0 23q8 11 16 0Z', '#FF7D8E', 2.4);
    s += E(-20, 15, 6, 4, '#FF8E9E') + E(34, 15, 5, 4, '#FF8E9E');
    // a strawberry saved on its spikes for later
    s += P('M-30 -48Q-44 -62 -32 -68Q-24 -74 -18 -66Q-14 -56 -30 -48Z', '#E5484D', 2.6) + P('M-34 -70l8 2l4 -7l2 9Z', GREEN, 2);
    return s;
  }

  return {
    id: 'sanmarino', name: 'San Marino', sky: '#FFD9B8', line: '#F8C69C', ground: '#C3D484', ground2: '#8DAF5C', house: '#FFF3E0',
    accent: '#7A4A8F', accent2: '#C195D2', ink: INK, wallInk: INK, boardA: '#FFF9F3', boardB: '#FAEDE1',
    monument: mountain, props: [cake, grapes, gate, snail],
    sky2: function () {
      var o = H.sun(1090, 110, 42) + H.cloud(320, 130, 1.1) + H.cloud(830, 185, 0.8) + H.hill(330, 710, 560, 230, '#B9C98E') + H.hill(740, 710, 620, 170, '#A7C07A') +
        H.hill(980, 710, 420, 220, '#B9C98E'), i;
      for (i = 0; i < 6; i++) o += L('M' + (400 + i * 90) + ' 660l40 -20', '#7E9C52', 8);
      return o;
    },
    pet: { move: 'hop', draw: function () { return G(1, 7, 0.88, hedgehog()); } }
  };
});
