/* Thailand: a golden-roofed pavilion by the water, mango sticky rice, a tuk-tuk, a longtail boat, a monkey with a coconut hat and a baby elephant. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#3B1F4A', W = '#FFFFFF', GOLD = '#FFC93C', CREAM = '#FFF0C9', ROOF = '#D9482F', TEAL = '#1F9E8E', MANGO = '#FFB020',
    WOOD = '#A8693A', LEAF = '#4FA94D', ELE = '#9DB4D6', PINK = '#FF9EB5', MONKEY = '#B9793F', ROCK = '#B8A58C', SEA = '#35B6C9';

  // the open pavilion: a deck, four posts and two sweeping roofs with curled tips
  function roof(w, y, h) {
    return P('M' + (-w - 18) + ' ' + (y - 18) + 'Q' + (-w) + ' ' + (y + 6) + ' ' + (-w + 24) + ' ' + y + 'H' + (w - 24) + 'Q' + w + ' ' + (y + 6) + ' ' + (w + 18) + ' ' + (y - 18) +
      'Q' + (w - 14) + ' ' + (y - 16) + ' ' + (w * 0.62) + ' ' + (y - h * 0.45) + 'Q' + (w * 0.22) + ' ' + (y - h * 0.7) + ' 0 ' + (y - h) +
      'Q' + (-w * 0.22) + ' ' + (y - h * 0.7) + ' ' + (-w * 0.62) + ' ' + (y - h * 0.45) + 'Q' + (-w + 14) + ' ' + (y - 16) + ' ' + (-w - 18) + ' ' + (y - 18) + 'Z', ROOF, 3.5) +
      L('M' + (-w + 24) + ' ' + (y - 7) + 'H' + (w - 24), GOLD, 7);
  }
  function monument(x, y, s) {
    var o = R(-124, -24, 248, 24, WOOD, 3, 3) + R(-108, -40, 216, 16, CREAM, 3), i, px = [-92, -40, 28, 80];
    for (i = 0; i < 4; i++) o += R(px[i], -128, 12, 88, GOLD, 3);
    o += L('M-108 -62H-92M-80 -62H-40M-28 -62H28M40 -62H80M92 -62H108', K.ink(), 4) + H.face(0, -86, 1.3);
    o += roof(108, -128, 74) + roof(70, -186, 66) + L('M0 -250v-16', K.ink(), 8) + L('M0 -250v-15', GOLD, 4) + C(0, -270, 6, GOLD, 3);
    return G(x, y, s, o);
  }
  // mango sticky rice on a leaf
  function rice(x, y, s) {
    return G(x, y, s, E(0, -10, 44, 11, W, 3) + E(0, -14, 34, 7, LEAF, 2.4) + P('M-34 -16C-38 -46 -2 -52 4 -16Z', W, 3) + H.face(-16, -28, 0.62) +
      P('M2 -14Q2 -52 32 -56Q48 -36 36 -14Z', MANGO, 3) + L('M13 -18Q14 -40 29 -50M25 -17Q28 -32 39 -40', CREAM, 3) + E(-14, -46, 7, 4, LEAF, 2.2));
  }
  function tuktuk(x, y, s) {
    return G(x, y, s, P('M-42 -62Q-40 -80 -20 -80H24Q40 -80 40 -62Z', GOLD, 3) + L('M-36 -62V-30M-6 -62V-30M32 -62V-42', K.ink(), 5) +
      P('M-44 -34H18L28 -52Q46 -48 46 -28V-16H-44Z', TEAL, 3) + L('M-38 -26H14', GOLD, 4) + H.eye(34, -34, 6) + L('M30 -23q6 5 11 0', K.ink(), 2.4) +
      C(-26, -12, 12, K.ink()) + C(-26, -12, 4.5, W) + C(28, -12, 12, K.ink()) + C(28, -12, 4.5, W));
  }
  function boat(x, y, s) {
    return G(x, y, s, L('M-30 -52V-26M14 -52V-26', K.ink(), 4) + P('M-40 -50Q-8 -70 24 -50Z', TEAL, 3) +
      P('M-48 -28H20Q36 -34 42 -74L52 -70Q52 -18 20 -4H-30Q-46 -10 -48 -28Z', WOOD, 3) + L('M-42 -18H30', GOLD, 4) +
      K.live('wag', L('M44 -68q14 4 10 20', PINK, 5) + L('M44 -66q18 -4 20 8', GOLD, 5)) + H.eye(8, -16, 5) + H.eye(22, -16, 5) +
      L('M-48 -3q12 -9 24 0t24 0t24 0t24 0', SEA, 5));
  }
  // a monkey who tried a coconut shell as a hat
  function monkey(x, y, s) {
    return G(x, y, s, K.live('wag', L('M16 -12Q48 -6 40 -36Q34 -48 28 -38', K.ink(), 10) + L('M16 -12Q48 -6 40 -36Q34 -48 28 -38', MONKEY, 5)) +
      E(0, -20, 20, 20, MONKEY, 3) + E(0, -16, 11, 12, CREAM) + E(-13, -2, 10, 5, CREAM, 2.6) + E(13, -2, 10, 5, CREAM, 2.6) +
      C(-27, -52, 9, MONKEY, 3) + C(27, -52, 9, MONKEY, 3) + C(0, -52, 25, MONKEY, 3) + E(0, -46, 19, 16, CREAM) + H.face(0, -48, 0.9) +
      P('M-30 -62Q-28 -92 2 -92Q30 -92 28 -66L18 -72L8 -64L-4 -72L-18 -62Z', '#7A4A2C', 3) + L('M-14 -82l5 4M2 -84l4 5', CREAM, 2.6));
  }
  function elephant() {
    var s = L('M-30 20V38M-12 24V40M10 24V40M26 20V38', K.ink(), 18) + L('M-30 20V37M-12 24V39M10 24V39M26 20V37', ELE, 12);
    s += K.live('wag', L('M-40 2Q-56 8 -54 22', K.ink(), 6)) + E(-10, 10, 35, 26, ELE, 3.5);
    s += K.live('flap', E(-9, -20, 20, 24, ELE, 3.5) + E(-9, -20, 11, 15, PINK));
    s += C(18, -16, 29, ELE, 3.5) + P('M32 -4Q34 24 50 20Q58 16 54 6L47 8Q46 14 43 10Q44 2 46 -10Z', ELE, 3.5) + E(42, -10, 8, 9, ELE);
    s += H.eye(14, -22, 7.5) + H.eye(35, -23, 7.5) + L('M22 -4q7 6 13 1', K.ink(), 2.6) + E(6, -9, 5, 3.5, PINK);
    // a flower behind the ear
    s += C(4, -46, 6, W, 2.4) + C(13, -42, 6, W, 2.4) + C(-2, -38, 6, W, 2.4) + C(6, -40, 4.5, GOLD, 2);
    s += C(51, -12, 3.5, SEA, 2) + C(56, -24, 4.5, SEA, 2) + C(48, -34, 3, SEA, 2);
    return s;
  }
  function karst(x, y, s) {
    return G(x, y, s, P('M-36 0Q-26 -40 -48 -92Q-44 -150 0 -152Q48 -148 44 -96Q28 -50 36 0Z', ROCK, 3) + P('M-46 -106Q-48 -154 0 -154Q48 -152 44 -104Q22 -124 6 -108Q-20 -126 -46 -106Z', LEAF, 3));
  }

  return {
    id: 'thailand', name: 'Thailand', sky: '#AEE3F5', line: '#96D6EE', ground: '#F6DFA8', ground2: '#8CC46A', house: '#FFF7E3',
    accent: ROOF, accent2: TEAL, ink: INK, wallInk: INK, boardA: '#F5FBFD', boardB: '#E5F3F8',
    monument: monument, props: [rice, tuktuk, monkey, boat],
    sky2: function () {
      return H.sun(1085, 115, 42) + H.cloud(340, 140, 1.1) + H.cloud(840, 190, 0.85) +
        P('M-20 636q40 -14 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) +
        karst(470, 655, 1.3) + karst(580, 660, 0.7) + karst(870, 658, 0.95) + H.palm(360, 700, 1.3) + L('M660 676h60M960 684h40', W, 4);
    },
    pet: { move: 'hop', draw: elephant }
  };
});
