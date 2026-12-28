/* Iceland: the tall stepped church of Reykjavík, northern lights, a turf house, a geyser that lifts a duck, a shaggy pony, a tub of skyr, and a puffin. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1D2C4E', W = '#FFFFFF', STONE = '#F1EEE4', STONE2 = '#CFC9B8', BLUE = '#3F72C9', RED = '#D9544A', TURF = '#6FAE55', WOOD = '#8A5A3A',
    PONY = '#D8964E', MANE = '#FFEBB5', BLACK = '#2F3550', WATER = '#8ED8EE', ORANGE = '#F6962E', ROCK = '#5E6A85';

  function church(x, y, s) {
    var o = '', i, h;
    for (i = 6; i >= 1; i--) {
      h = 150 - i * 19;
      o += R(-30 - i * 17, -h, 18, h, i % 2 ? STONE : STONE2, 3) + R(12 + i * 17, -h, 18, h, i % 2 ? STONE : STONE2, 3);
    }
    o += R(-30, -206, 60, 206, STONE, 3) + L('M-15 -196v110M0 -196v60M15 -196v110', STONE2, 4);
    o += P('M-30 -206L-18 -234H-10L0 -256L10 -234H18L30 -206Z', STONE, 3) + P('M-17 0v-44q17 -28 34 0v44Z', BLUE, 3) + C(0, -116, 15, W, 3) + L('M0 -116v-9M0 -116h7', K.ink(), 2.6) + H.face(0, -86, 0.75);
    return G(x, y, s, o);
  }
  function turfHouse(x, y, s) {
    return G(x, y, s * 0.85, R(-36, -46, 72, 46, WOOD, 3) + P('M-48 -36L-24 -78Q-18 -86 -12 -78L0 -62L12 -78Q18 -86 24 -78L48 -36L36 -34L18 -66L0 -44L-18 -66L-36 -34Z', TURF, 3) +
      R(-9, -28, 18, 28, RED, 2.6, 8) + R(-30, -30, 13, 13, '#FFE27A', 2.4, 2) + R(17, -30, 13, 13, '#FFE27A', 2.4, 2) + H.face(0, -38, 0.4) + C(-22, -82, 4, W, 2) + C(26, -74, 4, '#FFD83D', 2));
  }
  // the joke: the geyser has lifted a very surprised duck
  function geyser(x, y, s) {
    return G(x, y, s, P('M-16 -6Q-6 -34 -12 -58Q-30 -54 -28 -70Q-14 -74 0 -66Q14 -74 28 -70Q30 -54 12 -58Q6 -34 16 -6Z', WATER, 3) + L('M0 -14v-36', W, 4) + E(0, -5, 34, 9, ROCK, 3) +
      E(-2, -84, 19, 13, '#FFD83D', 3) + C(12, -98, 11, '#FFD83D', 3) + P('M21 -100l13 3l-11 7Z', ORANGE, 2.4) + H.eye(12, -101, 5) + P('M-18 -86l-12 -8l2 14Z', '#FFD83D', 2.6) + C(-34, -58, 4, WATER, 2) + C(36, -56, 4, WATER, 2) + C(30, -40, 3, WATER, 2));
  }
  function pony(x, y, s) {
    return G(x, y, s * 0.85, L('M-26 -20V-3M-12 -18V-3M10 -18V-3M22 -20V-3', K.ink(), 12) + L('M-26 -20V-4M-12 -18V-4M10 -18V-4M22 -20V-4', PONY, 6) +
      K.live('wag', P('M-30 -40C-52 -46 -54 -16 -42 -4C-42 -18 -36 -22 -26 -26Z', MANE, 3)) + E(-4, -32, 32, 19, PONY, 3) + E(26, -56, 19, 21, PONY, 3) + E(36, -40, 14, 10, MANE, 3) +
      P('M14 -72L12 -88L24 -76ZM32 -76L42 -86L42 -68Z', PONY, 2.6) + H.eye(23, -56, 5.5) + H.eye(37, -56, 5.5) + L('M32 -37q5 4 10 0', K.ink(), 2.4) +
      P('M6 -46C-4 -80 24 -90 46 -70Q42 -60 36 -66Q32 -56 26 -68Q18 -58 16 -68Q8 -58 12 -46Z', MANE, 3));
  }
  function skyr(x, y, s) {
    return G(x, y, s, P('M-30 -52L-23 0H23L30 -52Z', W, 3) + R(-33, -58, 66, 9, BLUE, 3, 4) + P('M-27 -58Q-22 -76 -6 -70Q2 -84 14 -72Q28 -72 27 -58Z', '#FFF8EC', 3) + C(-8, -76, 7, '#4A55A8', 2.4) + C(10, -75, 6, '#4A55A8', 2.4) + H.face(0, -28, 1) + L('M14 -66L34 -92', K.ink(), 8) + L('M14 -66L34 -92', STONE2, 3));
  }
  function puffin() {
    var s = L('M-6 30v12M14 30v12', ORANGE, 6) + P('M-18 46h18l-9 -8ZM4 46h18l-9 -8Z', ORANGE, 2.6);
    s += P('M-24 14L-46 26L-26 30Z', BLACK, 3) + E(0, 8, 28, 28, BLACK, 3.5) + E(8, 14, 18, 21, W, 3) + E(8, -20, 27, 25, BLACK, 3.5) + E(14, -18, 20, 19, W, 2.4);
    s += P('M27 -30Q54 -28 64 -8Q48 4 29 -3Z', ORANGE, 3.5) + P('M29 -28Q37 -16 31 -4L27 -3V-30Z', '#56648C', 2.4) + L('M44 -24q6 8 2 22', '#FFD83D', 4) + L('M53 -19q3 6 1 15', RED, 4);
    s += H.eye(5, -26, 8) + H.eye(21, -26, 7) + E(6, -12, 5, 3.5, '#FF8E9E');
    s += K.live('flap', P('M-14 -2C-44 -18 -64 -2 -60 16C-48 8 -44 20 -32 16C-28 28 -12 22 -6 14Z', BLACK, 3.5));
    return s;
  }

  return {
    id: 'iceland', name: 'Iceland', sky: '#B7DCF4', line: '#A3CFEC', ground: '#EDF4F8', ground2: '#8FBF8A', house: '#FFF6E8',
    accent: BLUE, accent2: RED, ink: INK, wallInk: INK, boardA: '#F4F9FD', boardB: '#E5F0F9',
    monument: church, props: [turfHouse, geyser, pony, skyr],
    sky2: function () {
      var s = '', cols = ['#8EE6B4', '#86D8E8', '#C3A9EE'], i, y;
      // northern lights in flat ribbons
      for (i = 0; i < 3; i++) { y = 90 + i * 46; s += L('M-30 ' + (y + 60) + 'C200 ' + (y - 60) + ' 380 ' + (y + 90) + ' 600 ' + y + 'S1000 ' + (y - 50) + ' 1230 ' + (y + 30), cols[i], 30); }
      for (i = 0; i < 9; i++) s += K.star(120 + i * 122, 60 + (i * 67) % 190, 9, W);
      s += H.cloud(300, 250, 0.9) + H.cloud(910, 270, 0.7);
      // snowy mountains, one of them a sleepy volcano
      s += P('M250 690L420 530L450 560L480 540L620 690Z', ROCK, 3) + P('M378 569L420 530L450 560L480 540L522 586L495 578L470 594L445 576L415 592Z', W, 3);
      s += P('M580 690L740 500H800L960 690Z', ROCK, 3) + P('M712 533L740 500H800L830 536L806 530L790 558L768 534L745 556Z', W, 3) + H.face(770, 600, 1.4) + C(786, 478, 15, W, 3) + C(808, 454, 20, W, 3) + C(838, 434, 25, W, 3);
      return s;
    },
    pet: { move: 'fly', draw: puffin }
  };
});
