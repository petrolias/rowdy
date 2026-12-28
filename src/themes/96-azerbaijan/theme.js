/* Azerbaijan: the round Maiden Tower of Baku by the sea, a glass of tea, a pomegranate tree, a cat napping on a rolled
   carpet, a frog taking a bath in a bubbling mud volcano, and a baby Caspian seal for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#252A4E', W = '#FFFFFF', STONE = '#EFCF94', STONE2 = '#CFA564', TEA = '#D8672E', GLASS = '#E4F4FB', RED = '#D23B55', LEAF = '#5C9A52',
    WOOD = '#8A5530', MUD = '#A9958A', MUD2 = '#8C776E', FROG = '#7CC45A', CAT = '#F3A94F', TEAL = '#1F8C93', SEAL = '#C7CDDD', SEAL2 = '#98A1BC';

  function maiden(x, y, s) {
    var o = R(-132, -34, 264, 34, STONE2, 3), i;
    for (i = 0; i < 11; i++) o += R(-132 + i * 24, -46, 16, 14, STONE2, 3);
    // the buttress on one side, then the round tower with its bands of stone
    o += P('M36 -34V-214L92 -196Q112 -120 104 -34Z', STONE2, 3) + R(-66, -232, 122, 198, STONE, 3, 10);
    for (i = 0; i < 9; i++) o += L('M-64 ' + (-54 - i * 19) + 'Q-5 ' + (-44 - i * 19) + ' 54 ' + (-54 - i * 19), STONE2, 5);
    o += E(-5, -232, 61, 12, STONE2, 3);
    for (i = 0; i < 5; i++) o += R(-60 + i * 24, -248, 14, 16, STONE, 3);
    o += R(-16, -76, 24, 42, WOOD, 3, 12) + R(-34, -190, 10, 18, INK, 2, 5) + R(14, -150, 10, 18, INK, 2, 5) + R(-34, -112, 10, 18, INK, 2, 5);
    return G(x, y, s, o);
  }
  // tea in a pear-shaped glass
  function tea(x, y, s) {
    var o = E(0, -6, 46, 9, W, 3) + E(0, -7, 30, 4, '#F1B93B');
    o += P('M-24 -76H24C22 -60 12 -56 16 -44C36 -34 32 -8 16 -8H-16C-32 -8 -36 -34 -16 -44C-12 -56 -22 -60 -24 -76Z', GLASS, 3);
    o += P('M-20 -66H20C18 -58 11 -54 14 -43C30 -34 28 -11 14 -11H-14C-28 -11 -30 -34 -14 -43C-11 -54 -18 -58 -20 -66Z', TEA) + E(0, -76, 24, 5, GLASS, 2.6);
    o += K.live('wag', L('M-8 -84q-8 -8 0 -16M10 -84q8 -8 0 -16', W, 4));
    return G(x, y, s, o + H.face(0, -28, 0.95));
  }
  function fruit(x, y) {
    return P('M' + (x - 5) + ' ' + (y - 9) + 'l-2 -8l5 4l2 -6l3 6l5 -3l-3 8Z', RED, 2) + C(x, y, 11, RED, 2.6) + C(x - 4, y - 4, 2.5, '#F59AA6');
  }
  function tree(x, y, s) {
    var o = P('M-10 0Q-4 -20 -8 -44H10Q4 -20 12 0Z', WOOD, 3) + C(-24, -52, 24, LEAF, 3) + C(24, -52, 24, LEAF, 3) + C(0, -66, 28, LEAF, 3);
    o += fruit(-28, -46) + fruit(28, -48) + fruit(2, -76) + H.face(0, -52, 0.85);
    return G(x, y, s, o);
  }
  // a cat asleep on a rolled carpet
  function carpet(x, y, s) {
    var o = R(-46, -34, 92, 34, RED, 3, 12) + L('M-24 -34v34M-4 -34v34M16 -34v34', '#F7D58A', 5) + L('M-22 -20l8 8l-8 8M18 -20l8 8l-8 8', TEAL, 3) + E(38, -17, 11, 17, '#F7D58A', 3) + C(38, -17, 5, RED, 2);
    o += K.live('wag', L('M-28 -40Q-48 -42 -40 -62', K.ink(), 11) + L('M-28 -40Q-48 -42 -40 -62', CAT, 5)) + E(-8, -46, 27, 15, CAT, 3);
    o += P('M2 -62L0 -82L14 -70ZM22 -70L36 -82L34 -62Z', CAT, 3) + C(18, -54, 19, CAT, 3) + L('M7 -58q5 5 10 0M21 -58q5 5 10 0', K.ink(), 2.6) + L('M13 -46q6 5 12 0', K.ink(), 2.4) + E(5, -50, 4, 3, '#FF8E9E') + E(32, -50, 4, 3, '#FF8E9E');
    return G(x, y, s, o);
  }
  // a frog having a mud bath in a little mud volcano
  function volcano(x, y, s) {
    var o = P('M-48 0L-28 -40H28L48 0Z', MUD, 3) + E(0, -40, 29, 9, MUD2, 3) + L('M-30 -20q-6 8 -4 16M30 -24q8 8 6 18', MUD2, 6);
    o += E(0, -52, 22, 17, FROG, 3) + C(-12, -68, 10, FROG, 3) + C(12, -68, 10, FROG, 3) + H.eye(-12, -68, 6) + H.eye(12, -68, 6) + L('M-10 -52q10 9 20 0', K.ink(), 2.6) + E(-15, -53, 4, 3, '#FF8E9E') + E(15, -53, 4, 3, '#FF8E9E');
    o += P('M-29 -40Q-16 -46 -6 -40Q6 -48 14 -40Q24 -44 29 -40Q14 -30 0 -32Q-18 -30 -29 -40Z', MUD2, 2.4);
    o += K.live('wag', C(-34, -56, 7, MUD, 2.4) + C(36, -68, 5, MUD, 2.4) + C(30, -52, 8, MUD, 2.4));
    return G(x, y, s, o);
  }
  function seal() {
    var s = K.live('wag', P('M-32 24Q-54 16 -66 0Q-68 18 -56 26Q-70 34 -62 46Q-48 36 -30 40Z', SEAL, 3.5));
    s += E(-10, 24, 40, 23, SEAL, 3.5) + E(-22, 16, 6, 4, SEAL2) + E(-34, 26, 4, 3, SEAL2) + E(-8, 30, 5, 3.5, SEAL2);
    s += C(18, -10, 31, SEAL, 3.5) + H.eye(6, -16, 9) + H.eye(31, -16, 9) + E(19, 3, 17, 11, W, 2.6) + E(19, -2, 6, 4, K.ink()) + L('M13 6q6 5 12 0', K.ink(), 2.4);
    s += L('M4 2l-16 -3M5 8l-14 4M35 2l16 -3M34 8l14 4', K.ink(), 2) + E(-5, -3, 5, 3.5, '#FF8E9E') + E(43, -3, 5, 3.5, '#FF8E9E');
    s += P('M2 30Q10 50 28 44Q22 34 14 28Z', SEAL, 3);
    return s;
  }

  return {
    id: 'azerbaijan', name: 'Azerbaijan', sky: '#A9E0E4', line: '#8FD2D8', ground: '#F3DDA6', ground2: '#B5BE6A', house: '#FFF6E4',
    accent: TEAL, accent2: '#7CC9C4', ink: INK, wallInk: INK, boardA: '#F4FBFC', boardB: '#E3F3F5',
    monument: maiden, props: [tea, tree, carpet, volcano],
    sky2: function () {
      return H.sun(1085, 110, 42) + H.cloud(330, 130, 1.1) + H.cloud(850, 190, 0.8) + H.hill(380, 650, 520, 90, '#D9C08A') + H.hill(860, 650, 460, 70, '#CFB47E') +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', '#2FA3BF', 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'swim', draw: seal }
  };
});
