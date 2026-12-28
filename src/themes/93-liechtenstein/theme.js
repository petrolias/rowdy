/* Liechtenstein: the castle on its green rock above Vaduz, grapes, a pot of cheese dumplings, a covered wooden bridge,
   a hedgehog that posts itself with a giant stamp, and a little fire salamander for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2A2440', W = '#FFFFFF', STONE = '#F3E6CC', STONE2 = '#D6BF94', ROOF = '#C4503F', WOOD = '#B7793F', WOOD2 = '#8A5530',
    ROCK = '#A9A2B4', LEAF = '#5E9B55', GRAPE = '#8A62B8', CHEESE = '#FFD566', SPINE = '#8B6648', SKIN = '#F5D7AE', BLACK = '#3D3752', YEL = '#FFD83D';

  function castle(x, y, s) {
    var o = P('M-140 0L-108 -62L-80 -78L-66 -100H82L96 -76L118 -66L140 0Z', ROCK, 3) + L('M-80 -70l14 30M100 -68l-20 34M10 -86l8 24', K.ink(), 2.4), i;
    o += E(-112, -16, 26, 20, LEAF, 3) + E(-72, -28, 24, 22, '#6FAE5E', 3) + E(112, -18, 26, 20, LEAF, 3) + E(70, -26, 22, 20, '#6FAE5E', 3) + E(-20, -14, 30, 16, LEAF, 3) + E(30, -14, 28, 18, '#6FAE5E', 3);
    // the great round tower, the long house and the small tower
    o += R(-86, -198, 58, 100, STONE, 3) + P('M-94 -198L-57 -250L-20 -198Z', ROOF, 3);
    o += R(-28, -166, 86, 68, STONE, 3) + P('M-34 -166L-12 -200H46L64 -166Z', ROOF, 3);
    o += R(58, -184, 36, 86, STONE, 3) + P('M52 -184L76 -226L100 -184Z', ROOF, 3);
    for (i = 0; i < 4; i++) o += R(-20 + i * 19, -152, 10, 17, '#6B8FD0', 2.4, 5) + R(-20 + i * 19, -124, 10, 14, '#6B8FD0', 2.4, 5);
    o += R(-68, -184, 13, 20, '#6B8FD0', 2.4, 6) + R(-68, -144, 13, 20, '#6B8FD0', 2.4, 6) + R(70, -168, 12, 18, '#6B8FD0', 2.4, 6) + R(70, -134, 12, 18, '#6B8FD0', 2.4, 6);
    o += L('M-93 -104H-22', STONE2, 6) + L('M-57 -250v-14', K.ink(), 3) + C(-57, -266, 4, YEL, 2);
    return G(x, y, s, o);
  }
  function grapes(x, y, s) {
    var o = P('M-38 -34H38L30 0H-30Z', WOOD, 3) + L('M-34 -22H34M-32 -10H32', WOOD2, 3), pts = [[-24, -42], [-6, -45], [12, -42], [28, -40], [-15, -56], [3, -59], [20, -55], [-5, -71], [10, -70]], i;
    for (i = 0; i < pts.length; i++) o += C(pts[i][0], pts[i][1], 11, GRAPE, 2.6) + C(pts[i][0] - 3, pts[i][1] - 3, 2.5, '#C7AEE6');
    o += P('M4 -78Q14 -98 34 -88Q28 -74 4 -78Z', LEAF, 2.6) + L('M4 -78l-4 -10', K.ink(), 3);
    return G(x, y, s, o + H.face(0, -17, 0.8));
  }
  // cheese dumplings in a big pot
  function pot(x, y, s) {
    var o = L('M-42 -34h-10M42 -34h10', K.ink(), 9) + P('M-42 -44H42L36 -8Q34 0 24 0H-24Q-34 0 -36 -8Z', '#D4574A', 3);
    o += E(0, -44, 42, 10, '#A93E38', 3) + E(-18, -48, 14, 9, CHEESE, 2.6) + E(16, -48, 15, 9, CHEESE, 2.6) + E(0, -55, 16, 11, CHEESE, 2.6) + L('M-8 -58l5 -3M6 -54l5 2M-22 -49l5 1', '#C08A3E', 3);
    o += K.live('wag', L('M-14 -68q-8 -8 0 -16M12 -68q8 -8 0 -16', W, 4));
    return G(x, y, s, o + H.face(0, -20, 0.9));
  }
  // the hedgehog that posts itself
  function hedgehog(x, y, s) {
    var o = P('M-40 -2L-50 -16L-40 -20L-50 -34L-36 -36L-40 -52L-24 -48L-22 -66L-8 -58L2 -72L10 -58L26 -64L26 -48L40 -44L32 -2Z', SPINE, 3);
    o += E(14, -30, 24, 26, SKIN, 3) + H.eye(8, -34, 6) + H.eye(24, -34, 6) + C(38, -24, 5, K.ink()) + L('M14 -18q8 7 16 0', K.ink(), 2.6) + E(3, -23, 4, 3, '#FF8E9E') + E(8, -2, 9, 4, SKIN, 2.4) + E(28, -2, 9, 4, SKIN, 2.4);
    o += G(8, -62, 1, R(-17, -15, 34, 28, W, 2.6) + R(-12, -10, 24, 18, '#9FD0F5', 2) + P('M-10 7L-2 -4L3 2L7 -3L11 7Z', LEAF, 1.6), -12);
    return G(x, y, s, o);
  }
  function bridge(x, y, s) {
    var o = L('M-46 -2q11 -9 23 0t23 0t23 0t23 0', '#2AA7C9', 5) + R(-36, -22, 10, 22, ROCK, 2.6) + R(26, -22, 10, 22, ROCK, 2.6) + R(-48, -30, 96, 10, WOOD2, 3);
    o += R(-42, -56, 84, 26, WOOD, 3) + P('M-52 -54L-36 -78H36L52 -54Z', ROOF, 3);
    var i;
    for (i = 0; i < 4; i++) o += R(-35 + i * 20, -50, 11, 14, '#5A3A28', 2, 4);
    return G(x, y, s, o);
  }
  function salamander() {
    var s = K.live('wag', P('M-24 18Q-52 30 -64 8Q-68 -8 -56 -12Q-56 6 -40 6L-18 2Z', BLACK, 3.5) + C(-52, 10, 5, YEL));
    s += E(-28, 38, 13, 8, BLACK, 3) + E(28, 40, 13, 8, BLACK, 3) + E(-4, 16, 34, 27, BLACK, 3.5) + E(-18, 10, 9, 8, YEL, 2) + E(-4, 32, 7, 5, YEL, 2) + E(-28, 24, 5, 5, YEL, 2);
    s += E(14, -16, 36, 29, BLACK, 3.5) + E(-5, -33, 8, 6, YEL, 2) + E(36, -34, 7, 5, YEL, 2);
    s += C(2, -20, 12, W, 2.6) + C(28, -20, 12, W, 2.6) + C(5, -19, 6, K.ink()) + C(31, -19, 6, K.ink()) + C(7, -22, 2.4, W) + C(33, -22, 2.4, W);
    s += L('M4 -2q13 11 26 0', W, 3) + E(-9, -5, 6, 4, '#FF8E9E') + E(42, -5, 6, 4, '#FF8E9E') + E(6, 43, 12, 7, BLACK, 3) + E(-16, 44, 10, 6, BLACK, 3);
    return s;
  }

  return {
    id: 'liechtenstein', name: 'Liechtenstein', sky: '#BFE3F5', line: '#A8D6EF', ground: '#B5D77E', ground2: '#7FAE58', house: '#FFF5E3',
    accent: '#7A4FA8', accent2: '#B99ADB', ink: INK, wallInk: INK, boardA: '#F7FAFE', boardB: '#E9F0FA',
    monument: castle, props: [grapes, pot, hedgehog, bridge],
    sky2: function () {
      function mount(x, w, h) {
        var t = 700 - h;
        return P('M' + (x - w / 2) + ' 700L' + x + ' ' + t + 'L' + (x + w / 2) + ' 700Z', '#9FB1C9', 3) +
          P('M' + (x - w * 0.12) + ' ' + (t + h * 0.24) + 'L' + x + ' ' + t + 'L' + (x + w * 0.12) + ' ' + (t + h * 0.24) + 'l' + -w * 0.06 + ' -9l' + -w * 0.06 + ' 13l' + -w * 0.06 + ' -13Z', W, 3);
      }
      return H.sun(1085, 110, 40) + H.cloud(330, 130, 1.1) + H.cloud(820, 180, 0.8) + mount(390, 460, 270) + mount(690, 520, 320) + mount(950, 400, 230) +
        H.hill(360, 710, 620, 110, '#8FBE66') + H.hill(820, 710, 600, 90, '#82B35E') + P('M-20 660q60 -14 120 0t120 0t120 0V686q-60 14 -120 0t-120 0t-120 0Z', '#7CC8E4', 3);
    },
    pet: { move: 'hop', draw: salamander }
  };
});
