/* Montenegro: a tall arched bridge over a green canyon, the black lake with its pines, fried dough balls with honey, olives, a donkey asleep in a raft, and a tortoise for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#123A35', W = '#FFFFFF', STONE = '#EFE6D2', STONE2 = '#C9BBA0', ROCK = '#8C97A6', PINE = '#2F7D5B', WATER = '#22A6B3',
    HONEY = '#F4A62A', DOUGH = '#E8A857', SHELL = '#8A9A3C', SKIN = '#B7D27A', PINK = '#FF8E9E', DONKEY = '#A9A2A0';

  function pine(x, y, s) {
    return G(x, y, s, R(-5, -14, 10, 14, '#8A5A33', 2.6) + P('M-30 -12L-12 -38H-20L-6 -60H-12L0 -82L12 -60H6L20 -38H12L30 -12Z', PINE, 3));
  }
  function bridge(x, y, s) {
    var o = P('M-134 0V-150L-112 -168L-96 -148L-84 -60L-66 0Z', ROCK, 3) + P('M134 0V-160L116 -182L98 -154L86 -60L66 0Z', ROCK, 3), i;
    o += L('M-118 -130l16 30M112 -140l-14 34M-110 -60l14 20M106 -56l-12 26', K.ink(), 2.4);
    // five arches under one long road
    o += P('M-130 -150H130V-4H108V-70Q90 -122 72 -70V-4H56V-72Q34 -138 12 -72V-4H-12V-72Q-34 -138 -56 -72V-4H-72V-70Q-90 -122 -108 -70V-4H-130Z', STONE, 3);
    o += R(-136, -164, 272, 16, STONE2, 3);
    for (i = 0; i < 12; i++) o += L('M' + (-124 + i * 22.5) + ' -164v-12', K.ink(), 3);
    o += L('M-132 -176H132', K.ink(), 3.5) + H.face(0, -128, 1);
    o += pine(-112, -148, 0.8) + pine(114, -160, 0.9) + L('M-64 -4q11 -9 22 0t22 0t22 0t22 0t22 0t22 0', WATER, 8);
    return G(x, y, s, o);
  }
  function pines(x, y, s) {
    return G(x, y, s, pine(-18, -6, 0.8) + pine(18, -6, 0.95) + E(0, -6, 38, 9, WATER, 3) + L('M-20 -7h12M8 -4h14', W, 3) + H.face(18, -36, 0.6));
  }
  // a bowl of little fried dough balls, with honey
  function dough(x, y, s) {
    var o = '', i, b = [[-18, -34], [0, -36], [18, -34], [-9, -50], [10, -50], [0, -64]];
    for (i = 0; i < b.length; i++) o += C(b[i][0], b[i][1], 12, DOUGH, 2.8);
    o += P('M-12 -70Q0 -80 12 -70Q14 -60 8 -62Q6 -50 2 -62Q-4 -58 -6 -64Q-14 -60 -12 -70Z', HONEY, 2.4);
    return G(x, y, s, o + P('M-34 -30H34Q30 0 14 0H-14Q-30 0 -34 -30Z', '#D9534A', 3) + L('M-28 -22q7 6 14 0t14 0t14 0t14 0', W, 2.6) + H.face(0, -10, 0.6));
  }
  function olives(x, y, s) {
    return G(x, y, s, P('M-8 0Q-2 -18 -12 -36H10Q2 -18 8 0Z', '#A77B4E', 3) + C(-20, -44, 19, '#8FAE5B', 3) + C(20, -46, 19, '#8FAE5B', 3) + C(0, -62, 24, '#8FAE5B', 3) +
      E(-22, -44, 4.5, 6, '#4E5B2A', 2) + E(22, -52, 4.5, 6, '#4E5B2A', 2) + E(12, -34, 4.5, 6, '#4E5B2A', 2) + H.face(0, -60, 0.8));
  }
  // a donkey fast asleep in a rubber raft
  function raft(x, y, s) {
    var o = P('M-24 -30L-34 -74Q-20 -74 -12 -38ZM4 -38Q10 -76 24 -76L18 -30Z', DONKEY, 3) + E(-4, -30, 24, 20, DONKEY, 3) + E(4, -20, 17, 11, '#E8DFD6', 2.6);
    o += L('M-16 -36q5 5 10 0M2 -36q5 5 10 0M0 -18q5 4 10 0', K.ink(), 2.6) + E(-20, -24, 4, 3, PINK);
    o += R(-48, -20, 96, 20, '#F2B134', 3, 10) + L('M-38 -10H38', W, 4) + L('M30 -58h9l-9 10h9M44 -74h7l-7 8h7', INK, 2.8);
    return G(x - 4 * s, y, s * 0.8, o + L('M-48 3q12 -9 24 0t24 0t24 0t24 0', WATER, 5));
  }
  function tortoise() {
    var s = E(-26, 30, 11, 9, SKIN, 3) + E(20, 32, 11, 9, SKIN, 3) + P('M-42 22L-56 26L-40 30Z', SKIN, 3);
    s += P('M-46 24C-48 -40 30 -40 30 24Z', SHELL, 3.5) + P('M-24 -4L-8 -16L8 -4L2 14H-18Z', '#C9C65A', 2.6) + L('M-24 -4l-16 4M-8 -16v-10M8 -4l14 -6M2 14l6 10M-18 14l-6 10', K.ink(), 2.4);
    s += R(-48, 20, 80, 10, '#E3C668', 3, 5);
    s += C(32, -6, 25, SKIN, 3.5) + H.eye(25, -14, 7.5) + H.eye(43, -14, 7.5) + L('M27 3q8 8 17 0', INK, 2.8) + E(18, 2, 5, 3.5, PINK) + E(51, 1, 4, 3.5, PINK);
    // a little daisy behind the ear
    s += C(14, -32, 4.5, W, 2) + C(22, -34, 4.5, W, 2) + C(14, -24, 4.5, W, 2) + C(21, -26, 4.5, W, 2) + C(18, -29, 4, '#FFD83D', 2);
    return s;
  }

  return {
    id: 'montenegro', name: 'Montenegro', sky: '#B5DEF2', line: '#9DD0EA', ground: '#E9E6C2', ground2: '#8FB873', house: '#FFFBEF',
    accent: '#1E7F6E', accent2: '#E08A3C', ink: INK, wallInk: INK, boardA: '#F2FAF8', boardB: '#E0F1EC',
    monument: bridge, props: [pines, dough, olives, raft],
    sky2: function () {
      var o = H.sun(1090, 110, 42) + H.cloud(320, 140, 1.1) + H.cloud(830, 120, 0.9), i;
      o += P('M-20 660L90 390L170 500L300 300L440 520L560 420L700 660Z', ROCK, 3) + P('M260 362L300 300L342 366L318 356L300 374L282 354ZM70 438L90 390L116 428L92 422Z', W, 2.6);
      for (i = 0; i < 9; i++) o += pine(40 + i * 68, 646 + (i % 2) * 14, 1.1);
      return o + P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', WATER, 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'hop', draw: tortoise }
  };
});
