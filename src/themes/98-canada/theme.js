/* Canada: a very tall tower by the mountains, a red autumn tree, a stack of pancakes, a canoe, a raccoon after the syrup, and a beaver for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1F3350', W = '#FFFFFF', CONC = '#E7E4DC', CONC2 = '#BFC5CB', ROCK = '#7E93AE', PINE = '#3F8F6A', RED = '#E2553F',
    ORANGE = '#F6962E', WOOD = '#B9713B', CAKE = '#F2C06B', SYRUP = '#A8581E', YEL = '#FFD83D', FUR = '#9A6236', FUR2 = '#D9A66E', GREY = '#9AA4AE';

  function pine(x, y, s) {
    return G(x, y, s, R(-4, -10, 8, 10, WOOD, 2.4) + P('M-24 -8L-8 -34H-18L0 -66L18 -34H8L24 -8Z', PINE, 3));
  }
  // the tower with its round lookout, between two snowy peaks
  function tower(x, y, s) {
    var o = P('M-132 0L-74 -126L-20 0Z', ROCK, 3) + P('M-92 -88L-74 -126L-56 -86L-66 -94L-74 -82L-82 -94Z', W, 2.6);
    o += P('M18 0L82 -104L134 0Z', ROCK, 3) + P('M66 -78L82 -104L98 -74L88 -82L80 -70L74 -82Z', W, 2.6);
    o += P('M-24 0L-9 -168H9L24 0Z', CONC, 3) + L('M0 -10V-160', CONC2, 4);
    o += E(0, -176, 34, 14, CONC2, 3) + E(0, -186, 40, 11, CONC, 3) + L('M-30 -182h60', RED, 5) + R(-14, -212, 28, 20, CONC, 3, 4);
    o += P('M-7 -212L-3 -252H3L7 -212Z', CONC2, 2.6) + L('M0 -252v-12', K.ink(), 3) + C(0, -266, 4, RED, 2);
    return G(x, y, s, o + pine(-112, 0, 1) + pine(-44, 0, 0.7) + pine(52, 0, 0.8) + pine(114, 0, 1));
  }
  function maple(x, y, s) {
    return G(x, y, s, P('M-7 0L-4 -40H4L7 0Z', WOOD, 3) + C(-22, -48, 21, ORANGE, 3) + C(22, -48, 21, RED, 3) + C(0, -68, 27, RED, 3) + H.face(0, -62, 0.8) +
      E(-32, -5, 7, 4, ORANGE, 2) + E(30, -3, 7, 4, RED, 2));
  }
  function pancakes(x, y, s) {
    var o = E(0, -6, 44, 8, '#8FC8E8', 3), i;
    for (i = 0; i < 4; i++) o += R(-34 + (i % 2) * 3, -24 - i * 14, 66, 15, CAKE, 3, 7);
    o += P('M-30 -66Q-2 -78 30 -66Q34 -52 26 -50Q22 -62 14 -60Q12 -42 4 -44Q0 -60 -14 -60Q-16 -52 -22 -54Q-30 -56 -30 -66Z', SYRUP, 2.6);
    return G(x, y, s, o + R(-8, -80, 18, 10, YEL, 2.6, 3) + H.face(0, -30, 0.8));
  }
  function canoe(x, y, s) {
    return G(x, y, s, L('M-28 -70L22 -14', K.ink(), 8) + L('M-28 -70L22 -14', CAKE, 3) + E(-31, -73, 8, 13, WOOD, 2.6) +
      P('M-58 -44Q-42 -30 0 -30Q42 -30 58 -44Q50 -6 22 -4H-22Q-50 -6 -58 -44Z', RED, 3) + L('M-44 -26Q0 -16 44 -26', W, 4) + H.eye(26, -13, 5) +
      L('M-50 -2q12 -9 25 0t25 0t25 0t25 0', '#2AA7C9', 5));
  }
  // a raccoon that got stuck to the syrup jug
  function raccoon(x, y, s) {
    return G(x - 2 * s, y, s * 0.76, K.live('wag', P('M-20 -12C-46 -6 -56 -30 -48 -46C-38 -52 -34 -36 -34 -30C-32 -22 -24 -24 -16 -22Z', GREY, 3) + L('M-50 -36l13 2M-46 -22l11 -6', INK, 5)) +
      E(-2, -24, 24, 24, GREY, 3) + P('M-22 -66L-24 -92L-6 -76ZM10 -76L26 -92L26 -64Z', GREY, 3) + E(1, -60, 28, 22, GREY, 3) +
      E(-10, -62, 11, 9, INK) + E(13, -62, 11, 9, INK) + H.eye(-9, -63, 6) + H.eye(12, -63, 6) + E(2, -48, 11, 8, W, 2.4) + C(2, -51, 3.5, INK) + E(2, -42, 3, 4, '#FF7A99', 1.6) +
      E(30, -20, 17, 20, SYRUP, 3) + R(20, -46, 20, 8, CONC, 2.6, 2) + E(30, -20, 9, 7, CAKE, 2) + C(16, -26, 7, GREY, 2.6) + C(18, -8, 7, GREY, 2.6) + P('M42 -34q10 12 2 16q-8 -4 -2 -16Z', SYRUP, 2));
  }
  function beaver() {
    var s = K.live('wag', G(-38, 28, 1, E(0, 0, 25, 14, '#6B4A2B', 3.5) + L('M-14 -6l22 14M-2 -10l18 12M-18 2l12 9', INK, 2), -18));
    s += E(4, 18, 30, 28, FUR, 3.5) + E(8, 24, 18, 19, FUR2, 3) + E(-12, 46, 11, 6, '#6B4A2B', 3) + E(24, 46, 11, 6, '#6B4A2B', 3);
    s += C(-18, -40, 10, FUR, 3.5) + C(34, -40, 10, FUR, 3.5) + E(8, -20, 34, 28, FUR, 3.5);
    s += H.eye(-6, -28, 7) + H.eye(23, -28, 7) + E(8, -8, 19, 13, FUR2, 3) + E(8, -15, 8, 5, INK) + R(1, -3, 7, 14, W, 2.4, 2) + R(8, -3, 7, 14, W, 2.4, 2);
    s += E(-17, -13, 6, 4, '#FF8E9E') + E(34, -13, 6, 4, '#FF8E9E');
    s += L('M-4 20L52 6', '#8A5A33', 10) + E(50, 6, 4, 6, FUR2, 2) + C(2, 20, 7, FUR, 3) + C(28, 14, 7, FUR, 3);
    return s;
  }

  return {
    id: 'canada', name: 'Canada', sky: '#AEDDF5', line: '#99CFEC', ground: '#DCE7B0', ground2: '#8DB86A', house: '#FFFAF0',
    accent: RED, accent2: '#3E8FB8', ink: INK, wallInk: INK, boardA: '#F5FAFD', boardB: '#E5F0F8',
    monument: tower, props: [maple, pancakes, canoe, raccoon],
    sky2: function () {
      var s = H.sun(1090, 112, 40) + H.cloud(300, 130, 1.1) + H.cloud(820, 170, 0.8), i;
      s += P('M180 700L360 500L470 620L560 520L760 700Z', '#A9BDD6', 3) + P('M322 542L360 500L396 540L376 532L362 550L344 532Z', W, 2.6);
      for (i = 0; i < 9; i++) s += pine(330 + i * 62, 700, 0.9 + (i % 3) * 0.2);
      return s;
    },
    pet: { move: 'hop', draw: beaver }
  };
});
