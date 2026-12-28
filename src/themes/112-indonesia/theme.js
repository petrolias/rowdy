/* Indonesia: a house with horn-shaped roofs, a rice cone, a gong, a giant rafflesia flower, a Komodo dragon on holiday and a baby orangutan. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2E2440', W = '#FFFFFF', ROOF = '#4A3F55', WOOD = '#B4532F', GOLD = '#FFC845', CREAM = '#FFEFC9', LEAF = '#4A9F4C', LEAF2 = '#8CC657',
    RED = '#E0503F', ORANGE = '#E87A2E', DRAGON = '#93A86B', PINK = '#FF8E9E', SEA = '#3FB5C4';

  function monument(x, y, s) {
    var o = '', i;
    for (i = 0; i < 5; i++) o += R(-92 + i * 43, -42, 12, 42, '#7A4A2C', 3);
    o += R(-106, -112, 212, 72, WOOD, 3.5);
    for (i = 0; i < 4; i++) o += R(-92 + i * 54, -100, 24, 30, GOLD, 3, 3) + L('M' + (-80 + i * 54) + ' -100v30', K.ink(), 2.4);
    o += L('M-106 -58H106', CREAM, 6) + H.face(0, -52, 1.1);
    // the horned roofs
    o += P('M-134 -188Q-90 -112 0 -122Q90 -112 134 -188Q122 -124 112 -108H-112Q-122 -124 -134 -188Z', ROOF, 3.5) + L('M-106 -116H106', GOLD, 6);
    o += P('M-86 -226Q-58 -146 0 -156Q58 -146 86 -226Q84 -158 66 -130Q0 -116 -66 -130Q-84 -158 -86 -226Z', ROOF, 3.5) + L('M-58 -136Q0 -124 58 -136', GOLD, 6);
    o += C(-134, -190, 5, GOLD, 2.6) + C(134, -190, 5, GOLD, 2.6) + C(-86, -228, 5, GOLD, 2.6) + C(86, -228, 5, GOLD, 2.6);
    return G(x, y, s, o);
  }
  // the yellow rice cone on a leaf
  function cone(x, y, s) {
    return G(x, y, s, E(0, -9, 46, 11, WOOD, 3) + E(0, -14, 38, 8, LEAF, 2.6) + P('M-32 -16Q-10 -74 0 -84Q10 -74 32 -16Q0 -8 -32 -16Z', GOLD, 3) +
      P('M-10 -72Q0 -94 10 -72L0 -78Z', LEAF, 2.6) + C(0, -90, 4.5, RED, 2.4) + H.face(0, -38, 0.95) + C(-36, -20, 7, RED, 2.4) + E(36, -20, 9, 6, LEAF2, 2.4));
  }
  function gong(x, y, s) {
    return G(x, y, s, L('M-40 0V-82M40 0V-82M-46 -82H46', K.ink(), 12) + L('M-40 -2V-82M40 -2V-82M-44 -82H44', WOOD, 6) + L('M-16 -80L-10 -68M16 -80L10 -68', K.ink(), 3) +
      C(0, -42, 31, GOLD, 3) + C(0, -42, 21, '#E8A92E', 2.6) + H.face(0, -43, 0.9) + C(-46, -86, 5, GOLD, 2.4) + C(46, -86, 5, GOLD, 2.4));
  }
  function rafflesia(x, y, s) {
    var o = E(-30, -10, 20, 9, LEAF, 3) + E(30, -10, 20, 9, LEAF, 3), a = [[-27, -34], [27, -34], [-18, -62], [18, -62], [0, -22]], i;
    for (i = 0; i < 5; i++) o += C(a[i][0], a[i][1], 19, RED, 3) + C(a[i][0] - 4, a[i][1] - 5, 3.5, CREAM) + C(a[i][0] + 6, a[i][1] + 4, 2.5, CREAM);
    return G(x, y, s, o + E(0, -42, 23, 19, GOLD, 3) + H.face(0, -43, 0.95));
  }
  // a Komodo dragon on holiday, with sunglasses and a coconut drink
  function komodo(x, y, s) {
    return G(x, y, s, K.live('wag', P('M-24 -28Q-54 -34 -58 -8Q-46 -18 -22 -8Z', DRAGON, 3)) + L('M-22 -14v10M16 -14v10', K.ink(), 13) + L('M-22 -14v9M16 -14v9', DRAGON, 7) +
      E(-4, -22, 30, 17, DRAGON, 3) + P('M4 -34Q2 -68 26 -66Q54 -62 54 -48Q54 -38 30 -36L22 -22Z', DRAGON, 3) + L('M30 -43q10 4 20 -1', K.ink(), 2.6) +
      L('M52 -46l8 3l5 -3M60 -43l5 4', PINK, 2.6) + R(14, -61, 16, 11, INK, 2, 4) + R(34, -60, 14, 10, INK, 2, 4) + L('M30 -57h4M14 -57l-8 -3', K.ink(), 3) + C(19, -58, 2, W) + E(23, -44, 4.5, 3, PINK) +
      C(-16, -28, 3, LEAF) + C(-4, -32, 3, LEAF) + C(-8, -18, 3, LEAF) +
      L('M46 -20l8 -18', RED, 4) + C(42, -12, 13, '#8A5A33', 3) + E(42, -23, 10, 4, W, 2.4));
  }
  function orangutan() {
    var s = L('M-18 24Q-30 40 -40 36M18 24Q30 40 40 36', K.ink(), 16) + L('M-18 24Q-30 40 -40 36M18 24Q30 40 40 36', ORANGE, 10);
    s += K.live('flap', L('M-20 4Q-50 2 -46 -36', K.ink(), 17) + L('M-20 4Q-50 2 -46 -36', ORANGE, 11) + C(-46, -40, 7, CREAM, 2.6));
    s += E(0, 14, 27, 25, ORANGE, 3.5) + E(0, 18, 15, 16, CREAM);
    s += P('M-6 -54Q2 -68 6 -54Q14 -64 14 -50Q34 -42 32 -16Q34 6 0 6Q-34 6 -32 -16Q-34 -44 -6 -54Z', ORANGE, 3.5);
    s += E(0, -18, 23, 21, CREAM, 2.6) + H.eye(-9, -26, 7.5) + H.eye(9, -26, 7.5) + E(0, -9, 13, 9, CREAM, 2.4) + L('M-6 -8q6 6 12 0', K.ink(), 2.6) + C(-3, -14, 1.6, K.ink()) + C(3, -14, 1.6, K.ink()) + E(-17, -14, 5, 3.5, PINK) + E(17, -14, 5, 3.5, PINK);
    // a banana in the other hand
    s += L('M20 6Q38 12 40 -4', K.ink(), 17) + L('M20 6Q38 12 40 -4', ORANGE, 11) + P('M34 -30Q56 -22 48 6Q40 10 42 2Q46 -16 32 -24Z', GOLD, 3) + C(40, -4, 7, CREAM, 2.6);
    return G(0, 6, 0.88, s);
  }
  // a quiet far-off mountain and steps of rice fields
  function fields() {
    return P('M250 720L440 440Q462 424 486 440L680 720Z', '#8EA6C4', 3) + P('M440 440Q462 424 486 440L512 478L488 470L470 488L452 468L416 476Z', W, 3) + H.cloud(500, 390, 0.55) +
      H.hill(820, 720, 520, 170, LEAF2) + L('M640 690Q820 650 1000 690M680 660Q820 618 960 660M730 630Q820 602 910 630', LEAF, 6) + H.hill(150, 720, 460, 120, LEAF2);
  }

  return {
    id: 'indonesia', name: 'Indonesia', sky: '#FFE1B8', line: '#FBD29B', ground: '#B9DB7C', ground2: '#83B852', house: '#FFF5DE',
    accent: WOOD, accent2: LEAF, ink: INK, wallInk: INK, boardA: '#FFF9F0', boardB: '#FAEDDC',
    monument: monument, props: [cone, komodo, gong, rafflesia],
    sky2: function () {
      return H.sun(1090, 112, 42) + H.cloud(320, 150, 1.1) + H.cloud(850, 200, 0.9) + fields() + H.palm(370, 704, 1.3) +
        P('M960 700q30 -10 60 0t60 0t60 0t60 0t60 0V720H960Z', SEA, 3);
    },
    pet: { move: 'hop', draw: orangutan }
  };
});
