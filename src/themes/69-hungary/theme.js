/* Hungary: the white towers of the Fisherman's Bastion, paprikas, a sunflower, a chimney cake, a goose that bathes, and a puli for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#3A2440', W = '#FFFFFF', STONE = '#FFF6E6', STONE2 = '#E2CDA8', ROOF = '#D9785A', GREEN = '#4FA94D',
    RED = '#E5484D', YEL = '#FFD83D', CAKE = '#E8A350', WATER = '#63C6DC', FUR = '#4A3F52', FUR2 = '#776A82';

  function tower(x, h, w) {
    return R(x - w / 2, -h, w, h, STONE, 3) + R(x - w / 2 - 4, -h - 8, w + 8, 10, STONE2, 3) +
      P('M' + (x - w / 2 - 4) + ' ' + (-h - 8) + 'Q' + (x - 6) + ' ' + (-h - 30) + ' ' + x + ' ' + (-h - w - 26) + 'Q' + (x + 6) + ' ' + (-h - 30) + ' ' + (x + w / 2 + 4) + ' ' + (-h - 8) + 'Z', ROOF, 3) +
      C(x, -h - w - 28, 4, YEL, 2) + P('M' + (x - 7) + ' ' + (-h + 34) + 'v-12a7 7 0 0 1 14 0v12Z', '#8FB8D8', 2.4);
  }
  function bastion(x, y, s) {
    var o = tower(-92, 100, 40) + tower(92, 100, 40) + tower(-42, 130, 32) + tower(42, 130, 32) + tower(0, 160, 48), i;
    o += R(-130, -68, 260, 68, STONE, 3) + R(-134, -76, 268, 12, STONE2, 3, 3);
    for (i = 0; i < 6; i++) o += P('M' + (-118 + i * 42) + ' -4v-32a13 13 0 0 1 26 0v32Z', '#8A6F86', 2.8);
    return G(x, y, s, o + L('M-128 -2H128', STONE2, 4));
  }
  function paprika(x, y, s) {
    function one(dx, dy, rot, face) {
      return G(dx, dy, 1, P('M-17 -30C-24 -8 -8 16 12 24C10 6 24 -12 17 -30C8 -38 -8 -38 -17 -30Z', RED, 3) +
        P('M-12 -33Q0 -44 12 -33Q0 -26 -12 -33Z', GREEN, 2.6) + L('M0 -39q0 -10 9 -12', GREEN, 5) + (face ? H.face(0, -17, 0.75) : ''), rot);
    }
    return G(x, y, s, one(-22, -26, 18) + one(24, -28, -20) + one(0, -28, 0, true));
  }
  function sunflower(x, y, s) {
    var o = L('M0 0Q-4 -30 0 -60', GREEN, 6) + P('M-2 -22Q-28 -44 -34 -20Q-18 -10 -2 -22ZM0 -32Q26 -54 34 -30Q18 -20 0 -32Z', GREEN, 2.6), i, a;
    for (i = 0; i < 12; i++) { a = i * Math.PI / 6; o += C(Math.cos(a) * 22, -66 + Math.sin(a) * 22, 9, YEL, 2.4); }
    return G(x, y, s, o + C(0, -66, 21, '#9B6A3A', 3) + H.face(0, -66, 0.85));
  }
  // a chimney cake and a cup of cocoa
  function cake(x, y, s) {
    var o = E(0, -3, 44, 7, '#8FB8D8', 3) + P('M-30 -8L-22 -76H10L18 -8Z', CAKE, 3) + L('M-28 -20l44 -12M-27 -36l41 -12M-25 -52l37 -12M-23 -68l24 -8', '#B5702E', 4) +
      E(-6, -76, 16, 6, '#8A5A33', 3) + H.face(-7, -30, 0.7) + L('M-10 -86q-8 -8 0 -15M2 -86q8 -8 0 -15', '#B9C4CC', 3) +
      L('M36 -28q14 2 0 16', K.ink(), 4) + P('M18 -34H38L35 -8H21Z', RED, 3);
    return G(x, y, s, o);
  }
  // a goose in a warm bath, with a towel on its head
  function bath(x, y, s) {
    var o = E(16, -48, 16, 17, W, 3) + P('M6 -40Q2 -30 -4 -24H26Q22 -32 24 -38Z', W, 2.6) + E(-8, -26, 24, 13, W, 3) +
      P('M29 -48L45 -43L29 -38Z', '#F6962E', 2.6) + L('M10 -51q5 -5 10 0', K.ink(), 2.6) + E(21, -41, 4, 3, '#FF8E9E') +
      P('M0 -57Q0 -78 18 -76Q36 -74 31 -57Z', RED, 3) + L('M2 -62H30', W, 3.5) +
      P('M-48 -22H48Q46 0 30 0H-30Q-46 0 -48 -22Z', STONE2, 3) + E(0, -22, 48, 7, WATER, 3) +
      C(-30, -30, 6, W, 2) + C(-40, -40, 4, W, 2) + C(38, -30, 5, W, 2) + L('M-38 -70q-7 -8 0 -16M-24 -60q-7 -8 0 -16', '#B9C4CC', 3);
    return G(x - 6 * s, y, s, o);
  }
  function puli() {
    function cords(x1, x2, y, len, col) {
      var o = '', x, i = 0;
      for (x = x1; x <= x2; x += 11, i++) o += L('M' + x + ' ' + y + 'q-5 ' + len / 3 + ' 0 ' + len / 2 + 't0 ' + (len / 2 + (i % 2) * 5), K.ink(), 11) +
        L('M' + x + ' ' + y + 'q-5 ' + len / 3 + ' 0 ' + len / 2 + 't0 ' + (len / 2 + (i % 2) * 5), col, 6);
      return o;
    }
    var s = K.live('wag', P('M-36 -6Q-66 -30 -52 -44Q-30 -44 -28 -14Z', FUR2, 3));
    s += E(-4, 8, 40, 28, FUR, 3) + cords(-38, 34, 4, 32, FUR);
    s += C(20, -20, 29, FUR, 3) + cords(-4, 46, -38, 30, FUR2);
    s += E(20, -40, 24, 12, FUR2) + H.eye(12, -22, 8) + H.eye(30, -22, 8) + E(22, -8, 8, 6, INK) + P('M15 1Q22 22 30 1Z', '#FF8E9E', 2.6);
    s += E(2, -9, 6, 4, '#FF8E9E') + E(43, -10, 5, 4, '#FF8E9E');
    return s;
  }

  return {
    id: 'hungary', name: 'Hungary', sky: '#BFE3F2', line: '#A9D6EA', ground: '#F4E3BC', ground2: '#A9C46A', house: '#FFF8EC',
    accent: '#C9485A', accent2: '#57A773', ink: INK, wallInk: INK, boardA: '#FDF6F4', boardB: '#F6E9E7',
    monument: bastion, props: [paprika, sunflower, cake, bath],
    sky2: function () {
      return H.sun(110, 110, 40) + H.cloud(420, 140, 1.1) + H.cloud(900, 120, 0.9) + H.hill(180, 720, 520, 190, '#A9C46A') +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', '#4FAFD0', 3) + L('M380 668h50M700 660h60M890 676h40', W, 4);
    },
    pet: { move: 'hop', draw: puli }
  };
});
