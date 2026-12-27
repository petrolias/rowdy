/* Greece: the Parthenon on its rock, an olive jar, a goat with a sandal, and an owl for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#16304F', W = '#FFFFFF', STONE = '#FFF1D6', STONE2 = '#E3C99A', ROCK = '#C99A66', BLUE = '#2F6FD0',
    CLAY = '#E07A45', OLIVE = '#7C9A3A', OWL = '#A9713F', CREAM = '#FFE8BF', YEL = '#FFD83D';

  function parthenon(x, y, s) {
    var o = P('M-130 0L-118 -46L-92 -62L-104 -78H104L96 -60L122 -42L130 0Z', ROCK, 3) + L('M-92 -62l18 22M96 -60l-24 30M-30 -40l14 20M30 -55l8 22', K.ink(), 2.4) +
      E(-112, -6, 20, 14, OLIVE, 3) + E(110, -5, 22, 13, OLIVE, 3) + R(-112, -92, 224, 14, STONE2, 3) + R(-104, -104, 208, 12, STONE, 3), i;
    for (i = 0; i < 7; i++) o += R(-99 + i * 30, -188, 18, 84, STONE, 3) + L('M' + (-90 + i * 30) + ' -180v68', STONE2, 4);
    o += R(-106, -210, 212, 22, STONE, 3);
    for (i = 0; i < 9; i++) o += R(-94 + i * 22, -206, 8, 14, STONE2, 2);
    // the old roof, with a broken corner
    o += P('M-112 -210L0 -258L70 -228L62 -218L84 -222L112 -210Z', STONE, 3) + P('M-66 -217L0 -244L52 -222L48 -217Z', STONE2, 2.4);
    return G(x, y, s, o);
  }
  function jar(x, y, s) {
    return G(x, y, s, L('M-20 -66Q-44 -62 -30 -42M20 -66Q44 -62 30 -42', K.ink(), 11) + L('M-20 -66Q-44 -62 -30 -42M20 -66Q44 -62 30 -42', CLAY, 5) +
      P('M-14 -74H14V-64C40 -52 36 -14 16 0H-16C-36 -14 -40 -52 -14 -64Z', CLAY, 3) + R(-18, -82, 36, 9, CLAY, 3, 3) +
      L('M-28 -20q7 -8 14 0t14 0t14 0t14 0', CREAM, 3) + H.face(0, -42, 1.1) + L('M4 -82q6 -12 18 -10', K.ink(), 3) + E(24, -92, 9, 5, OLIVE, 2.4) + C(10, -90, 5, '#4E5B2A', 2));
  }
  function goat(x, y, s) {
    return G(x, y, s, L('M-22 -20V-2M-8 -18V-2M14 -18V-2M26 -20V-2', K.ink(), 9) + L('M-22 -20V-4M-8 -18V-4M14 -18V-4M26 -20V-4', W, 4) +
      K.live('wag', P('M-30 -40L-44 -56L-26 -48Z', W, 3)) + E(0, -32, 34, 20, W, 3) +
      P('M14 -66Q8 -90 -6 -86Q8 -80 8 -64ZM32 -68Q36 -90 50 -84Q38 -82 40 -66Z', STONE2, 2.6) + P('M8 -62Q-8 -68 -10 -54Q2 -52 12 -54Z', W, 2.6) +
      E(26, -52, 20, 19, W, 3) + H.eye(20, -58, 6) + H.eye(35, -58, 6) + E(31, -42, 12, 8, '#F7C6C0', 2.4) + P('M24 -34l3 12l6 -12Z', W, 2.4) +
      // the sandal it is eating
      G(44, -40, 1, E(8, 2, 17, 8, '#9B5B2E', 2.6) + L('M2 -5q8 -10 16 2M8 -7v12', BLUE, 3.5), 20));
  }
  function column(x, y, s) {
    return G(x, y, s, R(-22, -8, 44, 8, STONE2, 3) + R(-15, -62, 30, 54, STONE, 3) + L('M-7 -56v44M7 -56v44', STONE2, 3.5) + R(-21, -72, 42, 10, STONE, 3, 3) + H.face(0, -36, 0.8) +
      E(0, -74, 32, 8, YEL, 3) + P('M-17 -76Q-16 -98 0 -98Q16 -98 17 -76Z', YEL, 3) + L('M-16 -81H16', '#E5484D', 6));
  }
  function boat(x, y, s) {
    return G(x, y, s, L('M0 -30V-84', K.ink(), 4) + P('M3 -82Q40 -64 34 -36H3Z', W, 3) + P('M-4 -74L-28 -38H-4Z', BLUE, 3) + K.live('wag', P('M0 -84l-18 -5l18 -6Z', '#E5484D', 2.4)) +
      P('M-44 -30H44Q38 -4 20 -4H-20Q-38 -4 -44 -30Z', BLUE, 3) + L('M-38 -23H38', W, 4) + H.eye(24, -15, 5) +
      L('M-46 -3q11 -9 23 0t23 0t23 0t23 0', '#2AA7C9', 5));
  }
  function owl() {
    var s = K.live('flap', P('M-18 -4C-52 -30 -66 -6 -56 14C-46 6 -40 20 -30 16C-28 28 -18 26 -14 18Z', OWL, 3.5));
    s += P('M-28 -30L-32 -54L-10 -42Q4 -46 18 -42L40 -54L36 -30C46 -12 44 40 4 40C-36 40 -38 -12 -28 -30Z', OWL, 3.5);
    s += E(5, 17, 22, 21, CREAM, 3) + L('M-6 10q4 5 8 0M8 10q4 5 8 0M1 21q4 5 8 0M-7 30q4 5 8 0M11 30q4 5 8 0', OWL, 2.6);
    s += C(-9, -18, 17, W, 3) + C(24, -18, 17, W, 3) + C(-5, -17, 9, K.ink()) + C(27, -17, 9, K.ink()) + C(-2, -21, 3.5, W) + C(30, -21, 3.5, W);
    s += P('M3 -8H15L9 6Z', '#F6962E', 3) + E(-20, 1, 6, 4, '#FF8E9E') + E(36, 0, 5, 4, '#FF8E9E');
    s += L('M-6 40v7M0 40v8M14 40v8M20 40v7', '#F6962E', 4.5);
    s += L('M14 3Q34 14 58 -2', '#6B4A2B', 4) + E(34, 15, 8, 4.5, OLIVE, 2.4) + E(46, -5, 8, 4.5, OLIVE, 2.4) + E(56, 8, 8, 4.5, OLIVE, 2.4) + C(45, 11, 4, '#4E5B2A', 2);
    return s;
  }

  return {
    id: 'greece', name: 'Greece', sky: '#8FD0F4', line: '#7CC2EA', ground: '#F5E3B5', ground2: '#B9C873', house: '#FFFDF6',
    accent: BLUE, accent2: '#7FB2F0', ink: INK, wallInk: INK, boardA: '#F3F9FD', boardB: '#E2EFF9',
    monument: parthenon, props: [jar, goat, column, boat],
    sky2: function () {
      return H.sun(1090, 110, 42) + H.cloud(330, 130, 1.1) + H.cloud(850, 190, 0.8) +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', '#2AA7C9', 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'fly', draw: owl }
  };
});
