/* Andorra: an old stone bridge under tall mountains, a slate-roofed house, a potato and cabbage cake (trinxat),
   a mountain daffodil, a sheep on skis, and a young chamois for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2A2440', W = '#FFFFFF', STONE = '#D8C3A0', STONE2 = '#B59C7B', SLATE = '#5D6A80', ROCK = '#8C9BB5', SNOW = '#F7FBFF',
    GREEN = '#5E9E5A', WOOD = '#8A5530', FUR = '#C98A4B', CREAM = '#FFE8C4', YEL = '#FFD83D', RED = '#D9534F', RIVER = '#4FB3D9';

  function bridge(x, y, s) {
    var o = P('M-130 -20L-72 -190L-44 -130L4 -248L58 -138L78 -170L130 -20Z', ROCK, 3), i;
    o += P('M-72 -190L-86 -150L-74 -157L-66 -146L-57 -160ZM4 -248L-18 -194L-5 -204L6 -188L17 -204L30 -193ZM78 -170L64 -140L74 -146L83 -134L93 -141Z', SNOW, 3);
    for (i = 0; i < 6; i++) o += P('M' + (-112 + i * 44) + ' -72l14 -38l14 38Z', GREEN, 2.6);
    // one round arch over the river
    o += P('M-140 0V-36Q0 -150 140 -36V0H76Q70 -74 0 -76Q-70 -74 -76 0Z', STONE, 3) + L('M-138 -46Q0 -162 138 -46', STONE2, 8);
    o += L('M-122 -18h24M-100 -38h22M96 -18h24M78 -40h22M-60 -76l-10 -14M-26 -88l-4 -16M26 -88l4 -16M60 -76l10 -14', STONE2, 4);
    o += L('M-70 -5q12 -9 23 0t23 0t23 0t23 0t23 0t23 0', RIVER, 7);
    return G(x, y, s, o);
  }
  function house(x, y, s) {
    var o = R(-34, -54, 68, 54, STONE, 3) + P('M-46 -48L0 -90L46 -48Z', SLATE, 3) + R(18, -86, 12, 22, STONE2, 3) + P('M-46 -48L0 -90L46 -48Z', SLATE, 3);
    o += L('M-24 -58H24M-12 -70H12', K.ink(), 2) + R(-10, -30, 20, 30, WOOD, 3, 8) + R(-28, -44, 13, 14, YEL, 2.4) + R(15, -44, 13, 14, YEL, 2.4);
    return G(x, y, s, o + L('M-28 -18h12M16 -12h12M-30 -8h10', STONE2, 4));
  }
  function trinxat(x, y, s) {
    return G(x, y, s, E(0, -7, 46, 9, W, 3) + R(-36, -52, 72, 44, '#E9C25C', 3, 20) + P('M-34 -40Q-22 -62 0 -58Q24 -62 34 -40Q18 -34 8 -40Q-6 -30 -16 -40Q-26 -34 -34 -40Z', '#C8892E', 3) +
      E(-20, -20, 6, 4, GREEN) + E(22, -18, 7, 4, GREEN) + E(2, -48, 5, 3, GREEN) + H.face(0, -23, 0.95) + P('M-10 -58Q4 -76 16 -70Q18 -60 4 -54Z', RED, 2.6) + L('M-4 -61l12 -7', CREAM, 2.4));
  }
  function daffodil(x, y, s) {
    var o = L('M0 0V-52', K.ink(), 8) + L('M0 0V-52', GREEN, 4) + P('M-2 -4Q-34 -18 -26 -46Q-6 -32 -2 -4ZM2 -6Q32 -14 30 -40Q8 -30 2 -6Z', GREEN, 3), i;
    for (i = 0; i < 6; i++) o += G(0, -62, 1, E(0, -19, 9, 15, W, 2.8), i * 60);
    return G(x, y, s, o + C(0, -62, 15, YEL, 3) + H.face(0, -62, 0.55));
  }
  // a sheep having a go at skiing
  function sheep(x, y, s) {
    var o = L('M-46 -5H38Q50 -5 50 -16', K.ink(), 8) + L('M-46 -5H38Q50 -5 50 -16', RED, 4) + L('M-16 -26V-8M12 -26V-8', K.ink(), 8);
    o += C(-22, -38, 16, W, 3) + C(-4, -48, 19, W, 3) + C(14, -38, 17, W, 3) + C(-6, -32, 18, W, 3) + E(-4, -38, 24, 15, W);
    o += E(24, -58, 15, 17, '#5B4A55', 3) + C(22, -76, 9, W, 2.6) + E(9, -62, 8, 4, '#5B4A55', 2) + E(39, -62, 8, 4, '#5B4A55', 2) + H.eye(19, -61, 5) + H.eye(31, -61, 5) + L('M20 -50q5 4 10 0', W, 2.4);
    o += R(9, -46, 30, 8, RED, 2.6, 4) + K.live('wag', P('M11 -44L-8 -52L-4 -40Z', RED, 2.6)) + L('M16 -30L40 -40L44 -8', K.ink(), 3);
    return G(x, y, s, o);
  }
  function chamois() {
    var s = K.live('wag', P('M-30 8L-48 -6L-24 -2Z', FUR, 3.5));
    s += L('M-24 24V44M-10 28V46M8 28V46M20 24V44', K.ink(), 11) + L('M-24 24V42M-10 28V44M8 28V44M20 24V42', FUR, 5);
    s += E(-4, 14, 32, 22, FUR, 3.5) + E(-2, 22, 18, 11, CREAM, 2.6);
    s += L('M8 -40Q4 -60 -8 -54M26 -40Q32 -60 44 -52', K.ink(), 9) + L('M8 -40Q4 -60 -8 -54M26 -40Q32 -60 44 -52', '#6A5348', 4);
    s += P('M-2 -30Q-30 -44 -26 -22Q-12 -16 0 -18ZM34 -30Q62 -44 58 -22Q44 -16 32 -18Z', FUR, 3.5) + E(16, -16, 26, 27, FUR, 3.5);
    s += P('M16 -40Q4 -22 2 -6Q16 12 30 -6Q28 -22 16 -40Z', CREAM, 2.6) + L('M0 -34L4 -14M32 -34L28 -14', '#6B4326', 6);
    s += H.eye(4, -22, 7.5) + H.eye(28, -22, 7.5) + E(16, -5, 6, 4, K.ink()) + L('M10 3q6 6 12 0', K.ink(), 2.6) + E(-3, -7, 5, 3.5, '#FF8E9E') + E(35, -7, 5, 3.5, '#FF8E9E');
    return s;
  }

  return {
    id: 'andorra', name: 'Andorra', sky: '#D3E4FA', line: '#BDD4F4', ground: '#B5D584', ground2: '#7FAE62', house: '#F7EBD6',
    accent: '#5A56A8', accent2: '#A5A0E0', ink: INK, wallInk: INK, boardA: '#F8F8FE', boardB: '#EAEAF8',
    monument: bridge, props: [house, trinxat, daffodil, sheep],
    sky2: function () {
      function mount(x, w, h) {
        var t = 700 - h;
        return P('M' + (x - w / 2) + ' 700L' + x + ' ' + t + 'L' + (x + w / 2) + ' 700Z', '#A3B1D2', 3) +
          P('M' + (x - w * 0.13) + ' ' + (t + h * 0.26) + 'L' + x + ' ' + t + 'L' + (x + w * 0.13) + ' ' + (t + h * 0.26) + 'l' + -w * 0.065 + ' -10l' + -w * 0.065 + ' 14l' + -w * 0.065 + ' -14Z', SNOW, 3);
      }
      return H.sun(1090, 105, 40) + H.cloud(330, 140, 1.1) + H.cloud(830, 170, 0.8) + mount(300, 460, 280) + mount(620, 420, 340) + mount(940, 480, 260) +
        H.hill(380, 710, 620, 120, '#8FBE70') + H.hill(830, 710, 560, 100, '#7EAF66');
    },
    pet: { move: 'hop', draw: function () { return G(0, 2, 1, chamois()); } }
  };
});
