/* Israel: white houses with round balconies by the sea, a pita full of falafel, a pomegranate, an ibex on a desert rock,
   a tortoise floating on the very salty Dead Sea, and a hoopoe for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#3D2645', W = '#FFFFFF', WALL = '#FFF8EA', SHADE = '#E8D8BC', GLASS = '#7FD3DD', SEA = '#1FB0B5', SAND = '#E9B977', ROCK = '#C98758',
    PINK = '#FF8E9E', RED = '#D94F5C', GREEN = '#6DAA4A', PITA = '#F0CC85', BROWN = '#9A6234', PEACH = '#EFA66A', YEL = '#FFD83D';

  // a house with round balconies, standing on y 0
  function block(x, w, h, floors) {
    var o = R(x, -h, w, h, WALL, 3, 6), i, fy;
    for (i = 0; i < floors; i++) {
      fy = -h + 16 + i * ((h - 24) / floors);
      o += R(x + 10, fy, w - 24, 14, GLASS, 2.4, 6) + R(x - 4, fy + 16, w + 2, 9, SHADE, 3, 5);
    }
    return o;
  }
  function city(x, y, s) {
    return G(x, y, s, block(-124, 76, 130, 3) + block(-40, 82, 196, 4) + block(52, 72, 108, 2) + R(-16, -216, 34, 20, SHADE, 3, 8) +
      H.palm(-42, 0, 0.9) + H.palm(122, 0, 0.75) + E(20, 0, 34, 10, GREEN, 3) + E(-96, 0, 28, 9, GREEN, 3));
  }
  function pita(x, y, s) {
    return G(x, y, s, C(-20, -52, 13, BROWN, 3) + C(6, -58, 14, BROWN, 3) + C(26, -48, 12, BROWN, 3) + E(-30, -42, 14, 8, GREEN, 3) + C(-4, -46, 8, RED, 2.6) + E(20, -40, 14, 7, GREEN, 3) +
      P('M-44 -40H44Q42 0 0 0Q-42 0 -44 -40Z', PITA, 3) + L('M-30 -30q8 -4 14 0M20 -12q8 -2 12 -8', '#D9A54F', 3.5) + H.face(0, -22, 1));
  }
  function pomegranate(x, y, s) {
    return G(x, y, s, P('M-10 -62L-14 -80L-4 -72L0 -84L6 -72L16 -80L10 -62Z', RED, 3) + C(0, -34, 33, RED, 3) + L('M-22 -48q6 -10 16 -12', '#F59AA2', 5) +
      H.face(0, -32, 1.1) + E(36, -4, 14, 6, GREEN, 2.6) + C(-34, -6, 6, '#C23A50', 2.4) + C(-22, -3, 4, '#C23A50', 2));
  }
  // an ibex in sunglasses, proud on a rock
  function ibex(x, y, s) {
    var horn = 'M2 -70Q-6 -108 -40 -92Q-12 -96 -12 -66Z';
    return G(x, y, s, P('M-46 0L-34 -22L-6 -16L20 -24L46 0Z', ROCK, 3) + L('M-20 -34V-18M-4 -34V-16M14 -34V-20M24 -36V-22', K.ink(), 9) + L('M-20 -34V-20M-4 -34V-18M14 -34V-22M24 -36V-24', PEACH, 4) +
      E(0, -42, 30, 17, PEACH, 3) + P('M-26 -50l-14 -8l6 16Z', PEACH, 2.6) + P(horn, BROWN, 3) + G(14, 0, 1, P(horn, BROWN, 3)) +
      E(18, -62, 19, 18, PEACH, 3) + E(26, -53, 12, 9, WALL, 2.4) + C(30, -56, 2.6, K.ink()) + L('M20 -49q6 4 12 0', K.ink(), 2.2) +
      R(4, -71, 15, 11, K.ink(), 0, 4) + R(23, -71, 15, 11, K.ink(), 0, 4) + L('M18 -68h6', K.ink(), 2.4) + L('M7 -68h5M26 -68h5', W, 2) + P('M20 -45l4 14l6 -14Z', BROWN, 2.4));
  }
  // nobody sinks here: a tortoise floats on its back and takes it easy
  function floater(x, y, s) {
    return G(x, y, s, E(-4, -22, 30, 16, '#5E9A4C', 3) + L('M-20 -28l10 8l14 -10l12 10', '#43752F', 3) + E(-4, -30, 24, 11, '#F2DE9A', 3) +
      C(34, -34, 15, '#A5CF72', 3) + L('M27 -37q4 4 8 0M38 -37q4 4 8 0', K.ink(), 2.4) + L('M31 -28q5 4 9 0', K.ink(), 2.2) + E(44, -30, 4, 3, PINK) +
      L('M-30 -28l-10 -14M-12 -34l-6 -14', K.ink(), 10) + L('M-30 -28l-10 -14M-12 -34l-6 -14', '#A5CF72', 5) +
      L('M6 -38V-70', K.ink(), 4) + K.live('wag', P('M-20 -68Q6 -100 32 -68Q19 -76 6 -68Q-7 -76 -20 -68Z', YEL, 3)) +
      P('M-50 -10q12 -9 25 0t25 0t25 0t25 0V0Q0 6 -50 0Z', SEA, 3) + L('M-38 -3h12M10 -3h16', W, 3) + P('M-48 -12l6 -14l8 14Z', W, 2.4));
  }
  function hoopoe() {
    var s = K.live('wag', P('M-24 20L-58 36L-52 46L-16 34Z', '#4A3550', 3.5) + L('M-48 36l6 8', W, 4));
    s += E(-6, 14, 28, 24, PEACH, 3.5);
    s += K.live('flap', P('M-14 4C-44 -8 -60 14 -50 30C-32 36 -10 28 2 14Z', '#4A3550', 3.5) + L('M-42 14l8 16M-30 9l8 20M-18 8l6 16', W, 4));
    var feathers = [[-32, -46, -62], [-16, -58, -34], [4, -63, -6], [24, -58, 22]];
    feathers.forEach(function (f) { s += G(f[0], f[1], 1, E(0, 0, 7, 17, PEACH, 3) + E(0, -11, 4, 5, K.ink()), f[2]); });
    s += C(10, -22, 25, PEACH, 3.5) + P('M32 -24Q52 -22 66 -6Q50 -14 31 -13Z', '#5A4050', 3);
    s += H.eye(3, -26, 7) + H.eye(22, -26, 7) + E(-3, -13, 5, 3.5, PINK) + E(27, -13, 4, 3, PINK) + L('M12 -13q5 5 10 1', K.ink(), 2.4);
    s += L('M-12 37v10M4 37v10M-18 47h10M-1 47h10', K.ink(), 3.5);
    return s;
  }

  return {
    id: 'israel', name: 'Israel', sky: '#BDE4F5', line: '#A8D8EE', ground: '#F4D9A6', ground2: '#D9A866', house: '#FFF3DC',
    accent: '#C85A3C', accent2: '#F2A06B', ink: INK, wallInk: INK, boardA: '#FFF9F0', boardB: '#FAEDDA',
    monument: city, props: [pita, ibex, pomegranate, floater],
    sky2: function () {
      return H.sun(1090, 112, 42) + H.cloud(300, 130, 1) + H.cloud(810, 180, 0.9) + H.hill(150, 650, 420, 120, SAND) + H.hill(440, 650, 300, 74, ROCK) +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'fly', draw: function () { return G(-3, 9, 0.82, hoopoe()); } }
  };
});
