/* Poland: the two towers of Krakow's old market church with its trumpeter, pierogi, a stork on its nest, poppies,
   a friendly dragon who drank too much water, and a young bison for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#3A2140', W = '#FFFFFF', BRICK = '#D9705A', BRICK2 = '#B4503F', ROOF = '#4E9C8F', GOLD = '#FFD83D', GREEN = '#5FA64C',
    DOUGH = '#FFE7B8', WOOD = '#A9713F', RED = '#E5484D', ORANGE = '#F6962E', DRAGON = '#6DBE5B', BELLY = '#FFE38A', FUR = '#9A5E38', FUR2 = '#6E3F28';

  function towers(x, y, s) {
    var o = R(-112, -172, 66, 172, BRICK, 3) + R(52, -138, 62, 138, BRICK, 3), i;
    // the tall tower wears a crown of little spires
    o += P('M-108 -172L-79 -256L-50 -172Z', ROOF, 3) + P('M-116 -170L-106 -206L-96 -170ZM-62 -170L-52 -206L-42 -170Z', ROOF, 2.6) + C(-79, -228, 9, GOLD, 2.6) + L('M-79 -256v-8', K.ink(), 3);
    o += P('M48 -138Q48 -168 70 -172Q62 -186 83 -196Q104 -186 96 -172Q118 -168 118 -138Z', ROOF, 3) + L('M83 -196v-18', K.ink(), 3) + C(83, -216, 5, GOLD, 2.4);
    o += P('M-46 0V-112L3 -158L52 -112V0Z', BRICK, 3) + P('M-54 -108L3 -164L60 -108L52 -100L3 -148L-46 -100Z', ROOF, 3) +
      C(3, -92, 17, '#8FD0F4', 3) + L('M3 -109v34M-14 -92h34', K.ink(), 2.4) + P('M-17 0V-34Q3 -62 23 -34V0Z', WOOD, 3) + L('M3 -48V0', K.ink(), 2.4);
    for (i = 0; i < 3; i++) o += R(-90, -112 + i * 36, 20, 24, W, 2.4, 10) + R(72, -106 + i * 32, 20, 22, W, 2.4, 10);
    // the trumpeter at his window
    o += R(-96, -162, 34, 38, K.ink(), 2.4, 14) + C(-84, -142, 9, DOUGH, 2.4) + P('M-95 -148Q-84 -164 -73 -148Z', RED, 2.4) + C(-86, -143, 1.8, K.ink()) +
      L('M-78 -138L-52 -142', K.ink(), 8) + L('M-78 -138L-52 -142', GOLD, 4) + P('M-54 -142L-44 -152V-132Z', GOLD, 2.4);
    return G(x, y, s * 0.95, o);
  }
  function pierogi(x, y, s) {
    function one(cx, cy, turn) {
      return G(cx, cy, 1, P('M-24 6Q-22 -22 0 -22Q22 -22 24 6Q0 14 -24 6Z', DOUGH, 3) + L('M-19 -6l5 3M-11 -16l4 5M0 -19v6M11 -16l-4 5M19 -6l-5 3', K.ink(), 2), turn);
    }
    return G(x, y, s, E(0, -8, 48, 10, '#7FB2F0', 3) + one(-18, -18, -8) + one(20, -18, 8) + G(0, -38, 1, one(0, 0, 0) + H.face(0, -4, 0.65)) +
      K.live('bob', L('M-10 -70q-7 -8 0 -15M12 -70q7 -8 0 -15', K.ink(), 3)));
  }
  function stork(x, y, s) {
    return G(x, y, s, R(-14, -26, 28, 26, BRICK2, 3) + E(0, -30, 30, 9, WOOD, 3) + L('M-26 -32l16 6M2 -36l20 9M-8 -26l18 -9', K.ink(), 2) +
      L('M-4 -36V-52M8 -36V-52', ORANGE, 4) + P('M-30 -68Q-14 -82 12 -72Q24 -62 14 -52Q-8 -44 -30 -68Z', W, 3) + P('M-30 -68Q-12 -70 2 -58Q-18 -54 -30 -68Z', K.ink(), 2) +
      L('M10 -66Q18 -74 16 -86', K.ink(), 12) + L('M10 -66Q18 -74 16 -86', W, 7) + C(17, -88, 11, W, 3) + P('M25 -92L52 -82L25 -83Z', ORANGE, 2.4) + H.eye(19, -90, 4.5));
  }
  function poppies(x, y, s) {
    function poppy(cx, h) {
      return L('M' + cx + ' 0Q' + (cx + 6) + ' ' + (-h / 2) + ' ' + cx + ' ' + (-h), GREEN, 5) + C(cx - 9, -h, 11, RED, 2.6) + C(cx + 9, -h, 11, RED, 2.6) + C(cx, -h - 9, 11, RED, 2.6) + C(cx, -h - 1, 7, K.ink());
    }
    return G(x, y, s, K.live('wag', poppy(-24, 48) + poppy(22, 58) + poppy(0, 76)) + E(-10, -6, 18, 6, GREEN, 2.4) + E(14, -5, 18, 6, GREEN, 2.4));
  }
  // the dragon by the river, round as a barrel after all that water
  function dragon(x, y, s) {
    return G(x, y, s, K.live('wag', P('M-22 -8Q-56 0 -52 -36L-42 -30Q-42 -14 -20 -22Z', DRAGON, 3)) +
      P('M-22 -52L-48 -74L-42 -56L-52 -48L-30 -36Z', ORANGE, 2.6) + E(0, -30, 32, 30, DRAGON, 3) + E(4, -24, 22, 21, BELLY, 2.6) + L('M-12 -30h32M-13 -18h34', ORANGE, 2.4) +
      E(-16, -4, 12, 6, DRAGON, 3) + E(18, -4, 12, 6, DRAGON, 3) + P('M0 -84L2 -100L12 -87ZM22 -87L34 -98L32 -80Z', BELLY, 2.6) +
      E(16, -68, 23, 20, DRAGON, 3) + E(30, -60, 18, 11, DRAGON, 2.6) + H.eye(8, -76, 6) + H.eye(23, -76, 6) + C(34, -64, 2, K.ink()) + C(42, -63, 2, K.ink()) +
      L('M22 -55q9 6 20 0', K.ink(), 2.6) + E(6, -62, 5, 3.5, '#FF8E9E') + K.live('bob', C(52, -74, 6, '#7FD3F0', 2.2) + C(56, -92, 4, '#7FD3F0', 2)));
  }
  function bison() {
    var s = K.live('wag', L('M-44 4Q-62 4 -60 26', K.ink(), 5) + E(-60, 30, 7, 9, FUR2, 2.6));
    s += L('M-34 22V48M-18 26V48M12 26V48M28 22V48', K.ink(), 13) + L('M-34 22V46M-18 26V46M12 26V46M28 22V46', FUR2, 7);
    s += E(-14, 14, 36, 25, FUR, 3.5) + E(10, -4, 34, 34, FUR2, 3.5);
    s += P('M6 -28Q-4 -44 10 -48Q14 -38 16 -30ZM54 -28Q68 -42 56 -50Q50 -40 44 -30Z', '#F2E3C0', 2.8);
    s += E(30, -8, 27, 27, FUR, 3.5) + C(16, -30, 9, FUR2, 3) + C(29, -35, 10, FUR2, 3) + C(43, -31, 9, FUR2, 3);
    s += E(31, 6, 18, 13, '#D9A77C', 2.6) + H.eye(21, -15, 7) + H.eye(41, -15, 7) + E(25, 2, 2.6, 3.4, K.ink()) + E(38, 2, 2.6, 3.4, K.ink()) + L('M24 10q7 6 15 0', K.ink(), 2.6);
    s += E(11, -3, 5, 3.5, '#FF8E9E') + E(51, -3, 4, 3.5, '#FF8E9E') + P('M26 16Q31 28 36 16Z', FUR2, 2.4);
    return s;
  }

  return {
    id: 'poland', name: 'Poland', sky: '#BFE3FA', line: '#AAD6F2', ground: '#F3DCA8', ground2: '#A8C766', house: '#FFF3DE',
    accent: '#C73E4A', accent2: '#F08C8C', ink: INK, wallInk: INK, boardA: '#FBF6F6', boardB: '#F3E8EC',
    monument: towers, props: [pierogi, stork, poppies, dragon],
    sky2: function () {
      return H.sun(110, 110, 42) + H.cloud(400, 140, 1) + H.cloud(880, 180, 0.9) + H.hill(380, 710, 520, 120, '#8CC56A') + H.hill(820, 710, 480, 160, '#74B35C') +
        P('M-20 660q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', '#4FB4DE', 3);
    },
    pet: { move: 'hop', draw: bison }
  };
});
