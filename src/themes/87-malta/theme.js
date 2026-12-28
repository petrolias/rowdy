/* Malta: a honey stone town with painted wooden balconies, a fishing boat with eyes, a prickly pear, a crispy cheese pastry, a cat asleep in a fishing net, and a little white Maltese dog for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1D2F52', W = '#FFFFFF', HONEY = '#F3CE80', HONEY2 = '#D9AA55', GREEN = '#3E9B62', RED = '#D9484F', BLUE = '#2478C8',
    YEL = '#FFD83D', SEA = '#1FA3C4', CACTUS = '#63A64E', PINK = '#FF8E9E', CAT = '#F2A04E', ORANGE = '#F6913A';

  // a closed wooden balcony on two stone feet
  function balcony(x, base, col) {
    return P('M' + (x - 22) + ' ' + base + 'l6 10l6 -10ZM' + (x + 10) + ' ' + base + 'l6 10l6 -10Z', HONEY2, 2.4) + R(x - 26, base - 38, 52, 38, col, 3) + R(x - 30, base - 44, 60, 8, col, 3, 2) +
      R(x - 20, base - 32, 11, 16, '#BFE6F5', 2.4) + R(x - 5.5, base - 32, 11, 16, '#BFE6F5', 2.4) + R(x + 9, base - 32, 11, 16, '#BFE6F5', 2.4) + L('M' + (x - 20) + ' ' + (base - 7) + 'h40', W, 3);
  }
  function door(x, col) { return P('M' + (x - 14) + ' 0v-28a14 14 0 0 1 28 0v28Z', col, 3) + C(x + 6, -18, 3, YEL, 2); }
  function town(x, y, s) {
    var o = R(-130, -150, 82, 150, HONEY, 3) + R(-48, -206, 96, 206, '#F8DC9B', 3) + R(48, -168, 82, 168, HONEY, 3), i;
    for (i = 0; i < 6; i++) o += R(-48 + i * 17, -218, 11, 12, '#F8DC9B', 2.6);
    o += R(-134, -160, 90, 10, HONEY2, 3) + R(44, -178, 90, 10, HONEY2, 3);
    o += balcony(-89, -84, GREEN) + balcony(0, -124, RED) + balcony(89, -100, BLUE) + balcony(0, -60, YEL);
    o += door(-89, BLUE) + door(0, GREEN) + door(89, RED) + H.face(0, -188, 1) + L('M-122 -130h20M62 -148h24M-40 -30h10M26 -92h14', HONEY2, 4);
    return G(x, y, s, o);
  }
  function boat(x, y, s) {
    var o = L('M-44 -30Q-50 -52 -40 -62M44 -30Q50 -52 40 -62', K.ink(), 10) + L('M-44 -30Q-50 -52 -40 -62M44 -30Q50 -52 40 -62', BLUE, 5);
    o += P('M-48 -34Q0 -18 48 -34Q40 -2 20 -2H-20Q-40 -2 -48 -34Z', BLUE, 3) + L('M-42 -24Q0 -10 42 -24', YEL, 6) + L('M-35 -14Q0 -3 35 -14', RED, 5);
    o += H.eye(-28, -26, 6) + H.eye(28, -26, 6) + L('M0 -28V-70', K.ink(), 4) + K.live('wag', P('M0 -70l22 7l-22 7Z', RED, 2.6));
    return G(x + 3 * s, y, s * 0.86, o + L('M-46 -1q11 -8 23 0t23 0t23 0t23 0', SEA, 5));
  }
  function cactus(x, y, s) {
    return G(x, y, s, E(-21, -50, 15, 20, CACTUS, 3) + E(23, -56, 14, 19, CACTUS, 3) + E(0, -32, 22, 30, CACTUS, 3) + C(-26, -72, 7, '#E2447A', 2.4) + C(-13, -68, 6, ORANGE, 2.4) + C(29, -77, 7, '#E2447A', 2.4) +
      L('M-28 -48h5M-18 -58v5M26 -62h5M18 -46v5M-10 -14v5M12 -18h5', K.ink(), 2.2) + H.face(0, -34, 0.85) + R(-22, -6, 44, 6, HONEY2, 2.6));
  }
  // a crispy diamond pastry, fresh from the oven
  function pastry(x, y, s) {
    var o = P('M-32 -2Q-40 -36 0 -76Q40 -36 32 -2Q0 8 -32 -2Z', '#EFB457', 3) + L('M0 -66V-52M-10 -60Q-24 -38 -20 -12M10 -60Q24 -38 20 -12', '#B9772F', 3);
    return G(x, y, s, o + H.face(0, -30, 0.85) + L('M-20 -78q-7 -8 0 -15M20 -78q7 -8 0 -15', W, 4));
  }
  // a ginger cat asleep in a heap of fishing net
  function netcat(x, y, s) {
    var o = E(0, -22, 34, 20, CAT, 3) + C(-18, -38, 19, CAT, 3) + P('M-34 -46L-34 -66L-20 -55ZM-14 -56L0 -64L-1 -44Z', CAT, 3) + L('M-28 -40q5 5 10 0M-13 -40q5 5 10 0M-18 -29q3 3 6 0', K.ink(), 2.6) +
      E(-31, -32, 4, 3, PINK) + L('M10 -38l6 12M22 -34l4 11', '#C96F25', 4) + L('M32 -14Q50 -24 40 -42', K.ink(), 12) + L('M32 -14Q50 -24 40 -42', CAT, 6);
    o += P('M-48 0Q-44 -24 -24 -18Q0 -8 26 -18Q48 -22 48 0Z', '#7FD0C4', 3) + L('M-38 0l18 -14M-22 0l20 -11M-4 0l20 -11M16 0l18 -15M-36 -14l18 14M-16 -13l20 13M6 -13l20 13M28 -17l16 14', INK, 2);
    return G(x - 2 * s, y, s * 0.82, o + C(-44, -8, 6, RED, 2.4) + C(46, -10, 6, YEL, 2.4));
  }
  function maltese() {
    var s = K.live('wag', P('M-30 2C-62 6 -64 -34 -36 -34C-46 -24 -36 -16 -24 -14Z', W, 3.5));
    s += L('M-22 24V39M-6 28V39M10 28V39M22 24V39', K.ink(), 13) + L('M-22 24V38M-6 28V38M10 28V38M22 24V38', W, 7);
    s += P('M-36 0Q-30 -20 0 -16Q30 -12 30 12L34 30L22 26L16 34L6 28L-4 35L-14 28L-24 34L-28 26L-40 28Z', W, 3.5);
    s += C(16, -20, 26, W, 3.5) + P('M-4 -36C-26 -30 -24 2 -16 14C-6 10 -2 -8 0 -22ZM36 -36C56 -30 58 0 50 14C40 10 36 -8 32 -22Z', '#F7EFE2', 3);
    s += H.eye(8, -23, 7) + H.eye(26, -23, 7) + E(17, -8, 12, 9, W, 2.8) + E(17, -12, 5.5, 4, INK) + P('M12 -3Q17 12 23 -3Z', PINK, 2.6) + E(1, -10, 5, 3.5, PINK) + E(35, -11, 5, 3.5, PINK);
    s += P('M14 -46L-2 -56V-38ZM14 -46L30 -56V-38Z', RED, 3) + C(14, -46, 5, YEL, 2.6);
    return s;
  }

  return {
    id: 'malta', name: 'Malta', sky: '#9CD8F5', line: '#86CCEE', ground: '#F6DFA6', ground2: '#BFC274', house: '#FFF6DC',
    accent: BLUE, accent2: '#D9484F', ink: INK, wallInk: INK, boardA: '#F3F9FE', boardB: '#E2F0FA',
    monument: town, props: [boat, cactus, pastry, netcat],
    sky2: function () {
      var o = H.sun(1090, 110, 44) + H.cloud(300, 130, 1) + H.cloud(820, 180, 0.9), i;
      // a honey cliff with a window in it, by the sea
      o += P('M-20 660V470Q80 430 180 468Q260 450 330 500L350 660ZM90 660V556Q140 500 190 556V660Z', HONEY, 3);
      for (i = 0; i < 4; i++) o += L('M' + (10 + i * 80) + ' ' + (495 + (i % 2) * 20) + 'h34', HONEY2, 5);
      return o + P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'hop', draw: maltese }
  };
});
