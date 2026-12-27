/* Australia: a great red rock, a sleepy koala, a surfboard, a kangaroo, a wombat on a wave, and a joey for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#4A1F3D', W = '#FFFFFF', ROCK = '#D96A3B', ROCK2 = '#B34E2C', KOALA = '#A9B0BA', PINK = '#F5B5B8',
    ROO = '#C98448', CREAM = '#FFE6BF', GUM = '#7DA88A', SEA = '#1FA6C9', WOMBAT = '#8B6B57', YEL = '#FFD83D';

  function redrock(x, y, s) {
    return G(x, y, s, P('M-134 0L-118 -54L-96 -104Q-76 -132 -40 -128Q-10 -148 30 -134Q70 -142 96 -108L116 -60L134 0Z', ROCK, 3) +
      L('M-92 -102l-12 62M-58 -122l-4 30M62 -130l10 46M96 -104l8 66M-28 -38v26M40 -44l4 32', ROCK2, 6) + H.face(0, -80, 2) +
      E(-104, -6, 26, 13, GUM, 3) + E(108, -5, 22, 11, GUM, 3) + E(70, -3, 14, 8, GUM, 3));
  }
  function koala(x, y, s) {
    return G(x, y, s, P('M2 0L6 -96H22L26 0Z', '#C9A27A', 3) + L('M12 -30l8 -6M10 -64l8 -5', K.ink(), 2.4) +
      K.live('wag', E(22, -96, 22, 9, GUM, 3) + E(40, -82, 16, 7, GUM, 3) + E(-2, -94, 14, 7, GUM, 3)) +
      E(-4, -30, 20, 22, KOALA, 3) + C(-24, -68, 13, KOALA, 3) + C(16, -68, 13, KOALA, 3) + C(-24, -68, 6, PINK, 2) + C(16, -68, 6, PINK, 2) +
      E(-4, -54, 24, 21, KOALA, 3) + L('M-17 -60q6 5 11 0M2 -60q6 5 11 0', K.ink(), 2.6) + E(-2, -50, 7, 10, K.ink()) + L('M-9 -38q7 5 14 0', K.ink(), 2.4) +
      E(-18, -46, 4.5, 3, '#FF8E9E') + E(16, -46, 4.5, 3, '#FF8E9E') + L('M-12 -26Q4 -16 18 -26M-10 -12Q4 -4 16 -10', K.ink(), 11) + L('M-12 -26Q4 -16 18 -26M-10 -12Q4 -4 16 -10', KOALA, 5));
  }
  function surfboard(x, y, s) {
    return G(x, y, s, P('M0 -92C24 -66 26 -26 10 -4H-10C-26 -26 -24 -66 0 -92Z', YEL, 3) + L('M0 -86V-10', ROCK, 5) + L('M-18 -44L0 -30L18 -44', SEA, 6) +
      H.face(0, -60, 0.8) + E(-16, -3, 24, 6, '#F3D08E', 2.4) + K.star(30, -8, 10, ROCK) + L('M-40 -6a8 8 0 0 1 16 0', ROCK2, 4));
  }
  // a wombat on its board, riding one wave
  function wave(x, y, s) {
    return G(x, y, s, E(2, -46, 24, 20, WOMBAT, 3) + C(-14, -64, 7, WOMBAT, 3) + C(18, -64, 7, WOMBAT, 3) + H.eye(-6, -52, 6) + H.eye(10, -52, 6) +
      E(2, -40, 9, 6, K.ink()) + E(-16, -40, 4.5, 3, '#FF8E9E') + E(20, -40, 4.5, 3, '#FF8E9E') + L('M-20 -46l-18 -10M24 -46l18 -16', K.ink(), 10) + L('M-20 -46l-18 -10M24 -46l18 -16', WOMBAT, 5) +
      E(2, -24, 40, 6, ROCK, 3) +
      P('M-48 0Q-46 -30 -20 -26Q-34 -18 -26 -12Q0 -28 22 -16Q40 -6 48 -18V0Z', SEA, 3) + L('M-38 -8q8 -12 18 -10M-6 -8q14 -10 28 0', W, 4));
  }
  function roo() {
    var s = K.live('wag', P('M-18 22Q-54 46 -68 20Q-48 26 -26 2Z', ROO, 3.5));
    s += E(-6, 12, 27, 30, ROO, 3.5) + E(2, 20, 17, 19, CREAM, 3);
    s += P('M-16 26Q2 40 20 26L18 38Q2 50 -14 38Z', ROO, 3) + E(-12, 44, 22, 8, ROO, 3) + E(22, 44, 20, 8, ROO, 3);
    s += L('M-20 0Q-22 16 -8 16M20 0Q28 14 14 17', K.ink(), 11) + L('M-20 0Q-22 16 -8 16M20 0Q28 14 14 17', ROO, 5);
    function ear(cx, turn) { return G(cx, -48, 1, E(0, 0, 9, 22, ROO, 3) + E(0, 2, 4, 13, PINK), turn); }
    s += ear(-8, -18) + ear(24, 20) + E(8, -22, 25, 22, ROO, 3.5) + E(14, -10, 14, 10, CREAM, 2.6);
    s += H.eye(0, -27, 7) + H.eye(19, -27, 7) + E(15, -15, 6, 4, K.ink()) + L('M7 -8q7 6 15 0', K.ink(), 2.6) + E(-9, -14, 5, 3.5, '#FF8E9E') + E(29, -15, 4, 3.5, '#FF8E9E');
    return s;
  }
  function kangaroo(x, y, s) { return G(x, y, s, G(2, -44, 0.85, roo())); }

  return {
    id: 'australia', name: 'Australia', sky: '#FFD9A0', line: '#F8C884', ground: '#EFAE6E', ground2: '#C9713F', house: '#FFF1D8',
    accent: '#0F7F99', accent2: '#5CC4D6', ink: INK, wallInk: INK, boardA: '#FFF8EE', boardB: '#FBEBD7',
    monument: redrock, props: [koala, surfboard, kangaroo, wave],
    sky2: function () {
      return H.sun(1080, 120, 44) + H.cloud(300, 140, 1) + H.cloud(800, 100, 0.8) +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'hop', draw: function () { return G(5, 7, 0.82, roo()); } }
  };
});
