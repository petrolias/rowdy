/* Vatican City: the great dome and its columns, an orange tree from the gardens, a garden fountain, a clipped garden
   hedge in a pot, a squirrel painting a picture, and a green parrot from the trees for a pet.
   Only buildings, gardens and art: no people, no symbols of faith, and no jokes about the dome. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#24304A', W = '#FFFFFF', STONE = '#FFF0D0', STONE2 = '#E2C190', DOME = '#8FB4C4', DOME2 = '#668FA3', GREEN = '#4F9A57',
    GREEN2 = '#74B96A', CLAY = '#D9774C', ORANGE = '#FF9F2E', WATER = '#5CC3E0', FUR = '#C9703A', CREAM = '#FFE8C4', PAR = '#4FBF5B', YEL = '#FFD83D';

  function dome(x, y, s) {
    var o = R(-100, -86, 200, 86, STONE, 3) + R(-106, -98, 212, 14, STONE2, 3), i;
    for (i = 0; i < 7; i++) o += R(-92 + i * 29, -78, 10, 78, STONE2, 2.4);
    o += P('M-62 -98L0 -130L62 -98Z', STONE, 3) + R(-13, -60, 26, 60, DOME2, 3, 13);
    o += R(-64, -142, 128, 36, STONE, 3);
    for (i = 0; i < 6; i++) o += R(-54 + i * 20, -136, 9, 24, DOME2, 2, 4);
    o += P('M-66 -142C-64 -196 -34 -220 -12 -224H12C34 -220 64 -196 66 -142Z', DOME, 3) + L('M-40 -146Q-36 -196 -8 -220M40 -146Q36 -196 8 -220M0 -146V-222', STONE, 5);
    o += R(-14, -244, 28, 22, STONE, 3) + L('M-5 -240v14M5 -240v14', DOME2, 3) + P('M-16 -244Q0 -264 16 -244Z', DOME, 3) + C(0, -260, 6, YEL, 2.6);
    o += R(-140, -52, 42, 8, STONE2, 3) + R(98, -52, 42, 8, STONE2, 3);
    for (i = 0; i < 3; i++) o += R(-136 + i * 13, -44, 8, 44, STONE, 2.4) + R(100 + i * 13, -44, 8, 44, STONE, 2.4);
    return G(x, y, s * 0.94, o);
  }
  function orange(x, y, s) {
    var o = R(-6, -46, 12, 24, '#8A5A33', 3) + C(-18, -54, 17, GREEN, 3) + C(18, -54, 17, GREEN, 3) + C(0, -68, 22, GREEN, 3) + E(0, -56, 22, 14, GREEN);
    o += C(-20, -54, 7, ORANGE, 2.4) + C(18, -60, 7, ORANGE, 2.4) + C(2, -76, 7, ORANGE, 2.4) + C(6, -46, 7, ORANGE, 2.4) + P('M-22 -26H22L17 0H-17Z', CLAY, 3) + R(-26, -31, 52, 8, CLAY, 3, 3);
    return G(x, y, s, o);
  }
  function fountain(x, y, s) {
    var o = L('M0 -64Q-6 -92 -28 -70M0 -64Q6 -92 28 -70M0 -64V-86', WATER, 6) + P('M-24 -60H24Q16 -46 0 -46Q-16 -46 -24 -60Z', STONE, 3) + R(-8, -48, 16, 26, STONE2, 3);
    o += P('M-46 -26H46Q40 -2 18 0H-18Q-40 -2 -46 -26Z', STONE, 3) + E(0, -26, 46, 7, WATER, 3) + L('M-30 -12q10 6 20 0t20 0t20 0', STONE2, 3.5);
    return G(x, y, s, o);
  }
  function hedge(x, y, s) {
    return G(x, y, s, C(0, -74, 15, GREEN2, 3) + C(0, -44, 23, GREEN2, 3) + L('M-9 -78q4 -5 9 -3M-14 -52q5 -7 13 -6', '#A8DA98', 3) + H.face(0, -42, 0.85) +
      P('M-22 -22H22L16 0H-16Z', CLAY, 3) + R(-26, -27, 52, 8, CLAY, 3, 3));
  }
  // a squirrel painting a picture of the garden
  function squirrel(x, y, s) {
    var o = L('M22 0L34 -76M50 0L40 -76', '#8A5A33', 5) + R(14, -66, 44, 36, W, 3, 2) + E(30, -40, 11, 7, GREEN2) + C(46, -55, 6, YEL) + L('M20 -36H52', WATER, 3);
    o += K.live('wag', P('M-30 -4C-60 -10 -62 -62 -36 -70C-20 -74 -20 -56 -32 -54C-44 -46 -34 -24 -20 -22Z', FUR, 3));
    o += E(-16, -20, 15, 19, FUR, 3) + E(-12, -16, 8, 12, CREAM, 2.4) + P('M-24 -54L-24 -72L-14 -60ZM-6 -60L2 -72L4 -54Z', FUR, 2.6) + C(-10, -48, 16, FUR, 3) +
      H.eye(-12, -51, 5) + H.eye(1, -51, 5) + C(8, -43, 3, K.ink()) + L('M-4 -39q4 4 9 0', K.ink(), 2.2) + E(-19, -42, 4, 3, '#FF8E9E');
    o += E(-22, -2, 11, 5, FUR, 2.4) + L('M-6 -24L12 -38', K.ink(), 8) + L('M-6 -24L12 -38', FUR, 4) + L('M10 -36L20 -46', '#8A5A33', 3) + C(22, -48, 3.5, '#E5484D', 1.6);
    return G(x, y, s, o);
  }
  function parrot() {
    var s = K.live('wag', P('M-22 26L-54 48L-42 24L-58 30L-28 8Z', '#2E9DB5', 3.5));
    s += E(-4, 8, 30, 34, PAR, 3.5) + E(6, 18, 18, 21, '#CDEB8C', 3) + C(10, -24, 27, PAR, 3.5) + P('M2 -48Q-4 -66 10 -58Q14 -70 20 -48Z', YEL, 3);
    s += H.eye(4, -28, 8.5) + H.eye(24, -28, 8.5) + P('M10 -18Q30 -20 28 -4Q24 8 18 -2Q12 -4 10 -18Z', ORANGE, 3) + L('M14 -9q6 3 12 -1', K.ink(), 2);
    s += E(-4, -13, 5, 3.5, '#FF8E9E') + E(35, -15, 4, 3.5, '#FF8E9E');
    s += K.live('flap', P('M-16 -4C-46 -8 -50 22 -36 36C-30 24 -18 30 -4 14Z', '#2F9E4C', 3.5));
    s += L('M-10 40v7M14 40v7', '#F6962E', 5) + L('M-34 48H36', '#8A5A33', 6);
    return s;
  }

  return {
    id: 'vatican', name: 'Vatican City', sky: '#BFE3F7', line: '#A8D6F0', ground: '#EBDDBC', ground2: '#86B866', house: '#FFF4DC',
    accent: '#2F7F5F', accent2: '#8CC8A4', ink: INK, wallInk: INK, boardA: '#F7FBF8', boardB: '#E7F2EB',
    monument: dome, props: [orange, fountain, hedge, squirrel],
    sky2: function () {
      var o = H.sun(1090, 110, 42) + H.cloud(330, 130, 1.1) + H.cloud(830, 180, 0.8) + H.hill(380, 710, 620, 130, '#9CC87C') + H.hill(820, 710, 560, 110, '#8CBC6E'), i;
      // tall garden trees
      for (i = 0; i < 6; i++) o += E(300 + i * 130 + (i % 2) * 30, 612, 16, 58, '#5C9460', 3);
      return o;
    },
    pet: { move: 'fly', draw: function () { return G(0, 5, 0.9, parrot()); } }
  };
});
