/* Tanzania: Kilimanjaro with its flat snowy top, a sailing dhow, bananas, a baobab, a turtle wearing a coconut shell, and a young chimpanzee for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2A1E45', W = '#FFFFFF', ROCK = '#8C7AA8', ROCK2 = '#6F5E8E', GREEN = '#4E9355', SEA = '#1FB5B8', WOOD = '#A06A3D', BARK = '#B98A72',
    LEAF = '#5FA84B', YEL = '#FFD83D', CHIMP = '#5A4038', SKIN = '#F2C39B', TURTLE = '#7CC46A', SHELL = '#8A5A33', RED = '#E5484D', CHEEK = '#FF8E9E';

  function kili(x, y, s) {
    return G(x, y, s, P('M-138 0Q-86 -56 -62 -144Q-54 -168 -38 -170L40 -172Q56 -170 66 -146Q90 -60 138 0Z', ROCK, 3) +
      P('M-55 -154Q-50 -170 -38 -170L40 -172Q54 -170 60 -158L52 -138L42 -152L30 -116L18 -150L4 -134L-10 -154L-24 -124L-34 -152L-48 -140Z', W, 3) +
      L('M-48 -112L-70 -60M36 -108L66 -54M-4 -116L-8 -76', ROCK2, 5) + P('M-138 0Q-100 -50 -60 -40Q-30 -70 6 -42Q42 -72 70 -40Q106 -52 138 0Z', GREEN, 3));
  }
  // a wooden dhow with its slanting sail
  function dhow(x, y, s) {
    return G(x, y, s, L('M2 -26V-84', K.ink(), 5) + L('M-30 -52L24 -100', K.ink(), 4) + P('M-30 -52L24 -100Q52 -66 36 -30Q8 -46 -30 -52Z', '#FFF3DC', 3) + H.face(16, -62, 0.8) +
      P('M-50 -34Q-20 -20 20 -24L50 -36Q40 -4 14 -4H-22Q-42 -10 -50 -34Z', WOOD, 3) + L('M-36 -20Q0 -10 36 -22', YEL, 4) +
      L('M-46 -2q11 -9 23 0t23 0t23 0t23 0', SEA, 5));
  }
  function baobab(x, y, s) {
    return G(x, y, s, P('M-30 0Q-16 -30 -24 -62L-40 -78L-28 -80L-14 -70L-10 -90H0L2 -70L14 -88L24 -84L18 -64L42 -74L44 -66L24 -54Q18 -28 30 0Z', BARK, 3) +
      E(-40, -84, 17, 11, LEAF, 2.6) + E(-6, -96, 19, 12, LEAF, 2.6) + E(22, -92, 17, 11, LEAF, 2.6) + E(44, -74, 14, 10, LEAF, 2.6) + H.face(0, -38, 1.05) + E(-34, -3, 14, 5, '#D6B45A', 2) + E(34, -3, 14, 5, '#D6B45A', 2));
  }
  function bananas(x, y, s) {
    var o = L('M2 -76V-60', SHELL, 9), i;
    for (i = 0; i < 4; i++) o += G(-30 + i * 19, -34 + (i === 0 || i === 3 ? 4 : 0), 1, P('M6 -30Q-18 -8 -2 26Q4 30 10 26Q0 2 18 -26Z', YEL, 3) + L('M2 25l5 3', K.ink(), 4), 18 - i * 12);
    return G(x, y, s, o + H.face(0, -34, 0.85));
  }
  // a turtle who found half a coconut and made it a hat
  function turtle(x, y, s) {
    return G(x, y, s, E(-28, -5, 10, 6, TURTLE, 2.6) + E(14, -5, 10, 6, TURTLE, 2.6) + P('M-44 -12Q-40 -58 -8 -58Q24 -58 28 -12Z', SHELL, 3) +
      L('M-26 -18l8 -22h18l8 22M-8 -40v-16M-18 -40l-16 -6M0 -40l18 -4', '#C99456', 3) + L('M-44 -12H28', '#C99456', 6) +
      E(36, -30, 18, 17, TURTLE, 3) + H.eye(30, -33, 5.5) + H.eye(43, -33, 5.5) + L('M31 -22q6 5 12 0', K.ink(), 2.4) + E(24, -25, 4, 3, CHEEK) +
      K.live('wag', P('M20 -45Q22 -68 38 -66Q54 -64 52 -45Z', SHELL, 3) + E(36, -45, 16, 4, '#FFF3DC', 2.4) + L('M32 -58l-2 -4M42 -57l2 -4', '#C99456', 2)));
  }
  function chimp() {
    var tuft = P('M-10 -44Q-8 -62 2 -50Q6 -64 14 -46Z', CHIMP, 3);
    var s = E(-6, 24, 26, 22, CHIMP, 3.5) + E(-2, 28, 13, 14, SKIN, 2) + E(-22, 44, 14, 7, SKIN, 3) + E(14, 44, 14, 7, SKIN, 3);
    s += K.live('flap', L('M-26 14Q-52 14 -54 -12', K.ink(), 16) + L('M-26 14Q-52 14 -54 -12', CHIMP, 10) + C(-54, -15, 8, SKIN, 3));
    s += L('M16 16Q38 28 46 18', K.ink(), 16) + L('M16 16Q38 28 46 18', CHIMP, 10) + P('M38 6Q52 -2 62 -14Q64 10 44 22Z', YEL, 3) + C(46, 17, 7, SKIN, 3);
    s += C(-28, -16, 13, SKIN, 3) + C(32, -16, 13, SKIN, 3) + C(-28, -16, 6, '#E59C8A') + C(32, -16, 6, '#E59C8A') + tuft + E(2, -18, 31, 29, CHIMP, 3.5);
    s += P('M2 -28C12 -42 30 -28 22 -14C32 6 16 9 2 9C-12 9 -28 6 -18 -14C-26 -28 -8 -42 2 -28Z', SKIN, 2.4);
    s += H.eye(-7, -20, 8) + H.eye(12, -20, 8) + C(-1, -7, 1.8, K.ink()) + C(6, -7, 1.8, K.ink()) + L('M-7 0q9 8 19 0', K.ink(), 2.6) + E(-17, -5, 4.5, 3, CHEEK) + E(22, -5, 4.5, 3, CHEEK);
    return s;
  }

  return {
    id: 'tanzania', name: 'Tanzania', sky: '#D9C6F5', line: '#CAB3EE', ground: '#FFE3A3', ground2: '#E0B066', house: '#FFF8E6',
    accent: '#0F8E93', accent2: '#F4793B', ink: INK, wallInk: INK, boardA: '#FAF6FF', boardB: '#EEE6FB',
    monument: kili, props: [dhow, bananas, baobab, turtle],
    sky2: function () {
      return H.sun(120, 110, 42) + H.cloud(390, 130, 1) + H.cloud(930, 110, 0.9) + kili(590, 652, 2.2) +
        H.cloud(420, 480, 1.1) + H.cloud(790, 500, 0.9) +
        P('M-20 644q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) +
        L('M180 684h60M560 672h50M800 690h54', W, 4) + dhow(360, 668, 0.9) + H.palm(1150, 660, 1.5) + H.palm(1080, 668, 1);
    },
    pet: { move: 'hop', draw: function () { return G(-2, 4, 0.95, chimp()); } }
  };
});
