/* Belgium: old stepped gables on a square, a waffle, chocolate, fries, and a hedgehog that carries waffles. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#33233F', W = '#FFFFFF', WAFFLE = '#F0AE4A', CRUST = '#C9812F', CHOC = '#8A5332', CHOC2 = '#B5764A', RED = '#E5544B', GOLD = '#FFD34D', TEAL = '#3E9C8F', CREAM = '#FFEBC2';

  function gable(x, w, h, col) {
    var a = w / 2, st = w / 8, s = P('M' + (x - a) + ' 0V' + -h + 'h' + st + 'v-18h' + st + 'v-18h' + st + 'v-18h' + st * 2 + 'v18h' + st + 'v18h' + st + 'v18h' + st + 'V0Z', col, 3.5), r, c;
    for (r = 0; r < 3; r++) for (c = -1; c < 2; c += 2) s += R(x + c * w * 0.2 - 10, -h + 14 + r * 40, 20, 26, W, 2.6, 8) + L('M' + (x + c * w * 0.2) + ' ' + (-h + 16 + r * 40) + 'v22', K.ink(), 1.8);
    return s + C(x, -h - 24, 10, GOLD, 3);
  }
  function square(x, y, s) {
    return G(x, y, s, gable(-84, 80, 140, '#E9B26B') + gable(84, 80, 156, '#8FB6A8') + gable(0, 92, 184, '#D9785C') + L('M0 -238v-14', K.ink(), 3) + P('M0 -252l24 7l-24 8Z', RED, 2.4));
  }
  function waffle(x, y, s) {
    return G(x, y, s, L('M-14 -12L-20 0M14 -12L20 0', K.ink(), 6) + R(-33, -76, 66, 66, WAFFLE, 3.5, 10) + L('M-11 -72v58M11 -72v58M-29 -54h58M-29 -32h58', CRUST, 4) +
      P('M-28 -76Q0 -90 28 -76Q30 -62 20 -66Q18 -52 8 -64Q-4 -56 -12 -66Q-30 -58 -28 -76Z', CHOC, 3) + C(2, -86, 8, RED, 3) + H.face(0, -36, 1.1));
  }
  function chocolate(x, y, s) {
    return G(x, y, s, P('M-24 -78H6q-2 12 8 10q0 14 12 9V-20H-24Z', CHOC, 3) + L('M-9 -74v50M8 -60v36M-20 -58h38M-20 -40h42', CHOC2, 3.5) + P('M-28 -34L30 -30V0H-28Z', '#7C5CC4', 3) + H.face(1, -16, 0.9));
  }
  // the joke: a sparrow has helped itself to the longest fry
  function fries(x, y, s) {
    var f = '', i;
    for (i = 0; i < 5; i++) f += G(-20 + i * 10, -44, 1, R(-4, -28 - (i % 2) * 8, 8, 30, GOLD, 2.4, 2), i * 8 - 16);
    return G(x, y, s, f + P('M-30 -48H30L10 0H-10Z', RED, 3) + L('M-15 -42l6 36M15 -42l-6 36', W, 4) + H.face(0, -28, 0.7) +
      E(30, -68, 15, 13, '#B98A62', 3) + H.eye(26, -72, 5) + P('M16 -70l-12 3l12 6Z', '#F6962E', 2.4) + G(6, -66, 1, R(-4, -16, 8, 32, GOLD, 2.4, 2), 20) + L('M28 -55v8M38 -57l3 8', K.ink(), 2.6));
  }
  function box(x, y, s) {
    return G(x, y, s, R(-36, -34, 72, 34, TEAL, 3, 5) + L('M0 -34v34', GOLD, 7) + C(-20, -44, 13, CHOC, 3) + C(6, -46, 14, CREAM, 3) + C(28, -42, 11, CHOC2, 3) + L('M-28 -46q8 -7 16 0', CREAM, 3) +
      P('M0 -54Q-22 -76 -18 -58ZM0 -54Q22 -76 18 -58Z', RED, 3) + C(0, -55, 5, RED, 3));
  }
  function hedgehog() {
    var s = L('M-22 26v12M2 28v12M26 24v13', K.ink(), 11);
    s += P('M-40 28L-58 20L-46 10L-62 -4L-44 -8L-52 -26L-32 -22L-32 -42L-14 -30L-4 -46L8 -30L24 -40L24 -20C40 -10 40 20 30 30Z', CHOC, 3.5);
    s += E(20, 8, 30, 27, CREAM, 3.5) + C(2, -14, 9, CHOC2, 3) + H.eye(14, -2, 8.5) + H.eye(34, -2, 8.5) + E(50, 9, 7, 6, K.ink()) + L('M24 17q8 8 16 0', K.ink(), 2.8) + E(9, 13, 5, 3.5, '#FF8E9E') + E(44, 20, 5, 3.5, '#FF8E9E');
    return s + G(-18, -42, 1, K.live('wag', R(-18, -18, 36, 36, WAFFLE, 3, 6) + L('M-6 -16v32M6 -16v32M-16 -6h32M-16 6h32', CRUST, 2.6)), -14);
  }
  return {
    id: 'belgium', name: 'Belgium', sky: '#F6D3A8', line: '#EFC28C', ground: '#E8DCCB', ground2: '#BBA88E', house: '#FFF5E2',
    accent: TEAL, accent2: RED, ink: INK, wallInk: INK, boardA: '#FDF8F0', boardB: '#F8EEDD',
    monument: square, props: [waffle, chocolate, fries, box],
    sky2: function () { return H.sun(1090, 112, 42) + H.cloud(340, 130, 1.1) + H.cloud(860, 200, 0.9) + H.hill(470, 710, 460, 80, '#B9CF7A') + H.hill(830, 710, 460, 100, '#A9C46C'); },
    pet: { move: 'hop', draw: hedgehog }
  };
});
