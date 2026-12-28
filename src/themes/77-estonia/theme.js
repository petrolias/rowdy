/* Estonia: an old round town tower, a big village swing, rye bread, juniper, a boardwalk frog and a flying squirrel for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1D3247', W = '#FFFFFF', STONE = '#E9E2D2', STONE2 = '#BEB29A', ROOF = '#D9573F', WOOD = '#B07A45', RYE = '#8A5A36',
    RYE2 = '#D8A86A', LEAF = '#3F8F58', BERRY = '#4C6FC4', FUR = '#A9B4C2', CREAM = '#FFF1DC', BOG = '#A9C25A';

  function tower(x, y, s) {
    var o = R(-126, -70, 74, 70, STONE, 3) + P('M-134 -68L-89 -124L-44 -68Z', ROOF, 3) + R(52, -86, 70, 86, STONE, 3) + P('M44 -84L87 -148L130 -84Z', ROOF, 3), i;
    o += R(-62, -168, 124, 168, STONE, 3) + R(-72, -184, 144, 18, STONE2, 3, 3) + P('M-80 -182Q-30 -204 0 -262Q30 -204 80 -182Z', ROOF, 3) +
      L('M0 -262v-14', K.ink(), 3.5) + C(0, -278, 5, '#FFD83D', 2);
    for (i = -1; i < 2; i++) o += R(i * 36 - 8, -154, 16, 26, '#5B7894', 2.4, 8);
    o += P('M-22 0V-44Q0 -70 22 -44V0Z', WOOD, 3) + L('M0 -56V-2', K.ink(), 2.4) + H.face(0, -92, 1.5) +
      L('M-52 -24h18M32 -36h18M-46 -110h16M30 -106h18M-112 -44h16M70 -52h18', STONE2, 4) + R(-100, -40, 18, 24, '#5B7894', 2.4, 8) + R(78, -54, 18, 24, '#5B7894', 2.4, 8);
    return G(x, y, s, o);
  }
  // the big wooden swing, with a hedgehog having a go
  function swing(x, y, s) {
    var o = L('M-38 0L-28 -86M38 0L28 -86M-36 -84H36', K.ink(), 10) + L('M-38 0L-28 -86M38 0L28 -86M-36 -84H36', WOOD, 5);
    o += K.live('wag', L('M-16 -82L-20 -30M16 -82L20 -30', K.ink(), 4) + R(-30, -30, 60, 8, WOOD, 3, 3) +
      P('M-22 -30Q-30 -46 -18 -48Q-20 -62 -4 -58Q4 -70 12 -56Q26 -60 22 -44Q32 -38 22 -30Z', RYE, 2.6) + E(2, -40, 15, 11, CREAM, 2.4) + H.eye(-3, -43, 4) + H.eye(8, -43, 4) + C(3, -36, 2.6, K.ink()));
    return G(x, y, s, o);
  }
  function bread(x, y, s) {
    return G(x, y, s, P('M-38 0C-46 -56 -24 -70 0 -70C24 -70 46 -56 38 0Z', RYE, 3) + L('M-20 -60l10 10M-2 -65l10 10M16 -60l10 10', RYE2, 4) + H.face(0, -30, 1.15) +
      E(30, -8, 17, 9, '#FFE27A', 2.6) + C(26, -9, 2.4, '#E0B23C') + C(36, -7, 2, '#E0B23C'));
  }
  function juniper(x, y, s) {
    var o = P('M-32 0Q-40 -30 -20 -40Q-30 -60 -10 -66Q-12 -86 0 -96Q12 -86 10 -66Q30 -60 20 -40Q40 -30 32 0Z', LEAF, 3), i,
      at = [[-18, -16], [16, -22], [-6, -44], [12, -52], [0, -74], [-22, -30]];
    for (i = 0; i < at.length; i++) o += C(at[i][0], at[i][1], 5, BERRY, 2);
    return G(x, y, s, o + H.face(2, -28, 0.8));
  }
  function frog(x, y, s) {
    return G(x, y, s, R(-42, -12, 84, 12, WOOD, 3, 2) + L('M-20 -12v12M2 -12v12M22 -12v12', K.ink(), 2.4) + E(0, -32, 28, 21, BOG, 3) + C(-15, -52, 11, BOG, 3) + C(15, -52, 11, BOG, 3) +
      H.eye(-15, -53, 7) + H.eye(15, -53, 7) + L('M-13 -32q13 13 26 0', K.ink(), 2.8) + E(-19, -30, 5, 3.5, '#FF8E9E') + E(19, -30, 5, 3.5, '#FF8E9E') +
      // a cranberry balanced on its head
      C(0, -66, 9, '#D83A4B', 2.6) + L('M0 -75q2 -7 9 -7', LEAF, 3));
  }
  function squirrel() {
    var s = K.live('wag', P('M10 30C50 56 82 20 66 -16C60 -34 44 -36 40 -30C54 -10 44 14 14 8Z', FUR, 3.5));
    s += K.live('flap', P('M-18 -8Q-46 -10 -58 8Q-66 26 -52 32Q-36 24 -16 36ZM18 -8Q46 -10 58 8Q66 26 52 32Q36 24 16 36Z', '#C9D2DC', 3.5));
    s += E(0, 14, 26, 28, FUR, 3.5) + E(0, 20, 16, 19, CREAM, 2.4) + P('M-24 -36L-26 -56L-8 -46ZM24 -36L26 -56L8 -46Z', FUR, 3) + C(0, -24, 27, FUR, 3.5);
    s += C(-11, -26, 10, W, 2.6) + C(11, -26, 10, W, 2.6) + C(-10, -25, 6, K.ink()) + C(12, -25, 6, K.ink()) + C(-8, -28, 2.4, W) + C(14, -28, 2.4, W);
    s += C(0, -12, 3.5, '#E5707E', 2) + L('M-6 -7q6 5 12 0', K.ink(), 2.4) + E(-20, -13, 5, 3.5, '#FF8E9E') + E(20, -13, 5, 3.5, '#FF8E9E');
    return s + E(-12, 42, 9, 5, CREAM, 2.6) + E(12, 42, 9, 5, CREAM, 2.6) + C(0, 8, 8, '#D89A4A', 2.6) + P('M-9 5Q0 -6 9 5Z', RYE, 2.4);
  }

  return {
    id: 'estonia', name: 'Estonia', sky: '#B4DCF5', line: '#9FCFEE', ground: '#D9E6A8', ground2: '#8FB35A', house: '#FFF8EC',
    accent: '#3A72B8', accent2: '#8CB4E4', ink: INK, wallInk: INK, boardA: '#F5FAFD', boardB: '#E5F0F8',
    monument: tower, props: [swing, bread, juniper, frog],
    sky2: function () {
      var o = H.sun(1090, 112, 42) + H.cloud(300, 130, 1.1) + H.cloud(820, 160, 0.8), x, i = 0;
      for (x = 250; x < 960; x += 62) o += P('M' + (x - 26) + ' 692L' + x + ' ' + (590 + (i++ % 3) * 18) + 'L' + (x + 26) + ' 692Z', '#5E9470', 3);
      return o;
    },
    pet: { move: 'fly', draw: squirrel }
  };
});
