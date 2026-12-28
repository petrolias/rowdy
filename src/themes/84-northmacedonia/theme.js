/* North Macedonia: the old Stone Bridge over the river, red peppers, a pot of baked beans, an apple tree, a frog in a pepper hat, and a lynx cub for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#33263A', W = '#FFFFFF', STONE = '#F0DCB4', STONE2 = '#CBAE7E', WATER = '#3FAFD0', RED = '#DF3F35', LEAF = '#54A047',
    CLAY = '#C96F42', BEAN = '#F2D49A', WOOD = '#96663C', FROG = '#7CC247', FUR = '#E9AE5C', CREAM = '#FFECCB', SPOT = '#9C6330';

  function bridge(x, y, s) {
    var o = R(-130, -34, 260, 34, WATER, 3) + L('M-112 -14q10 -8 20 0t20 0M40 -12q10 -8 20 0t20 0', W, 4), i, cx;
    o += P('M-132 -20V-96Q0 -150 132 -96V-20H108C108 -76 62 -76 58 -24H44C42 -108 -42 -108 -44 -24H-58C-62 -76 -108 -76 -108 -20Z', STONE, 3);
    for (i = 0; i < 12; i++) { cx = -121 + i * 22; o += L('M' + cx + ' ' + (-99 - 27 * (1 - cx * cx / 17424)) + 'v-18', STONE2, 8); }
    o += L('M-132 -116Q0 -170 132 -116', K.ink(), 9) + L('M-132 -116Q0 -170 132 -116', STONE, 4) + L('M-132 -96Q0 -150 132 -96', STONE2, 5);
    // two old lamps
    for (i = -1; i < 2; i += 2) o += L('M' + (i * 62) + ' -136v-40', K.ink(), 5) + C(i * 62, -184, 11, '#FFD83D', 3);
    return G(x, y, s, o + H.face(0, -103, 0.9));
  }
  function peppers(x, y, s) {
    function one(dx, dy, rot) { return G(dx, dy, 1, P('M-13 -18C-22 6 -6 30 6 32C4 16 22 2 13 -18Q0 -26 -13 -18Z', RED, 3) + L('M0 -20q-2 -12 8 -14', LEAF, 5), rot); }
    var o = one(-24, -34, 14) + one(24, -34, -14) + one(0, -40, 0) + H.face(0, -40, 0.7);
    return G(x, y, s, o);
  }
  function beans(x, y, s) {
    var o = L('M-34 -40q-14 4 -4 18M34 -40q14 4 4 18', K.ink(), 6) + P('M-36 -44H36C42 -18 26 0 0 0C-26 0 -42 -18 -36 -44Z', CLAY, 3) + E(0, -45, 40, 11, CLAY, 3) + E(0, -46, 31, 7, BEAN, 2.4);
    o += E(-14, -47, 6, 3.5, W, 1.8) + E(12, -45, 6, 3.5, W, 1.8) + P('M-6 -48Q6 -66 24 -54Q10 -50 6 -44Z', RED, 2.6) + L('M-30 -30q10 9 20 0t20 0t20 0', BEAN, 3.5);
    return G(x, y, s, o + H.face(0, -20, 0.8) + L('M-20 -60q-7 -8 1 -16', K.ink(), 2.6));
  }
  function apple(x, y, s) {
    var o = P('M-8 0L-6 -44H6L8 0Z', WOOD, 3), i, pts = [[-24, -62], [22, -58], [-8, -48], [6, -90], [28, -76], [-26, -80]];
    o += K.live('wag', C(0, -68, 36, LEAF, 3) + H.face(0, -68, 0.9));
    for (i = 0; i < pts.length; i++) o += C(pts[i][0], pts[i][1], 7, RED, 2.2);
    return G(x, y, s, o + C(24, -8, 9, RED, 2.6) + L('M24 -17q1 -6 6 -7', K.ink(), 2.4));
  }
  // a frog that thinks a pepper makes a fine hat
  function frog(x, y, s) {
    var o = E(0, -5, 42, 8, LEAF, 3) + E(-24, -13, 13, 9, FROG, 3) + E(24, -13, 13, 9, FROG, 3) + E(0, -28, 28, 22, FROG, 3) + E(0, -20, 16, 12, '#E4F4B4');
    o += C(-14, -50, 12, FROG, 3) + C(14, -50, 12, FROG, 3) + H.eye(-14, -50, 8) + H.eye(14, -50, 8) + L('M-12 -33q12 11 24 0', K.ink(), 2.8) + E(-20, -32, 5, 3.5, '#FF8E9E') + E(20, -32, 5, 3.5, '#FF8E9E');
    o += G(2, -70, 1, P('M-18 10C-20 -14 4 -16 14 -12C24 -18 34 -28 38 -34C40 -12 28 8 18 10Q0 2 -18 10Z', RED, 3) + L('M-14 -6q-6 -10 -16 -8', LEAF, 6), -6);
    return G(x, y, s, o);
  }
  function lynx() {
    var s = L('M-30 24v18M-12 28v16M14 28v16M32 24v18', INK, 14) + L('M-30 24v16M-12 28v14M14 28v14M32 24v16', FUR, 8);
    s += K.live('wag', P('M-36 6Q-54 4 -56 -14L-44 -16Q-42 -6 -30 -6Z', FUR, 3.5) + P('M-56 -14L-55 -24L-44 -23L-44 -16Z', INK, 3));
    s += E(-6, 16, 36, 22, FUR, 3.5) + E(-22, 10, 4, 3, SPOT) + E(-8, 4, 4, 3, SPOT) + E(-26, 24, 4, 3, SPOT) + E(-6, 22, 4, 3, SPOT);
    // ears with their black tufts
    s += P('M-2 -26L-2 -52L22 -38ZM34 -38L58 -52L56 -24Z', FUR, 3.5) + L('M-2 -52l-7 -10M58 -52l7 -10', INK, 5);
    s += P('M-6 -14C-8 -46 62 -46 62 -12L70 2L58 2L62 14L46 13C32 24 14 20 10 13L-6 14L-1 3L-13 1Z', FUR, 3.5) + E(28, 4, 19, 12, CREAM, 2.6);
    s += H.eye(17, -16, 8) + H.eye(40, -16, 8) + P('M23 -2H33L28 5Z', '#E86F7E', 2.4) + L('M20 9q8 7 8 -3q0 10 9 3M16 2l-14 -2M40 2l14 -2', INK, 2.2) + E(7, -3, 5, 3.5, '#FF8E9E') + E(49, -3, 5, 3.5, '#FF8E9E');
    s += L('M20 -34l2 7M28 -35v8M36 -34l-2 7', SPOT, 3);
    return G(-3, 6, 0.86, s);
  }

  return {
    id: 'northmacedonia', name: 'North Macedonia', sky: '#AEDCF5', line: '#99CEEC', ground: '#EED9A0', ground2: '#8DBA5C', house: '#FFF8EA',
    accent: '#C8473B', accent2: '#F0A06A', ink: INK, wallInk: INK, boardA: '#FFF8F1', boardB: '#F8ECDF',
    monument: bridge, props: [peppers, beans, apple, frog],
    sky2: function () {
      return H.sun(1090, 112, 42) + H.cloud(300, 130, 1.1) + H.cloud(810, 160, 0.8) +
        H.hill(220, 660, 660, 210, '#8DB4A6') + H.hill(720, 660, 700, 150, '#A5C6AE') + H.hill(1140, 660, 440, 220, '#86AE96') +
        P('M-20 646q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', WATER, 3) + L('M390 672h50M690 664h60M900 678h40', W, 4);
    },
    pet: { move: 'hop', draw: lynx }
  };
});
