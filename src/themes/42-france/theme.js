/* France: the Eiffel Tower by day, a snail with a baguette, a cheese and a bulldog puppy. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2B2A55', W = '#FFFFFF', IRON = '#B9854F', BREAD = '#E6A24A', CHEESE = '#FFD34D', RED = '#E5574E', BLUE = '#4668C9', GREEN = '#7FBF5A', DOG = '#F0DCC0', DOG2 = '#B98A62';
  function monument(x, y, s) {
    return G(x, y, s, P('M-92 0L-50 -82L-24 -168L-8 -238H8L24 -168L50 -82L92 0H56Q44 -54 0 -56Q-44 -54 -56 0Z', IRON, 3.5) +
      L('M-62 -40L-30 -80L36 -84M62 -40L30 -80L-36 -84M-36 -100L24 -156M36 -100L-24 -156M-18 -180L12 -220M18 -180L-12 -220', K.ink(), 2.2) +
      R(-60, -94, 120, 15, '#D9A66B', 3, 3) + R(-34, -172, 68, 12, '#D9A66B', 3, 3) + R(-14, -240, 28, 9, '#D9A66B', 3, 2) + R(-7, -252, 14, 13, IRON, 3) + L('M0 -252v-8', K.ink(), 3));
  }
  function loaf(x, y, s, a) { return G(x, y, s, R(-32, -8, 64, 16, BREAD, 3, 8) + L('M-18 -5l7 9M-2 -5l7 9M14 -5l7 9', '#FFE0A8', 3.5), a); }
  function snail(x, y, s) {
    return G(x, y, s, P('M-40 0Q-30 -14 0 -12H20Q22 -50 34 -54Q50 -54 46 -34L40 -6Q36 0 26 0Z', GREEN, 3) + C(-8, -32, 27, '#D98A4E', 3) + L('M-8 -32q9 0 6 8q-10 9 -18 -4q-4 -18 16 -18q20 2 19 21', K.ink(), 2.8) +
      L('M30 -50l-4 -20M42 -50l8 -18', K.ink(), 4) + H.eye(26, -72, 7) + H.eye(50, -70, 7) + L('M33 -34q5 5 10 0', K.ink(), 2.6) + E(30, -40, 4, 3, RED) + loaf(-6, -62, 1, -14));
  }
  function cheese(x, y, s) {
    return G(x, y, s, P('M-40 0V-36L34 -66L42 -46V0Z', CHEESE, 3) + P('M-40 -36L34 -66L42 -46Z', '#FFE58A', 3) + C(-26, -10, 6, '#E9B52F', 2) + C(30, -34, 7, '#E9B52F', 2) + C(27, -9, 4, '#E9B52F', 2) + H.face(-2, -23, 1));
  }
  function table(x, y, s) {
    return G(x, y, s, L('M0 -40V-4M-18 0L0 -10L18 0', K.ink(), 5) + E(0, -42, 34, 8, W, 3) + R(-20, -62, 18, 17, BLUE, 3, 4) + L('M-2 -58q10 0 0 9', K.ink(), 3) + H.face(-11, -54, 0.4) +
      P('M4 -48Q4 -66 18 -62Q32 -66 30 -48Z', BREAD, 3) + L('M11 -59l3 8M21 -59l-2 8', K.ink(), 1.8) + L('M0 -48v-36', K.ink(), 3.5) + P('M-36 -76Q0 -116 36 -76Q27 -84 18 -76Q9 -84 0 -76Q-9 -84 -18 -76Q-27 -84 -36 -76Z', RED, 3));
  }
  function wheel(x) { return K.live('spin', C(x, -20, 19, W, 4) + L('M' + x + ' -37v34M' + (x - 17) + ' -20h34', K.ink(), 1.8) + C(x, -20, 3.5, K.ink())); }
  function bike(x, y, s) {
    var d = 'M-30 -20L-12 -48H20L30 -20M-12 -48L4 -20L20 -48M-30 -20H4M20 -48L16 -62h12M-12 -48l-3 -10';
    return G(x, y, s, wheel(-30) + wheel(30) + L(d, K.ink(), 7) + L(d, RED, 3) + L('M-24 -59h16', K.ink(), 6) + R(22, -62, 22, 18, '#D9A66B', 3, 4) + loaf(32, -68, 0.6, -55));
  }
  function puppy() {
    var s = L('M-30 16V38M-12 20V40M10 20V40M26 16V38', K.ink(), 14) + L('M-30 16V37M-12 20V39M10 20V39M26 16V37', DOG, 8);
    s += K.live('wag', P('M-36 0Q-52 -4 -50 -18Q-40 -14 -32 -8Z', DOG, 3)) + E(-6, 10, 34, 22, DOG, 3.5) + E(-20, 2, 11, 9, DOG2);
    s += P('M-2 -40Q-14 -58 -22 -48Q-22 -28 -4 -22ZM40 -40Q52 -58 60 -48Q60 -28 42 -22Z', DOG2, 3.5) + E(19, -16, 30, 28, DOG, 3.5);
    s += E(8, -24, 11, 12, DOG2) + H.eye(8, -23, 8.5) + H.eye(31, -23, 8.5) + E(20, -3, 19, 13, W, 3) + E(20, -10, 7, 4.5, K.ink()) + E(-4, -7, 5, 3.5, '#FF8E9E') + E(43, -7, 5, 3.5, '#FF8E9E');
    s += loaf(22, 4, 0.95, -8) + P('M-6 -42Q2 -60 24 -56Q42 -56 40 -44Q18 -38 -6 -42Z', RED, 3) + L('M18 -56l2 -5', K.ink(), 3.5);
    return s;
  }
  return {
    id: 'france', name: 'France', sky: '#BCC6F6', line: '#AAB5EE', ground: '#CFE59B', ground2: '#9CC766', house: '#FFF4E6',
    accent: BLUE, accent2: RED, ink: INK, wallInk: INK, boardA: '#F6F7FE', boardB: '#E8EBFB',
    monument: monument, props: [snail, cheese, table, bike],
    sky2: function () { return H.sun(1085, 120, 42) + H.cloud(330, 150, 1.2) + H.cloud(880, 230, 0.9) + H.hill(470, 720, 520, 90, '#B5D67E') + H.hill(820, 720, 440, 70, '#B5D67E'); },
    pet: { move: 'hop', draw: puppy }
  };
});
