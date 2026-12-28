/* Serbia: the little wooden house on a rock in the river, a plum tree, a basket of raspberries, a pot of peppers, a duck in a tub, and a squirrel for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2B2350', W = '#FFFFFF', ROCK = '#B7AC9B', ROCK2 = '#8F8474', WOOD = '#C98A4B', WOOD2 = '#9A6233', ROOF = '#7E4A34',
    RIVER = '#2FB3A3', LEAF = '#5AA546', PLUM = '#6B4BAE', RASP = '#E0406A', PEPPER = '#E5483B', FUR = '#D9742E', CREAM = '#FFE3B8', DUCK = '#FFD83D';

  function house(x, y, s) {
    var o = P('M-96 -8L-104 -60L-74 -102L-30 -116L44 -112L90 -84L104 -40L94 -8Z', ROCK, 3) +
      L('M-74 -102l22 34M44 -112l-12 40M90 -84l-28 18M-50 -40l18 14M36 -36l20 -10', ROCK2, 4), i;
    o += R(-58, -184, 110, 70, WOOD, 3);
    for (i = 1; i < 5; i++) o += L('M-55 ' + (-184 + i * 14) + 'H49', WOOD2, 3);
    o += R(20, -226, 16, 30, W, 3) + P('M-76 -178L-4 -240L72 -178Z', ROOF, 3) + L('M-44 -190H40M-26 -206H22', K.ink(), 2.4) +
      R(-44, -166, 28, 28, CREAM, 3, 3) + L('M-30 -166v28M-44 -152h28', K.ink(), 2.4) + R(8, -162, 26, 48, WOOD2, 3, 3) + C(28, -138, 3, DUCK) +
      L('M-66 -114H62', K.ink(), 8) + L('M-66 -114H62', WOOD2, 3) + K.live('wag', E(32, -240, 9, 8, W, 2.4) + E(44, -254, 12, 10, W, 2.4));
    o += P('M-150 -14q19 -12 38 0t38 0t38 0t38 0t38 0t38 0t38 0t38 0V0H-150Z', RIVER, 3) + L('M-110 -5h30M30 -6h44', W, 3.5);
    return G(x, y, s, o);
  }
  function plumTree(x, y, s) {
    var o = P('M-8 0L-4 -40H6L10 0Z', WOOD2, 3) + K.live('wag', C(-20, -50, 21, LEAF, 3) + C(22, -50, 21, LEAF, 3) + C(0, -68, 26, LEAF, 3)), i;
    var at = [[-24, -46], [-6, -76], [16, -68], [28, -44], [4, -42]];
    for (i = 0; i < at.length; i++) o += E(at[i][0], at[i][1], 7, 9, PLUM, 2.4) + C(at[i][0] - 2, at[i][1] - 3, 2, W);
    return G(x, y, s, o);
  }
  function basket(x, y, s) {
    var o = L('M-28 -36C-30 -84 30 -84 28 -36', K.ink(), 11) + L('M-28 -36C-30 -84 30 -84 28 -36', WOOD, 5), i;
    var at = [[-20, -40], [0, -42], [20, -40], [-10, -52], [11, -52]];
    for (i = 0; i < at.length; i++) o += C(at[i][0], at[i][1], 11, RASP, 2.6) + C(at[i][0] - 3, at[i][1] - 3, 2.5, W) + E(at[i][0] + 3, at[i][1] - 10, 6, 3, LEAF, 2);
    o += P('M-36 -36H36L28 0H-28Z', WOOD, 3) + L('M-31 -24H31M-29 -12H29M-14 -34l-3 32M14 -34l3 32', WOOD2, 3) + R(-39, -40, 78, 9, WOOD, 3, 4) + H.face(0, -17, 0.9);
    return G(x, y, s, o);
  }
  function peppers(x, y, s) {
    var o = L('M-22 -6l-10 6M22 -6l10 6', K.ink(), 6) + P('M-34 -42H34C36 -10 20 -4 0 -4C-20 -4 -36 -10 -34 -42Z', '#5A6473', 3) + R(-39, -48, 78, 10, '#7D8795', 3, 4);
    o += P('M-28 -48C-38 -66 -20 -80 -12 -66C-4 -78 6 -64 -2 -48Z', PEPPER, 3) + P('M2 -48C-2 -68 12 -80 18 -66C32 -76 40 -60 28 -48Z', PEPPER, 3) +
      L('M-14 -70q-2 -10 6 -12M18 -68q0 -10 8 -10', LEAF, 5) + H.face(0, -26, 0.9);
    return G(x, y, s, o);
  }
  function duck(x, y, s) {
    return G(x, y, s, E(2, -44, 22, 20, DUCK, 3) + C(10, -68, 19, DUCK, 3) + H.eye(6, -73, 5.5) + H.eye(20, -73, 5.5) + P('M14 -66Q36 -68 36 -60Q28 -54 14 -58Z', '#F6962E', 2.6) +
      R(-8, -92, 30, 8, PEPPER, 2.6, 3) + P('M-2 -92Q-2 -102 7 -102Q16 -102 16 -92Z', PEPPER, 2.6) +
      P('M-38 -38H36L30 -4H-32Z', WOOD, 3) + L('M-20 -36v30M0 -36v30M18 -36v30', WOOD2, 3) + L('M-36 -28H34M-33 -13H31', K.ink(), 4) + E(-18, -42, 10, 7, DUCK, 3) +
      L('M-46 -2q11 -9 23 0t23 0t23 0t23 0', RIVER, 5));
  }
  function squirrel() {
    var s = K.live('wag', P('M-14 30C-60 34 -70 -6 -50 -30C-34 -50 -8 -38 -14 -22C-30 -30 -42 -14 -32 0C-26 8 -14 10 -6 12Z', FUR, 3.5));
    s += E(4, 18, 24, 22, FUR, 3.5) + E(8, 22, 13, 15, CREAM, 2.6) + E(-6, 40, 13, 7, FUR, 3) + E(22, 40, 13, 7, FUR, 3);
    s += P('M2 -32L0 -56L18 -40ZM30 -40L46 -54L44 -28Z', FUR, 3.5) + C(22, -18, 25, FUR, 3.5) + E(26, -8, 16, 11, CREAM, 2.4) + H.eye(15, -23, 6.5) + H.eye(34, -23, 6.5) +
      E(27, -12, 4, 3, K.ink()) + L('M21 -6q6 6 12 0', K.ink(), 2.6) + E(5, -11, 5, 3.5, '#FF8E9E') + E(45, -13, 4, 3, '#FF8E9E');
    s += C(34, 14, 10, RASP, 3) + C(31, 11, 2.5, W) + E(38, 4, 7, 3.5, LEAF, 2) + E(24, 16, 7, 6, FUR, 2.8);
    return s;
  }

  return {
    id: 'serbia', name: 'Serbia', sky: '#BFD9F7', line: '#AACBF0', ground: '#B9D879', ground2: '#7FB455', house: '#FFF4E2',
    accent: PLUM, accent2: '#B09AE0', ink: INK, wallInk: INK, boardA: '#F7F5FD', boardB: '#E9E4F7',
    monument: house, props: [plumTree, basket, peppers, duck],
    sky2: function () {
      return H.sun(1085, 112, 40) + H.cloud(320, 150, 1) + H.cloud(860, 120, 0.85) +
        H.hill(200, 660, 560, 250, '#7DA96B') + H.hill(640, 660, 520, 190, '#93BE74') + H.hill(1000, 660, 500, 270, '#6F9D66') +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', RIVER, 3) + L('M420 668h50M700 660h60M900 676h40', W, 4);
    },
    pet: { move: 'hop', draw: squirrel }
  };
});
