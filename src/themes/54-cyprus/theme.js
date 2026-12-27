/* Cyprus: a great rock in the sea, ancient columns, a lace cloth, sunbathing halloumi, and a moufflon for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#123F4A', W = '#FFFFFF', ROCK = '#D9B48A', ROCK2 = '#B98F68', STONE = '#FBEBCB', STONE2 = '#DDBF8C',
    SEA = '#22AFC0', GREEN = '#6FA447', CHEESE = '#FFF6D2', FUR = '#B66B3A', CREAM = '#FFE9C4', RED = '#D8504A', YEL = '#FFD83D';

  function searock(x, y, s) {
    return G(x, y, s, P('M-120 -8L-108 -96L-84 -122L-70 -186L-38 -214L-20 -250L14 -232L30 -182L58 -166L70 -96L82 -8Z', ROCK, 3) +
      L('M-70 -186l26 34M14 -232l-10 44M-84 -122l22 40M58 -166l-24 38M-20 -90l14 34', K.ink(), 2.4) +
      E(-20, -246, 22, 9, GREEN, 3) + E(-60, -192, 15, 7, GREEN, 3) + H.face(-14, -135, 1.8) +
      P('M62 -6L74 -62L94 -78L118 -56L130 -6Z', ROCK2, 3) + L('M94 -78l-4 30', K.ink(), 2.4) +
      P('M-134 0Q-112 -20 -90 -6Q-66 -22 -42 -6Q-18 -22 6 -6Q30 -22 54 -6Q80 -22 104 -6Q122 -18 136 0Z', SEA, 3) + L('M-110 -6q14 -8 28 0M20 -6q14 -8 28 0', W, 3.5));
  }
  function columns(x, y, s) {
    function col(cx, h) { return R(cx - 11, -h, 22, h - 8, STONE, 3) + L('M' + (cx - 4) + ' ' + (-h + 8) + 'V-14M' + (cx + 4) + ' ' + (-h + 8) + 'V-14', STONE2, 3) + R(cx - 16, -8, 32, 8, STONE2, 3); }
    return G(x, y, s, col(-22, 78) + col(22, 52) + R(-38, -88, 32, 11, STONE, 3, 3) + P('M11 -52L14 -62L22 -55L28 -64L33 -52Z', STONE, 2.6) +
      H.face(-22, -42, 0.55) + E(44, -6, 13, 8, STONE2, 3) + E(-44, -4, 9, 6, GREEN, 2.4));
  }
  function lace(x, y, s) {
    var edge = '', i;
    for (i = 0; i < 6; i++) edge += C(-30 + i * 12, -26, 7, W, 2.4);
    return G(x, y, s, L('M-32 0V-70M32 0V-70', K.ink(), 6) + L('M-40 -70H40', K.ink(), 5) + edge + R(-36, -70, 72, 44, W, 2.6) +
      P('M0 -66L18 -50L0 -34L-18 -50Z', CREAM, 2.4) + C(0, -50, 7, W, 2.2) + C(0, -50, 2.5, RED) +
      [-27, 27].map(function (cx) { return C(cx, -60, 4, CREAM, 2) + C(cx, -38, 4, CREAM, 2); }).join('') + L('M-36 -70H36', RED, 4));
  }
  // two slices of halloumi sunbathing on a plate
  function halloumi(x, y, s) {
    function slice(cx, turn) {
      return G(cx, -30, 1, R(-17, -24, 34, 46, CHEESE, 3, 10) + L('M-10 -15l18 8M-10 9l18 8', '#C8843C', 4), turn);
    }
    return G(x, y, s, E(0, -7, 46, 9, '#7FD3DC', 3) + slice(-18, -10) + slice(18, 9) +
      R(-32, -42, 13, 9, K.ink(), 2, 3) + R(-16, -42, 13, 9, K.ink(), 2, 3) + L('M-19 -39h3', K.ink(), 2.4) +
      L('M-25 -24q7 6 13 -1', K.ink(), 2.6) + H.face(19, -33, 0.8) + E(36, -10, 11, 5, GREEN, 2.4) + L('M-46 -10V-62', K.ink(), 3) + P('M-68 -56Q-46 -82 -24 -56Z', YEL, 3));
  }
  function moufflon() {
    var s = K.live('wag', P('M-42 2L-60 -10L-50 12Z', CREAM, 3));
    s += L('M-30 18V44M-14 22V46M16 22V46M30 18V44', K.ink(), 12) + L('M-30 18V42M-14 22V44M16 22V44M30 18V42', FUR, 6);
    s += E(-4, 10, 42, 24, FUR, 3.5) + E(-8, 20, 26, 11, CREAM, 2.4) + E(-18, 2, 13, 9, CREAM, 2.2);
    s += E(30, -18, 22, 24, FUR, 3.5) + E(32, -4, 14, 10, CREAM, 2.6);
    function horn(d) { return L(d, K.ink(), 14) + L(d, STONE2, 8); }
    s += horn('M18 -38C2 -66 -30 -48 -20 -26C-16 -16 -4 -20 -2 -28') + horn('M42 -38C56 -66 86 -48 74 -26C70 -18 60 -22 58 -28');
    s += H.eye(22, -22, 7) + H.eye(40, -22, 7) + E(32, -8, 5, 3.5, K.ink()) + L('M25 -2q7 6 14 0', K.ink(), 2.6) + E(15, -10, 5, 3.5, '#FF8E9E') + E(49, -10, 4, 3.5, '#FF8E9E');
    return s;
  }

  return {
    id: 'cyprus', name: 'Cyprus', sky: '#A5E3EC', line: '#8FD6E2', ground: '#F6DFAE', ground2: '#9CBF6A', house: '#FFF4DC',
    accent: '#C4533F', accent2: '#F0A35B', ink: INK, wallInk: INK, boardA: '#F1FAFA', boardB: '#DFF2F3',
    monument: searock, props: [columns, lace, halloumi, lemon],
    sky2: function () {
      return H.sun(110, 110, 42) + H.cloud(420, 120, 1) + H.cloud(900, 160, 0.9) +
        P('M-20 620q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) + L('M360 660h50M640 644h60M880 672h40', W, 4);
    },
    pet: { move: 'hop', draw: function () { return G(-7, 4, 0.82, moufflon()); } }
  };

  function lemon(x, y, s) {
    return G(x, y, s, P('M-7 0L-4 -40H4L7 0Z', '#9B6B3F', 3) + K.live('wag', C(-18, -52, 22, GREEN, 3) + C(18, -52, 22, GREEN, 3) + C(0, -70, 24, GREEN, 3) +
      [[-22, -52], [20, -46], [6, -76], [24, -62], [-8, -82]].map(function (p) { return E(p[0], p[1], 6, 7.5, YEL, 2.4); }).join('') + H.face(0, -55, 0.75)));
  }
});
