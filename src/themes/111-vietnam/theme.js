/* Vietnam: green limestone islands and a boat with orange sails, a bowl of pho, bamboo, a lotus, a duck with too many watermelons and a water buffalo. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#173B3A', W = '#FFFFFF', ROCK = '#A9B6B0', LEAF = '#3F9E5A', LEAF2 = '#86C552', SAIL = '#F4802E', WOOD = '#9A5B34', SEA = '#37B3BD',
    RED = '#DD4B47', PINK = '#FF9DBB', YEL = '#FFD548', BUFF = '#8D93A8', STRAW = '#F1D58A', CREAM = '#FFF0CF';

  function island(cx, w, h) {
    return P('M' + (cx - w) + ' -14Q' + (cx - w * 0.9) + ' ' + (-h) + ' ' + cx + ' ' + (-h) + 'Q' + (cx + w * 0.9) + ' ' + (-h) + ' ' + (cx + w) + ' -14Z', ROCK, 3) +
      P('M' + (cx - w * 0.82) + ' ' + (-h * 0.65) + 'Q' + (cx - w * 0.7) + ' ' + (-h - 8) + ' ' + cx + ' ' + (-h - 8) + 'Q' + (cx + w * 0.7) + ' ' + (-h - 8) + ' ' + (cx + w * 0.82) + ' ' + (-h * 0.65) +
      'q' + (-w * 0.27) + ' -14 ' + (-w * 0.55) + ' 0q' + (-w * 0.27) + ' 16 ' + (-w * 0.55) + ' 0q' + (-w * 0.27) + ' -14 ' + (-w * 0.54) + ' 0Z', LEAF, 3);
  }
  function monument(x, y, s) {
    var o = island(-72, 54, 196) + island(78, 46, 232) + H.face(-72, -122, 1.2) + H.face(78, -152, 1.1);
    // the boat in front
    o += L('M-26 -44V-138M36 -44V-112', K.ink(), 5) + P('M-22 -136Q34 -122 22 -60H-22Z', SAIL, 3.5) + L('M-22 -112H27M-22 -88H27', K.ink(), 2.4) +
      P('M40 -110Q76 -96 68 -56H40Z', SAIL, 3.5) + L('M40 -84H70', K.ink(), 2.4) +
      P('M-78 -48H-52V-32H62L86 -52Q80 -8 52 -6H-52Q-72 -12 -78 -48Z', WOOD, 3.5) + L('M-66 -22H70', YEL, 5);
    o += P('M-132 -14q22 -12 44 0t44 0t44 0t44 0t44 0t44 0V0H-132Z', SEA, 3);
    return G(x, y, s, o);
  }
  function pho(x, y, s) {
    return G(x, y, s, K.live('wag', L('M-18 -54q-10 -10 0 -18q10 -8 0 -16M6 -56q-10 -10 0 -18', W, 6)) + L('M10 -40L46 -84M20 -38L54 -76', K.ink(), 8) + L('M10 -40L46 -84M20 -38L54 -76', STRAW, 3.5) +
      E(0, -40, 42, 12, CREAM, 3) + L('M-30 -40q8 -6 16 0t16 0t16 0', YEL, 3.5) + E(-14, -45, 8, 4, LEAF, 2) + E(16, -43, 8, 4, '#E58B72', 2) +
      P('M-42 -40H42Q38 -8 16 -6L14 0H-14L-16 -6Q-38 -8 -42 -40Z', RED, 3) + H.face(0, -23, 0.9));
  }
  function bamboo(x, y, s) {
    var o = '', a = [[-18, -86], [2, -100], [21, -72]], i, k;
    for (i = 0; i < 3; i++) {
      o += R(a[i][0] - 6, a[i][1], 12, -a[i][1], LEAF2, 3, 3);
      for (k = -22; k > a[i][1]; k -= 24) o += L('M' + (a[i][0] - 6) + ' ' + k + 'h12', K.ink(), 2.6);
    }
    o += P('M7 -90Q28 -108 42 -94Q24 -86 7 -90Z', LEAF, 2.6) + P('M-23 -76Q-42 -94 -52 -76Q-36 -70 -23 -76Z', LEAF, 2.6) + P('M26 -62Q44 -70 50 -52Q34 -50 26 -62Z', LEAF, 2.6);
    return G(x, y, s, o + H.face(2, -46, 0.45));
  }
  function lotus(x, y, s) {
    return G(x, y, s, E(0, -9, 44, 11, LEAF, 3) + P('M-6 -18Q-48 -20 -42 -54Q-18 -50 -6 -18ZM6 -18Q48 -20 42 -54Q18 -50 6 -18Z', PINK, 3) +
      P('M0 -18Q-34 -40 -18 -70Q-2 -54 0 -18ZM0 -18Q34 -40 18 -70Q2 -54 0 -18Z', '#FFBDD1', 3) + P('M0 -14C-26 -30 -20 -62 0 -82C20 -62 26 -30 0 -14Z', PINK, 3) + H.face(0, -42, 0.8));
  }
  // a duck on a scooter, carrying rather a lot of watermelons
  function scooter(x, y, s) {
    function melon(cx, cy) { return E(cx, cy, 17, 14, LEAF, 3) + L('M' + (cx - 7) + ' ' + (cy - 12) + 'q-5 12 0 24M' + (cx + 4) + ' ' + (cy - 13) + 'q6 13 0 26', LEAF2, 3.5); }
    return G(x, y, s, melon(-34, -44) + melon(-30, -68) + melon(-40, -90) + P('M-46 -18Q-40 -36 -14 -32H16L24 -52H34L40 -16Z', SEA, 3) + L('M29 -52L22 -66H34', K.ink(), 5) +
      E(0, -44, 15, 14, W, 3) + C(8, -68, 14, W, 3) + H.eye(8, -71, 5) + H.eye(19, -71, 4.5) + P('M18 -66q18 0 14 8q-8 3 -15 -2Z', SAIL, 2.6) + L('M2 -42q12 2 22 -12', K.ink(), 4) +
      C(-28, -10, 11, K.ink()) + C(-28, -10, 4, W) + C(30, -10, 11, K.ink()) + C(30, -10, 4, W));
  }
  function buffalo() {
    var s = E(-12, 14, 38, 24, BUFF, 3.5) + K.live('wag', L('M-48 6Q-60 10 -56 24', K.ink(), 6));
    s += P('M-6 -30Q-30 -40 -26 -60Q-12 -44 8 -44ZM44 -30Q62 -40 56 -60Q46 -44 30 -44Z', CREAM, 3.5);
    s += E(-9, -20, 12, 7, BUFF, 3) + E(48, -20, 10, 7, BUFF, 3) + E(20, -16, 28, 28, BUFF, 3.5);
    s += E(22, 2, 22, 14, '#C6C9D8', 3) + E(14, 0, 3, 4, K.ink()) + E(30, 0, 3, 4, K.ink()) + L('M15 8q7 5 14 0', K.ink(), 2.6) + H.eye(10, -20, 8) + H.eye(31, -20, 8) + E(0, -9, 5, 3.5, PINK) + E(42, -9, 5, 3.5, PINK);
    s += P('M-10 -36L20 -56L50 -36Q20 -28 -10 -36Z', STRAW, 3) + L('M4 -40L20 -53L34 -39', '#C9A24E', 2.4);
    // half in the pond
    s += P('M-58 28q14 -10 28 0t28 0t28 0t28 0V40Q0 48 -58 40Z', SEA, 3) + E(-34, 28, 13, 5, LEAF, 2.4) + C(-34, 23, 5, PINK, 2);
    return G(0, 6, 0.88, s);
  }
  function far(x, y, s) { return G(x, y, s, island(0, 50, 150)); }

  return {
    id: 'vietnam', name: 'Vietnam', sky: '#C4EEE6', line: '#ABE3D9', ground: '#CFE39A', ground2: '#93C460', house: '#FFF6DF',
    accent: SAIL, accent2: LEAF, ink: INK, wallInk: INK, boardA: '#F4FBF8', boardB: '#E4F4EE',
    monument: monument, props: [pho, scooter, bamboo, lotus],
    sky2: function () {
      return H.sun(1088, 112, 42) + H.cloud(340, 150, 1.1) + H.cloud(830, 200, 0.85) + far(400, 660, 1.3) + far(500, 660, 0.8) + far(860, 660, 1) +
        P('M-20 636q40 -14 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M600 674h60M930 682h50', W, 4);
    },
    pet: { move: 'swim', draw: buffalo }
  };
});
