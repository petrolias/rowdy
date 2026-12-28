/* Monaco: the sea museum on its cliff, a little yacht, a golden barbajuan pastry, a cactus from the exotic garden,
   a seagull sunbathing in a deck chair, and an octopus in a sailor cap for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#12354A', W = '#FFFFFF', STONE = '#FFF0D2', STONE2 = '#E8C992', ROCK = '#D29A6A', ROCK2 = '#A9744C', ROOF = '#D9694F',
    GLASS = '#5BB8D6', SEA = '#1FA6B8', GREEN = '#4F9E5C', GOLD = '#FFC64A', OCTO = '#F07A9A', YEL = '#FFD83D', RED = '#E5484D';

  function museum(x, y, s) {
    var o = P('M-140 0L-124 -44L-132 -66L-108 -96H112L130 -70L122 -40L140 0Z', ROCK, 3), i;
    o += L('M-108 -70l20 30M-60 -88l-8 40M10 -80l14 34M70 -90l-6 40M108 -66l-18 34', ROCK2, 5);
    o += E(-122, -8, 20, 13, GREEN, 3) + E(118, -9, 23, 14, GREEN, 3) + E(-96, -96, 14, 10, GREEN, 3) + E(98, -96, 14, 10, GREEN, 3);
    o += R(-92, -176, 184, 80, STONE, 3) + R(-98, -184, 196, 10, STONE2, 3);
    for (i = 0; i < 7; i++) if (i !== 3) o += R(-83 + i * 25, -168, 15, 26, GLASS, 2.4, 7) + R(-83 + i * 25, -130, 15, 24, GLASS, 2.4, 7);
    o += R(-30, -206, 60, 110, STONE, 3) + P('M-36 -204L0 -232L36 -204Z', STONE2, 3) + C(0, -216, 6, GLASS, 2.4) + R(-12, -134, 24, 38, ROCK2, 3, 12) + R(-20, -190, 40, 30, GLASS, 2.4, 14);
    o += P('M-96 -184Q-78 -206 -60 -184ZM60 -184Q78 -206 96 -184Z', ROOF, 3) + L('M0 -232v-16', K.ink(), 3) + C(0, -250, 5, YEL, 2.4);
    return G(x, y, s, o);
  }
  function yacht(x, y, s) {
    return G(x, y, s, P('M-44 -30H50L30 -4H-32Z', W, 3) + L('M-37 -18H39', SEA, 5) + R(-24, -50, 44, 20, W, 3, 6) + R(-12, -66, 24, 16, W, 3, 5) +
      C(-13, -40, 4.5, GLASS, 2) + C(2, -40, 4.5, GLASS, 2) + L('M0 -66v-18', K.ink(), 3) + K.live('wag', P('M0 -84l20 6l-20 6Z', GOLD, 2.4)) +
      H.eye(28, -23, 4.5) + L('M-46 -2q11 -9 23 0t23 0t23 0t23 0', SEA, 5));
  }
  // barbajuan: a little fried pastry with a crimped edge, on a plate
  function pastry(x, y, s) {
    return G(x, y, s, E(0, -8, 44, 9, W, 3) + E(0, -9, 30, 4, '#CFE8F0') + P('M-38 -16Q-40 -64 0 -66Q40 -64 38 -16Q0 -4 -38 -16Z', GOLD, 3) +
      L('M-33 -34l8 4M-27 -49l8 7M-12 -60l4 9M4 -62l-1 9M19 -57l-6 8M30 -45l-9 6M35 -31l-9 3', '#C98A22', 3.5) + H.face(0, -28, 1) +
      P('M24 -66Q34 -84 48 -74Q40 -62 24 -66Z', GREEN, 2.6));
  }
  function cactus(x, y, s) {
    return G(x, y, s, L('M-10 -42Q-34 -42 -30 -66M10 -52Q32 -52 30 -74', K.ink(), 17) + L('M-10 -42Q-34 -42 -30 -66M10 -52Q32 -52 30 -74', GREEN, 11) +
      R(-15, -84, 30, 60, GREEN, 3, 15) + H.face(0, -58, 0.75) + C(0, -87, 7, OCTO, 2.4) + C(-30, -70, 5, YEL, 2) +
      P('M-24 -28H24L18 0H-18Z', ROOF, 3) + R(-28, -34, 56, 9, ROOF, 3, 3));
  }
  // a seagull in sunglasses, lying back in a striped deck chair
  function seagull(x, y, s) {
    return G(x, y, s, L('M-34 0L4 -46M14 0L-30 -38', '#8A5A33', 6) + P('M-44 -70L-22 -76L10 -20L40 -16L36 -4L0 -8Z', W, 3) + L('M-38 -64L-2 -13M-28 -68L6 -18', RED, 4) +
      E(2, -36, 24, 16, W, 3) + P('M-14 -40Q4 -44 20 -30Q0 -22 -14 -40Z', '#AEBDC8', 2.6) + C(12, -58, 16, W, 3) + P('M25 -56L46 -50L25 -47Z', '#F6A823', 2.6) +
      R(3, -66, 13, 10, K.ink(), 2, 4) + R(18, -66, 11, 10, K.ink(), 2, 4) + L('M16 -62h2M3 -62L-4 -60', K.ink(), 2.4) + L('M6 -63l4 -1', W, 2) + E(8, -49, 4, 2.6, '#FF8E9E') +
      L('M14 -24L26 -12l10 0M2 -22L12 -8l10 0', '#F6A823', 4.5) + K.live('wag', L('M46 -8v-26', K.ink(), 3) + R(40, -28, 13, 22, GOLD, 2.4, 3)));
  }
  function octopus() {
    var legs = 'M-30 8Q-46 30 -58 24M-20 18Q-28 46 -44 44M-6 22Q-4 48 -16 54M10 22Q10 48 24 52M24 18Q34 42 50 40M34 8Q50 26 60 16';
    var s = L(legs, K.ink(), 16) + L(legs, OCTO, 10);
    s += P('M-38 8C-46 -52 46 -56 42 8Q40 26 2 26Q-34 26 -38 8Z', OCTO, 3.5) + H.eye(-9, -10, 11) + H.eye(19, -10, 11) + P('M-2 7q7 13 14 0Z', '#8E2F4C', 2.4);
    s += E(-24, 6, 7, 4.5, '#FF9EB0') + E(32, 6, 6, 4.5, '#FF9EB0') + C(-24, -20, 3, '#FFC1CF') + C(-18, -30, 4, '#FFC1CF');
    s += E(5, -40, 27, 8, W, 3) + P('M-14 -42Q-12 -58 6 -58Q24 -58 24 -42Z', W, 3) + L('M-12 -42H22', SEA, 5) + C(5, -59, 4.5, RED, 2);
    return s;
  }

  return {
    id: 'monaco', name: 'Monaco', sky: '#A6E3EC', line: '#8FD6E2', ground: '#F4DFB4', ground2: '#8FC06A', house: '#FFF2E0',
    accent: '#17798A', accent2: '#6FC9D2', ink: INK, wallInk: INK, boardA: '#F2FBFC', boardB: '#DFF2F5',
    monument: museum, props: [yacht, pastry, cactus, seagull],
    sky2: function () {
      return H.sun(1090, 110, 42) + H.cloud(320, 135, 1.1) + H.cloud(820, 175, 0.8) + H.hill(370, 650, 560, 210, '#9CC9A0') + H.hill(790, 650, 520, 150, '#B3D6A8') +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'swim', draw: function () { return G(0, 5, 0.88, octopus()); } }
  };
});
