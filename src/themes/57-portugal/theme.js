/* Portugal: the Belém tower by the river, a custard tart, a yellow tram, a cork oak, a surfing sardine, and a little rooster. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1E2F55', W = '#FFFFFF', STONE = '#FFF0CF', STONE2 = '#DDBF86', BLUE = '#2D66C4', SEA = '#38A9C4', ROOF = '#E0663C',
    CRUST = '#D9913F', CREAM = '#FFD559', TRAM = '#FFC928', BARK = '#B9764A', LEAF = '#5F9A4C', FISH = '#9FC4D8', RED = '#D93A2B';

  function merlons(x, y, n, step) {
    var o = '', i;
    for (i = 0; i < n; i++) o += P('M' + (x + i * step) + ' ' + y + 'v-10q7 -10 14 0v10Z', STONE, 2.6);
    return o;
  }
  function dome(x, y) { return R(x - 14, y, 28, 20, STONE, 3) + P('M' + (x - 16) + ' ' + y + 'q0 -24 16 -24t16 24Z', STONE2, 3) + C(x, y - 28, 4, STONE2, 2.4); }
  function tower(x, y, s) {
    var o = P('M-130 -6L-116 -62H116L130 -6Z', STONE, 3) + merlons(-112, -62, 9, 26) + dome(-112, -84) + dome(112, -84), i;
    for (i = 0; i < 6; i++) o += P('M' + (-95 + i * 36) + ' -18v-20q8 -12 16 0v20Z', BLUE, 2.6);
    o += R(-48, -176, 96, 108, STONE, 3) + merlons(-46, -176, 4, 26) + R(-60, -136, 120, 12, STONE2, 3);
    o += P('M-30 -138v-18q9 -13 18 0v18ZM12 -138v-18q9 -13 18 0v18Z', BLUE, 2.6) + P('M-14 -84v-20q14 -18 28 0v20Z', BLUE, 2.6);
    o += R(-30, -224, 60, 40, STONE, 3) + merlons(-28, -224, 2, 40) + dome(-40, -204) + dome(40, -204) + H.face(0, -205, 0.8);
    return G(x, y, s, o + L('M-132 -3q11 -8 22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0', SEA, 6));
  }
  function tart(x, y, s) {
    return G(x, y, s, P('M-40 -44L-28 0H28L40 -44Z', CRUST, 3) + L('M-22 -36l5 30M0 -34v28M22 -36l-5 30', STONE2, 3) + E(0, -46, 41, 17, CRUST, 3) + E(0, -48, 32, 12, CREAM, 2.6) +
      E(-12, -52, 8, 3.5, '#A8561F') + E(14, -45, 6, 3, '#A8561F') + H.face(0, -24, 0.95) + L('M-10 -66q-8 -8 0 -15M10 -66q-8 -8 0 -15', K.ink(), 2.4));
  }
  function tram(x, y, s) {
    return G(x, y, s, L('M0 -74L14 -92', K.ink(), 3) + R(-42, -72, 84, 60, TRAM, 3, 12) + R(-36, -76, 72, 9, W, 3, 4) + R(-33, -60, 18, 22, '#BFE6F6', 2.6, 3) + R(-9, -60, 18, 22, '#BFE6F6', 2.6, 3) + R(15, -60, 18, 22, '#BFE6F6', 2.6, 3) +
      L('M-40 -32H40', W, 4) + H.face(0, -23, 0.65) + C(-24, -9, 9, '#4A5568', 3) + C(24, -9, 9, '#4A5568', 3) + C(-24, -9, 3, W) + C(24, -9, 3, W));
  }
  function cork(x, y, s) {
    return G(x, y, s, P('M-13 0Q-6 -26 -12 -48H12Q6 -26 13 0Z', BARK, 3) + L('M-6 -40v14M4 -30v18M-4 -14v8', K.ink(), 2.2) +
      P('M-30 -44C-58 -48 -52 -80 -28 -76C-30 -100 6 -104 14 -86C36 -98 56 -74 40 -64C56 -48 34 -36 20 -46C8 -34 -20 -34 -30 -44Z', LEAF, 3) + H.face(2, -66, 0.85) + C(-32, -58, 4, BARK, 2) + C(32, -54, 4, BARK, 2));
  }
  // the joke: a sardine in sunglasses surfs a wave
  function surfer(x, y, s) {
    return G(x, y, s, P('M-46 0C-40 -34 -6 -40 6 -24C-10 -28 -14 -12 0 -10C18 -18 34 -16 46 0Z', SEA, 3) + L('M-34 -12q8 -14 24 -16', W, 4) +
      E(8, -26, 38, 7, ROOF, 3) + P('M-18 -52L-38 -66L-34 -48L-40 -34L-18 -42Z', FISH, 3) + E(8, -48, 30, 17, FISH, 3) + L('M-6 -56q6 8 0 16M4 -60q6 10 0 22', BLUE, 2.6) +
      R(14, -58, 11, 9, K.ink(), 0, 3) + R(28, -58, 10, 9, K.ink(), 0, 3) + L('M24 -55h6', K.ink(), 2.4) + L('M20 -41q7 6 14 0', K.ink(), 2.6) + E(12, -42, 4, 3, '#FF8E9E'));
  }
  function rooster() {
    var s = K.live('wag', P('M-22 4C-52 8 -66 -22 -52 -36C-48 -20 -40 -18 -32 -16C-48 -32 -38 -46 -26 -44C-30 -28 -18 -18 -10 -8Z', BLUE, 3.5) + L('M-50 -24q6 14 26 20', LEAF, 5));
    s += L('M-6 28v16M14 28v16', K.ink(), 9) + L('M-6 28v16M14 28v16', '#F6962E', 4) + L('M-13 45h14M7 45h14', '#F6962E', 4.5);
    s += E(2, 10, 30, 25, '#3A3F5C', 3.5) + E(24, -16, 21, 22, '#3A3F5C', 3.5);
    s += P('M10 -34C2 -50 16 -54 20 -44C20 -58 36 -58 34 -44C44 -54 52 -42 40 -32Z', RED, 3.5) + P('M42 -18L60 -10L42 -5Z', CREAM, 3) + E(41, 2, 5, 8, RED, 2.6);
    s += H.eye(20, -20, 8) + H.eye(36, -20, 7) + E(17, -8, 5, 3.5, '#FF8E9E');
    s += K.live('flap', P('M-18 2C-6 -8 18 0 16 16C4 26 -16 20 -18 2Z', RED, 3.5) + C(-8, 6, 3, CREAM) + C(2, 12, 3, CREAM) + C(6, 3, 2.4, W));
    return s;
  }

  return {
    id: 'portugal', name: 'Portugal', sky: '#A8DCF5', line: '#94D0EE', ground: '#F7E2AE', ground2: '#8DBB6A', house: '#FDF6E6',
    accent: BLUE, accent2: ROOF, ink: INK, wallInk: INK, boardA: '#F3F8FE', boardB: '#E3EEFA',
    monument: tower, props: [tart, tram, cork, surfer],
    sky2: function () {
      var s = H.sun(1088, 112, 42) + H.cloud(330, 135, 1.1) + H.cloud(860, 195, 0.85) + H.hill(380, 650, 360, 110, '#A9CF7E') + H.hill(820, 650, 400, 90, '#8DBB6A'), i, x, y;
      // white houses with red roofs climb the hill
      for (i = 0; i < 7; i++) { x = 310 + i * 30 + (i > 3 ? 390 : 0); y = 632 - (i % 2) * 26; s += R(x - 14, y - 24, 28, 28, W, 2.6) + P('M' + (x - 19) + ' ' + (y - 24) + 'L' + x + ' ' + (y - 42) + 'L' + (x + 19) + ' ' + (y - 24) + 'Z', ROOF, 2.6) + R(x - 5, y - 14, 10, 10, BLUE, 2); }
      return s + P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M430 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'hop', draw: rooster }
  };
});
