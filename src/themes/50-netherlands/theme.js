/* The Netherlands: a windmill, tulips, a canal bridge, a duck sailing in a clog, and a calf for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1F2F52', W = '#FFFFFF', BRICK = '#C9704B', ROOF = '#5B7F4A', WOOD = '#E0A857', ORANGE = '#F5862E', RED = '#E5544B', PINK = '#FF8EB0', LEAF = '#4FA94D', WATER = '#4FB6D8', YEL = '#FFD83D';

  function windmill(x, y, s) {
    var sails = '', i;
    for (i = 0; i < 4; i++) sails += G(0, 0, 1, L('M0 0V-92', K.ink(), 6) + R(3, -90, 22, 66, W, 3, 2) + L('M14 -88v62M4 -68h20M4 -48h20', K.ink(), 2), 45 + i * 90);
    return G(x, y, s, P('M-78 0L-48 -150H48L78 0Z', BRICK, 3.5) + R(-86, -52, 172, 12, WOOD, 3, 3) + P('M-18 0V-28Q0 -48 18 -28V0Z', ROOF, 3) +
      R(-14, -96, 28, 28, W, 3, 4) + L('M0 -96v28M-14 -82h28', K.ink(), 2) + P('M-56 -148Q-50 -200 0 -204Q50 -200 56 -148Z', ROOF, 3.5) +
      G(0, -164, 1, K.live('spin', sails + C(0, 0, 12, YEL, 3))));
  }
  function bloom(x, y, col, stem) {
    return L('M' + x + ' ' + (y + 12) + 'v' + (stem || 18), LEAF, 5) + P('M' + (x - 13) + ' ' + (y - 14) + 'L' + (x - 6) + ' ' + (y - 6) + 'L' + x + ' ' + (y - 16) + 'L' + (x + 6) + ' ' + (y - 6) + 'L' + (x + 13) + ' ' + (y - 14) + 'Q' + (x + 16) + ' ' + (y + 14) + ' ' + x + ' ' + (y + 14) + 'Q' + (x - 16) + ' ' + (y + 14) + ' ' + (x - 13) + ' ' + (y - 14) + 'Z', col, 3);
  }
  function tulips(x, y, s) {
    return G(x, y, s, bloom(-20, -52, RED) + bloom(20, -56, PINK) + bloom(0, -74, ORANGE, 34) + P('M-32 -30H32L24 0H-24Z', W, 3) + L('M-28 -22h56', '#2F6FD0', 4) + H.face(0, -12, 0.65));
  }
  // the joke: a duck has taken a clog for a boat
  function clog(x, y, s) {
    return G(x, y, s, C(-6, -46, 17, W, 3) + H.eye(-9, -50, 5.5) + H.eye(3, -50, 5.5) + P('M6 -44q18 0 16 6q-10 6 -18 1Z', ORANGE, 2.6) + L('M-6 -63v-20', K.ink(), 3) + P('M-6 -83l22 6l-22 7Z', RED, 2.4) +
      P('M-44 -30Q-20 -40 0 -28Q30 -36 46 -48Q48 -16 30 -6Q10 2 -22 0Q-46 -4 -44 -30Z', WOOD, 3) + L('M-34 -28q14 -6 28 2', K.ink(), 2.6) + L('M10 -18q10 -8 22 -12', W, 3.5) +
      L('M-48 -1q12 -8 24 0t24 0t24 0t24 0', WATER, 5));
  }
  function house(x, y, s) {
    return G(x, y, s, P('M-28 0V-62H-20V-72H-10V-84H10V-72H20V-62H28V0Z', '#D9805A', 3) + R(-9, -72, 18, 16, W, 2.6, 3) + R(-20, -48, 16, 18, W, 2.6, 2) + R(4, -48, 16, 18, W, 2.6, 2) + H.face(0, -16, 0.8));
  }
  function bridge(x, y, s) {
    return G(x, y, s, P('M-48 0V-30Q0 -72 48 -30V0H30Q28 -30 0 -32Q-28 -30 -30 0Z', BRICK, 3) + L('M-46 -46Q0 -90 46 -46M-30 -38v-20M0 -50v-18M30 -38v-20', K.ink(), 3.5) + L('M-28 -2q9 -7 19 0t19 0t19 0', WATER, 5) + bloom(-40, -44, RED));
  }
  function calf() {
    var s = L('M-30 14V38M-12 18V40M12 18V40M28 14V38', K.ink(), 14) + L('M-30 14V35M-12 18V37M12 18V37M28 14V35', W, 8);
    s += K.live('wag', L('M-38 2Q-56 2 -52 22', K.ink(), 5) + C(-52, 24, 6, K.ink())) + E(-4, 8, 38, 24, W, 3.5) + E(-20, 2, 12, 10, K.ink()) + E(4, 20, 9, 6, K.ink());
    s += P('M4 -46Q-2 -62 10 -56ZM38 -46Q44 -62 32 -56Z', '#F3D9A0', 3) + P('M-4 -30Q-24 -44 -18 -20Q-8 -18 -2 -22ZM46 -30Q66 -44 60 -20Q50 -18 44 -22Z', K.ink(), 3) + E(21, -24, 28, 26, W, 3.5);
    s += H.eye(11, -32, 8.5) + H.eye(31, -32, 8.5) + E(21, -10, 20, 13, '#F7B9B4', 3) + C(14, -12, 3, K.ink()) + C(28, -12, 3, K.ink()) + L('M15 -3q6 5 12 0', K.ink(), 2.4);
    return s + bloom(46, 2, ORANGE);
  }
  return {
    id: 'netherlands', name: 'Netherlands', sky: '#A8DCF2', line: '#94CFEA', ground: '#BFE388', ground2: '#8CC45C', house: '#FFF6E6',
    accent: ORANGE, accent2: '#3D6FC4', ink: INK, wallInk: INK, boardA: '#F4FAFD', boardB: '#E4F1F9',
    monument: windmill, props: [tulips, clog, house, bridge],
    sky2: function () {
      var s = H.sun(1085, 118, 42) + H.cloud(320, 140, 1.2) + H.cloud(820, 100, 0.8) + R(-20, 640, 1240, 80, WATER, 3) + L('M380 668h60M720 690h70M880 660h40', W, 4), i;
      for (i = 0; i < 14; i++) s += bloom(330 + i * 40, 622, [RED, YEL, PINK, ORANGE][i % 4]);
      return s;
    },
    pet: { move: 'hop', draw: calf }
  };
});
