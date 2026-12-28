/* Ireland: the green cliffs with a little tower, a thatched cottage, a harp, a sheep in a very long jumper, soda bread, and a sheepdog puppy. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#14402F', W = '#FFFFFF', ROCK = '#A88F78', ROCK2 = '#856C58', STONE = '#D9D3C4', GRASS = '#62B25A', GRASS2 = '#3F8F4C',
    THATCH = '#E8B64C', DOOR = '#D9544A', GOLD = '#FFC93C', WOOL = '#FFF8EC', DARK = '#3F3A45', BREAD = '#C98B46', JUMPER = '#8A6FD1', SEA = '#3FA7C4';

  function cliffs(x, y, s) {
    var o = P('M-132 0V-96Q-96 -112 -68 -98L-60 -62Q-44 -76 -26 -68L-16 -138Q50 -162 132 -138V0Z', ROCK, 3);
    o += L('M-118 -78v62M-92 -84v50M-48 -50v36M2 -122v94M34 -132v70M70 -130v104M106 -132v72', ROCK2, 6);
    o += P('M-132 -96Q-96 -112 -68 -98L-69 -88Q-100 -96 -132 -82ZM-16 -138Q50 -162 132 -138V-122Q90 -134 70 -124Q48 -138 24 -124Q4 -132 -18 -122Z', GRASS, 3);
    o += R(42, -224, 40, 76, STONE, 3) + P('M38 -224v-18h12v8h9v-8h12v8h9v-8h8v18Z', STONE, 3) + P('M54 -150v-20q8 -12 16 0v20Z', DARK, 2.4) + H.face(62, -198, 0.7);
    return G(x, y, s, o + L('M-132 -4q11 -10 22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0', SEA, 7));
  }
  function cottage(x, y, s) {
    return G(x, y, s * 0.85, R(18, -84, 12, 24, STONE, 3) + R(-34, -48, 68, 48, WOOL, 3) + P('M-46 -42Q-38 -84 0 -86Q38 -84 46 -42Q23 -50 0 -42Q-23 -50 -46 -42Z', THATCH, 3) + L('M-28 -60l-6 10M-8 -68l-4 14M14 -68l4 14M30 -60l6 10', K.ink(), 2) +
      R(-9, -30, 18, 30, DOOR, 2.6, 8) + R(-28, -32, 13, 13, '#8FD0F4', 2.4, 2) + R(15, -32, 13, 13, '#8FD0F4', 2.4, 2) + C(4, -14, 2, GOLD) + H.face(0, -40, 0.45));
  }
  function harp(x, y, s) {
    return G(x, y, s, L('M-12 -16V-66M0 -20V-68M12 -30V-74M23 -40V-78', K.ink(), 2.2) +
      P('M-30 0V-80Q-28 -94 -14 -86Q6 -64 26 -82Q40 -90 40 -76Q30 -34 -10 -6V0Z M-20 -12V-72Q4 -54 30 -72Q22 -40 -20 -12Z', GOLD, 3, ' fill-rule="evenodd"') +
      R(-36, -8, 34, 8, GOLD, 3, 3) + H.face(-25, -48, 0.3) + P('M22 -96v-14l14 -4v14', 'none', 2.6) + E(19, -96, 5, 4, K.ink()) + E(33, -100, 5, 4, K.ink()));
  }
  // the joke: a sheep whose jumper is far too long, with the wool still on the needles
  function sheep(x, y, s) {
    return G(x, y, s * 0.85, L('M-20 -18V-2M16 -18V-2', K.ink(), 10) + P('M-36 -30C-50 -48 -30 -68 -16 -60C-10 -76 18 -74 20 -58C40 -62 44 -38 34 -32Z', WOOL, 3) +
      P('M-36 -38Q0 -28 34 -38L40 -6Q22 2 12 -8H-32Q-40 -20 -36 -38Z', JUMPER, 3) + L('M-30 -26q8 6 16 0t16 0t16 0t14 0', W, 3) +
      E(28, -56, 17, 19, DARK, 3) + E(11, -64, 9, 5, DARK, 2.6) + E(46, -64, 9, 5, DARK, 2.6) + C(28, -74, 10, WOOL, 2.6) + H.eye(22, -58, 5.5) + H.eye(35, -58, 5.5) + L('M22 -46q6 5 12 0', W, 2.4) +
      L('M40 -6Q56 -2 52 -14', JUMPER, 3) + C(54, -20, 9, JUMPER, 2.6) + L('M48 -32l14 22M62 -30l-16 18', K.ink(), 2.4));
  }
  function bread(x, y, s) {
    return G(x, y, s, P('M-40 0C-50 -34 -28 -56 0 -56C28 -56 50 -34 40 0Z', BREAD, 3) + L('M-22 -48Q0 -40 22 -48M0 -56V-38', WOOL, 5) + H.face(0, -20, 1) + R(24, -14, 26, 14, '#FFE06B', 3, 3));
  }
  function puppy() {
    var s = L('M-32 20V40M-16 24V40M14 24V40M28 20V40', K.ink(), 14) + L('M-32 20V39M-16 24V39M14 24V39M28 20V39', W, 8);
    s += K.live('wag', P('M-38 6C-60 2 -66 -20 -54 -30C-52 -16 -42 -12 -30 -8Z', DARK, 3.5) + C(-55, -26, 5, W));
    s += E(-4, 10, 40, 23, DARK, 3.5) + P('M6 -8Q34 -4 34 20Q20 34 4 30Z', W, 3);
    s += E(22, -20, 27, 25, DARK, 3.5) + P('M22 -44Q14 -20 8 -8Q22 6 44 -2Q42 -16 30 -20Z', W, 2.4) + E(34, -7, 17, 12, W, 3) + E(46, -12, 7, 5, K.ink());
    s += P('M4 -38Q-22 -42 -12 -12Q0 -16 10 -28ZM34 -44Q52 -54 52 -26Q42 -28 38 -34Z', DARK, 3.5) + H.eye(14, -23, 8) + H.eye(35, -25, 8);
    s += P('M32 0q4 14 10 0Z', '#FF8E9E', 2.4) + L('M28 -1q10 5 18 -1', K.ink(), 2.4) + E(16, -8, 5, 3.5, '#FF8E9E') + L('M-4 6Q12 14 26 6', DOOR, 7);
    return s;
  }

  return {
    id: 'ireland', name: 'Ireland', sky: '#BFE3F4', line: '#ACD8EE', ground: '#A9D86E', ground2: GRASS2, house: '#FFF8E6',
    accent: GRASS2, accent2: THATCH, ink: INK, wallInk: INK, boardA: '#F4FBF3', boardB: '#E4F4E2',
    monument: cliffs, props: [cottage, harp, sheep, bread],
    sky2: function () {
      var s = '', cols = ['#E5604E', '#F6A23C', '#FFD83D', '#6CC067', '#4C9BE0', '#8A6FD1'], i, r, x, y;
      for (i = 0; i < 6; i++) { r = 330 - i * 17; s += L('M' + (600 - r) + ' 620A' + r + ' ' + r + ' 0 0 1 ' + (600 + r) + ' 620', cols[i], 17); }
      s += H.cloud(270, 610, 1.3) + H.cloud(930, 610, 1.3) + H.sun(1090, 110, 40) + H.cloud(330, 140, 1.1) + H.cloud(850, 180, 0.8);
      s += H.hill(380, 710, 500, 120, GRASS) + H.hill(820, 710, 520, 95, '#7FC566');
      // stone walls across the fields, and clover
      for (i = 0; i < 16; i++) s += E(300 + i * 40, 672 + (i % 2) * 4, 19, 10, STONE, 2.4);
      for (i = 0; i < 7; i++) { x = 360 + i * 78; y = 642 + (i % 3) * 9; s += C(x - 6, y, 6, GRASS2, 2) + C(x + 6, y, 6, GRASS2, 2) + C(x, y - 8, 6, GRASS2, 2); }
      return s;
    },
    pet: { move: 'hop', draw: puppy }
  };
});
