/* Switzerland: a pointed snowy peak, a chalet, a cheese with holes, a cow with a bell, a marmot with a very long horn,
   and a big fluffy puppy for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2B2147', W = '#FFFFFF', ROCK = '#8C93B0', ROCK2 = '#6C7294', SNOW = '#F7FBFF', WOOD = '#B7793F', WOOD2 = '#8A5530',
    RED = '#D4473F', CHEESE = '#FFD152', HOLE = '#E5A82E', COW = '#FFF8F0', PATCH = '#8B5E45', PINK = '#F5B5B8', FUR = '#C9793A', MARMOT = '#A88356';

  function peak(x, y, s) {
    var o = P('M-140 0L-70 -92L-54 -84L-14 -204L12 -258L34 -236L40 -204L72 -116L94 -108L140 0Z', ROCK, 3);
    o += P('M-27 -165L-14 -204L12 -258L34 -236L40 -204L52 -172L34 -182L24 -162L8 -186L-8 -164Z', SNOW, 3);
    o += L('M12 -240L4 -130L26 -70M-30 -120L-46 -40M70 -100L80 -52', ROCK2, 6);
    o += P('M-140 0Q-96 -68 -34 -36Q20 -66 76 -40Q116 -52 140 0Z', '#7DBB6A', 3);
    o += C(-78, -18, 4, W) + C(-60, -26, 4, '#FFD83D') + C(62, -20, 4, W) + C(88, -26, 4, '#FF8E9E') + C(4, -22, 4, W);
    return G(x, y, s, o);
  }
  function chalet(x, y, s) {
    var o = R(-34, -52, 68, 52, WOOD, 3) + P('M-48 -46L0 -90L48 -46Z', WOOD2, 3) + L('M-44 -48L0 -86L44 -48', W, 5), i;
    o += R(-11, -30, 22, 30, WOOD2, 3, 8) + R(-28, -44, 13, 15, CHEESE, 2.4) + R(15, -44, 13, 15, CHEESE, 2.4) + C(0, -62, 8, CHEESE, 2.4) + R(-32, -28, 19, 6, WOOD2, 2);
    o += R(13, -28, 19, 6, WOOD2, 2);
    for (i = 0; i < 3; i++) o += C(-28 + i * 6, -30, 3.5, RED, 1.5) + C(17 + i * 6, -30, 3.5, RED, 1.5);
    return G(x, y, s, o);
  }
  function cheese(x, y, s) {
    return G(x, y, s, P('M-42 -38L22 -74Q44 -60 42 -38Z', '#FFE08A', 3) + R(-42, -38, 84, 38, CHEESE, 3) + C(-28, -11, 6, HOLE, 2) + C(29, -27, 7, HOLE, 2) +
      E(28, -7, 5, 4, HOLE, 2) + E(12, -56, 8, 4.5, HOLE, 2) + C(-30, -30, 3.5, HOLE, 2) + H.face(0, -19, 0.9));
  }
  function cow(x, y, s) {
    return G(x, y, s, L('M-26 -18V-2M-10 -18V-2M10 -18V-2M24 -18V-2', K.ink(), 10) + L('M-26 -18V-4M-10 -18V-4M10 -18V-4M24 -18V-4', COW, 5) +
      K.live('wag', L('M-34 -36Q-46 -34 -44 -14', K.ink(), 4) + C(-44, -14, 4, PATCH, 2)) + R(-36, -46, 68, 32, COW, 3, 15) + E(-18, -34, 11, 9, PATCH) + E(2, -24, 8, 6, PATCH) +
      L('M2 -76q-8 -4 -8 -13M34 -76q8 -4 8 -13', '#E8C58F', 6) + E(-3, -70, 10, 6, PATCH, 2.6) + E(39, -70, 10, 6, PATCH, 2.6) + R(0, -80, 36, 42, COW, 3, 16) +
      H.eye(11, -66, 5.5) + H.eye(26, -66, 5.5) + E(18, -48, 17, 11, PINK, 3) + C(12, -49, 2.4, K.ink()) + C(24, -49, 2.4, K.ink()) +
      L('M2 -38q16 10 32 0', RED, 5) + P('M12 -33h12l4 14h-20Z', CHEESE, 3) + C(18, -18, 3, K.ink()));
  }
  // a marmot blowing a horn much longer than itself
  function marmot(x, y, s) {
    return G(x, y, s, G(-10, 0, 0.92, E(-22, -26, 18, 26, MARMOT, 3) + E(-19, -20, 10, 16, '#F0D9AE', 2.4) + C(-34, -68, 6, MARMOT, 2.6) + C(-10, -68, 6, MARMOT, 2.6) + C(-22, -56, 17, MARMOT, 3) +
      L('M-29 -61q5 -5 9 0M-16 -61q5 -5 9 0', K.ink(), 2.4) + E(-30, -50, 4, 3, '#FF8E9E') + E(-10, -52, 7, 6, '#FF8E9E') + C(-18, -55, 3, K.ink()) +
      P('M-11 -52L30 -14Q34 -8 40 -10L44 -26Q56 -10 44 2Q32 4 26 -6L-14 -45Z', WOOD, 3) + L('M4 -37l-5 6M19 -23l-5 6', RED, 4) +
      L('M-26 -34L2 -34', K.ink(), 10) + L('M-26 -34L2 -34', MARMOT, 5) + E(-32, -3, 10, 5, WOOD2, 2.4) + E(-12, -3, 10, 5, WOOD2, 2.4) +
      K.live('wag', L('M46 -40v-16l10 -4v15', K.ink(), 3) + E(43, -40, 4, 3, K.ink()) + E(53, -45, 4, 3, K.ink()))));
  }
  function puppy() {
    var s = K.live('wag', P('M-28 14Q-58 10 -62 -20Q-46 -6 -30 -4Z', FUR, 3.5));
    s += E(-10, 14, 32, 26, FUR, 3.5) + E(4, 20, 18, 19, W, 3) + E(-24, 40, 14, 8, W, 3) + E(4, 44, 13, 8, W, 3) + E(24, 40, 13, 8, W, 3);
    s += E(16, -20, 29, 27, FUR, 3.5) + P('M16 -46Q9 -34 9 -16Q-4 -10 0 2Q16 12 34 2Q38 -10 24 -16Q24 -34 16 -46Z', W, 2.6);
    s += P('M-8 -38Q-30 -30 -20 -4Q-6 -4 -4 -20ZM40 -38Q62 -30 52 -4Q38 -4 36 -20Z', '#8B4F2A', 3.5);
    s += H.eye(5, -25, 7) + H.eye(27, -25, 7) + E(17, -12, 7, 5, K.ink()) + P('M12 -1q5 14 10 0Z', '#FF7D8E', 2.4) + L('M9 -4q8 6 16 0', K.ink(), 2.6);
    s += E(-2, -10, 5, 3.5, '#FF8E9E') + E(36, -10, 5, 3.5, '#FF8E9E') + L('M-4 6Q16 18 34 6', RED, 7) + C(15, 18, 6, CHEESE, 2.6);
    return s;
  }

  return {
    id: 'switzerland', name: 'Switzerland', sky: '#C9DDFB', line: '#B4CDF5', ground: '#A9D27E', ground2: '#78AE5C', house: '#FFF4E2',
    accent: '#B8343C', accent2: '#EF8A80', ink: INK, wallInk: INK, boardA: '#FAF8FF', boardB: '#EDE9FA',
    monument: peak, props: [chalet, cheese, cow, marmot],
    sky2: function () {
      function mount(x, w, h) {
        var t = 700 - h;
        return P('M' + (x - w / 2) + ' 700L' + x + ' ' + t + 'L' + (x + w / 2) + ' 700Z', '#A9AFD0', 3) +
          P('M' + (x - w * 0.14) + ' ' + (t + h * 0.28) + 'L' + x + ' ' + t + 'L' + (x + w * 0.14) + ' ' + (t + h * 0.28) + 'l' + -w * 0.07 + ' -10l' + -w * 0.07 + ' 14l' + -w * 0.07 + ' -14Z', SNOW, 3);
      }
      return H.sun(1085, 110, 40) + H.cloud(330, 130, 1.1) + H.cloud(820, 180, 0.8) + mount(400, 420, 300) + mount(720, 500, 250) + mount(960, 360, 290) +
        H.hill(380, 710, 600, 110, '#90C270') + H.hill(820, 710, 560, 90, '#86BA68');
    },
    pet: { move: 'hop', draw: function () { return G(3, 2, 1, puppy()); } }
  };
});
