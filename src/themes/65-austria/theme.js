/* Austria: a yellow palace under snowy Alps, edelweiss, apple strudel, a violin, a yodelling cow and a whistling marmot. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1F3A2E', W = '#FFFFFF', PALACE = '#FFD66B', ROOF = '#B65A45', ROCK = '#8FA3B8', GREEN = '#4E9A55', WOOD = '#B9712F',
    PASTRY = '#E9A854', FUR = '#A9713F', CREAM = '#FFE9C4', PINK = '#FF8E9E', RED = '#D9483F', BELL = '#F4B83A';

  function palace(x, y, s) {
    var o = P('M-132 -20L-58 -236L-14 -158L32 -256L132 -20Z', ROCK, 3) + P('M-82 -166L-58 -236L-32 -192L-44 -200L-56 -182L-68 -196Z', W, 2.6) +
      P('M8 -202L32 -256L60 -196L48 -204L36 -188L24 -204Z', W, 2.6) + E(-96, -18, 44, 20, GREEN, 3) + E(98, -18, 44, 20, GREEN, 3), i;
    o += R(-126, -82, 252, 82, PALACE, 3) + R(-132, -94, 264, 14, ROOF, 3, 3) + R(-44, -122, 88, 122, PALACE, 3) +
      P('M-52 -122L-34 -148H34L52 -122Z', ROOF, 3) + C(0, -135, 7, W, 2.2) + L('M0 -148v-26', K.ink(), 3) + P('M2 -174h24l-6 7l6 7H2Z', RED, 2.4);
    for (i = 0; i < 4; i++) o += R(-118 + i * 19, -70, 11, 20, W, 2.2, 5) + R(-118 + i * 19, -36, 11, 20, W, 2.2, 5) +
      R(50 + i * 19, -70, 11, 20, W, 2.2, 5) + R(50 + i * 19, -36, 11, 20, W, 2.2, 5);
    o += R(-32, -108, 13, 24, W, 2.2, 6) + R(-6, -108, 13, 24, W, 2.2, 6) + R(20, -108, 13, 24, W, 2.2, 6) +
      P('M-20 0V-30Q0 -54 20 -30V0Z', WOOD, 3) + L('M0 -40V0', K.ink(), 2.4);
    return G(x, y, s, o);
  }
  function edelweiss(x, y, s) {
    var petals = '', i;
    for (i = 0; i < 8; i++) petals += G(0, -54, 1, P('M-6 -8Q-8 -30 0 -36Q8 -30 6 -8Z', W, 2.6), i * 45);
    return G(x, y, s, L('M0 0V-44', K.ink(), 9) + L('M0 -2V-44', GREEN, 4) + P('M0 -10Q-30 -10 -34 -30Q-10 -30 0 -10Z', GREEN, 2.6) +
      P('M0 -16Q28 -14 34 -36Q10 -36 0 -16Z', GREEN, 2.6) + K.live('wag', petals + C(0, -54, 15, BELL, 3) + H.face(0, -54, 0.6)));
  }
  function strudel(x, y, s) {
    return G(x, y, s, E(0, -8, 48, 10, W, 3) + P('M-42 -12C-46 -48 -20 -54 0 -54C24 -54 46 -46 42 -12Z', PASTRY, 3) +
      L('M-24 -50q-8 10 -6 20M22 -50q10 10 8 22', K.ink(), 2.4) + E(-4, -50, 18, 5, W) + C(16, -52, 3, W) + C(-22, -46, 3, W) + H.face(0, -30, 1) +
      K.live('bob', L('M-12 -62q-8 -8 0 -16M10 -64q8 -8 0 -16', K.ink(), 3)));
  }
  function violin(x, y, s) {
    return G(x, y, s, G(0, 0, 1, P('M0 -4C-28 -4 -30 -30 -16 -36C-10 -40 -10 -44 -16 -48C-26 -60 -16 -74 0 -74C16 -74 26 -60 16 -48C10 -44 10 -40 16 -36C30 -30 28 -4 0 -4Z', WOOD, 3) +
      R(-4, -100, 8, 58, K.ink(), 2, 2) + C(0, -102, 7, WOOD, 2.6) + R(-10, -22, 20, 5, K.ink(), 1, 2) + H.face(0, -32, 0.7), -8) +
      L('M28 -90L40 -8', K.ink(), 5) + E(-38, -74, 5, 4, K.ink()) + L('M-33 -74v-18l8 4', K.ink(), 2.6));
  }
  // a cow that yodels, with a bell
  function cow(x, y, s) {
    return G(x - 10 * s, y, s, L('M-28 -22V-3M-14 -20V-3M10 -20V-3M24 -22V-3', K.ink(), 10) + L('M-28 -22V-5M-14 -20V-5M10 -20V-5M24 -22V-5', W, 5) +
      E(-4, -34, 36, 20, W, 3) + E(-18, -38, 12, 9, FUR, 2.4) + E(4, -26, 9, 6, FUR, 2.2) +
      P('M14 -74L8 -88L22 -78ZM38 -76L48 -90L46 -72Z', CREAM, 2.6) + E(28, -60, 20, 19, W, 3) + H.eye(21, -66, 5.5) + H.eye(35, -66, 5.5) +
      E(29, -50, 16, 11, PINK, 2.6) + E(29, -48, 5, 6, K.ink()) + P('M6 -42h18l3 14H3Z', BELL, 2.6) + C(15, -26, 3.5, K.ink()) +
      K.live('bob', E(56, -80, 5, 4, K.ink()) + L('M61 -80v-17l8 5', K.ink(), 2.6)));
  }
  function marmot() {
    var s = K.live('wag', E(-36, 32, 20, 10, '#7D5030', 3));
    s += E(0, 14, 30, 36, FUR, 3.5) + E(0, 22, 18, 24, CREAM, 2.4) + E(-18, 48, 14, 7, FUR, 3) + E(18, 48, 14, 7, FUR, 3);
    s += C(-22, -40, 9, FUR, 3) + C(22, -40, 9, FUR, 3) + E(0, -22, 29, 25, FUR, 3.5) + E(0, -13, 17, 13, CREAM, 2.4);
    s += H.eye(-11, -29, 7) + H.eye(11, -29, 7) + E(0, -19, 5, 3.5, K.ink()) + C(0, -9, 4.5, K.ink()) + R(-5, -6, 10, 7, W, 2, 1);
    s += E(-22, -16, 5, 3.5, PINK) + E(22, -16, 5, 3.5, PINK) + E(-20, 8, 8, 12, FUR, 3) + E(20, 8, 8, 12, FUR, 3);
    s += E(44, -30, 5, 4, K.ink()) + L('M49 -30v-19l9 6', K.ink(), 3);
    return s;
  }

  return {
    id: 'austria', name: 'Austria', sky: '#AEDCF7', line: '#9ACFF0', ground: '#BFE08A', ground2: '#8FC162', house: '#FFF6E0',
    accent: '#C4453C', accent2: '#F2A65A', ink: INK, wallInk: INK, boardA: '#F4FAF4', boardB: '#E4F1E6',
    monument: palace, props: [edelweiss, strudel, violin, cow],
    sky2: function () {
      var mount = function (x, w, h) {
        return P('M' + (x - w) + ' 710L' + x + ' ' + (710 - h) + 'L' + (x + w) + ' 710Z', ROCK, 3) +
          P('M' + (x - w * 0.3) + ' ' + (710 - h * 0.7) + 'L' + x + ' ' + (710 - h) + 'L' + (x + w * 0.3) + ' ' + (710 - h * 0.7) + 'l-' + (w * 0.15) + ' -12l-' + (w * 0.15) + ' 16l-' + (w * 0.15) + ' -16Z', W, 3);
      };
      return H.sun(1090, 110, 42) + H.cloud(330, 140, 1.1) + H.cloud(820, 180, 0.8) + mount(360, 220, 250) + mount(640, 190, 190) + mount(890, 200, 290) +
        H.hill(100, 710, 420, 140, GREEN) + H.hill(640, 710, 460, 100, GREEN);
    },
    pet: { move: 'hop', draw: marmot }
  };
});
