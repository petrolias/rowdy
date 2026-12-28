/* Argentina: a great blue glacier, a purple jacaranda, a round mud nest, a basket of empanadas, a penguin with a sweet spoon, and an armadillo for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#232A5C', W = '#FFFFFF', ICE = '#DDF4FC', ICE2 = '#9FD8EE', ICE3 = '#6BBBDD', WATER = '#3A9AC8', ROCK = '#8A93B0',
    WOOD = '#A8693A', PURPLE = '#9B6FD0', PURPLE2 = '#B996E6', CLAY = '#C98A55', CAKE = '#F2BE62', SWEET = '#B8702C', ORANGE = '#F6962E',
    SHELL = '#C99A72', SHELL2 = '#E3C29A', SKIN = '#F2B9A8';

  function glacier(x, y, s) {
    var o = P('M-132 -20L-78 -214L-40 -130L6 -252L52 -140L86 -198L132 -20Z', ROCK, 3) + P('M-90 -172L-78 -214L-60 -172L-70 -180L-78 -166Z', W, 2.6) +
      P('M-14 -200L6 -252L28 -196L14 -206L4 -190L-4 -208Z', W, 2.6);
    o += P('M-130 -16V-104L-108 -130L-92 -110L-70 -144L-52 -112L-26 -138L-4 -108L22 -150L44 -116L68 -132L90 -106L112 -124L130 -96V-16Z', ICE, 3);
    o += P('M-100 -18L-94 -90L-80 -18ZM-48 -18L-40 -104L-24 -18ZM30 -18L42 -96L54 -18ZM88 -18L96 -84L108 -18Z', ICE2, 2.4) + L('M-66 -100v60M6 -104v70M70 -100v56', ICE3, 4);
    o += P('M-134 -22q22 -8 44 0t44 0t44 0t44 0t44 0t48 0V0H-134Z', WATER, 3) + P('M-96 -14l12 -16l18 6l6 10Z', ICE, 2.6) + P('M50 -10l16 -18l20 18Z', ICE, 2.6) + L('M-30 -8h30M90 -6h22', W, 3);
    return G(x, y, s, o);
  }
  function jacaranda(x, y, s) {
    var o = P('M-7 0L-3 -42L-18 -56L-12 -60L0 -48L12 -62L18 -58L4 -42L8 0Z', WOOD, 3) + C(-24, -60, 20, PURPLE, 3) + C(24, -62, 20, PURPLE, 3) + C(0, -74, 26, PURPLE2, 3);
    o += C(-28, -66, 4, PURPLE2) + C(28, -68, 4, PURPLE2) + C(-4, -90, 4, PURPLE) + C(14, -80, 4, PURPLE) + H.face(0, -70, 0.75);
    return G(x, y, s, o + E(-30, -4, 6, 3.5, PURPLE, 2) + E(26, -3, 6, 3.5, PURPLE2, 2) + E(40, -8, 5, 3, PURPLE, 2));
  }
  // the ovenbird and its round house of clay on a post
  function nest(x, y, s) {
    return G(x, y, s, R(-7, -32, 14, 32, WOOD, 3) + R(-34, -38, 68, 9, WOOD, 3, 3) + P('M-32 -38C-36 -86 36 -86 32 -38Z', CLAY, 3) + P('M-4 -38C-6 -64 20 -66 20 -38Z', '#6B4128', 2.6) +
      L('M-22 -52q6 -5 12 0M-14 -68q6 -5 12 0', '#A8693A', 3) + E(-8, -84, 13, 10, ORANGE, 2.8) + P('M-18 -84l-14 -8l4 14Z', '#C8702E', 2.4) + C(2, -92, 8, ORANGE, 2.8) + H.eye(4, -94, 3.5) + P('M9 -93l11 3l-11 4Z', CAKE, 2));
  }
  function empanadas(x, y, s) {
    function one(dx, dy, face) {
      return G(dx, dy, 1, P('M-28 0C-26 -34 26 -34 28 0Z', CAKE, 3) + L('M-24 -6q4 -4 6 -8q4 -2 7 -7q5 0 9 -4q4 2 9 0q4 5 9 4q2 5 7 8q2 4 5 7', SWEET, 3) + (face ? H.face(0, -9, 0.6) : ''));
    }
    return G(x, y, s, one(-22, -24, false) + one(24, -24, true) + one(0, -38, true) +
      P('M-52 -26H52L40 0H-40Z', WOOD, 3) + L('M-44 -17H44M-42 -8H42M-22 -26l4 26M22 -26l-4 26', '#7A4A26', 3));
  }
  // a penguin that found the jar of dulce de leche
  function penguin(x, y, s) {
    return G(x - 9 * s, y, s * 0.82, E(-18, -3, 12, 5, ORANGE, 2.6) + E(6, -3, 12, 5, ORANGE, 2.6) + P('M-32 -40C-34 -92 26 -92 24 -40C28 0 -36 0 -32 -40Z', INK, 3) + E(-4, -30, 19, 25, W, 2.6) +
      H.eye(-12, -62, 7) + H.eye(7, -62, 7) + P('M-9 -52H5L-2 -40Z', ORANGE, 2.6) + E(-2, -48, 6, 3, SWEET) + E(-22, -51, 5, 3.5, '#FF8E9E') + E(17, -51, 5, 3.5, '#FF8E9E') +
      R(20, -30, 28, 28, ICE, 3, 7) + R(23, -18, 22, 13, SWEET) + R(18, -38, 32, 9, '#E2553F', 2.6, 3) + L('M36 -38L50 -70', '#9AA4AE', 5) + E(52, -73, 7, 9, SWEET, 2.6) + L('M22 -44Q34 -30 30 -22', K.ink(), 9));
  }
  function armadillo() {
    var s = K.live('wag', P('M-30 4Q-56 8 -62 30Q-44 24 -26 24Z', SHELL, 3.5));
    s += L('M-24 26v14M-6 28v14M14 28v14M28 24v16', K.ink(), 12) + L('M-24 26v12M-6 28v12M14 28v12M28 24v14', SKIN, 6);
    s += P('M-40 28C-46 -44 36 -44 30 28Z', SHELL, 3.5) + L('M-22 -20Q-30 4 -26 26M-6 -26Q-12 2 -9 26M10 -22Q10 2 8 26', SHELL2, 6) + L('M-37 8Q-6 0 30 8', INK, 2.4);
    s += P('M20 -34L16 -54Q32 -54 32 -34ZM36 -34L48 -52Q56 -42 46 -26Z', SKIN, 3) + P('M16 -14C16 -44 52 -42 56 -14L64 12Q62 22 50 18L30 8C20 4 16 -4 16 -14Z', SHELL2, 3.5);
    s += H.eye(30, -18, 7) + H.eye(46, -18, 6) + E(61, 13, 6, 5, '#E5788A', 2.4) + E(32, -3, 6, 4, '#FF8E9E') + L('M42 6q6 5 12 2', K.ink(), 2.6);
    return s;
  }

  return {
    id: 'argentina', name: 'Argentina', sky: '#A8D8F8', line: '#93C9EE', ground: '#E8E1B4', ground2: '#9CBB6B', house: '#FFFDF6',
    accent: '#7B55C0', accent2: '#4FB3D9', ink: INK, wallInk: INK, boardA: '#F5F8FE', boardB: '#E7EDFB',
    monument: glacier, props: [jacaranda, nest, empanadas, penguin],
    sky2: function () {
      var s = H.sun(1090, 110, 42) + H.cloud(310, 140, 1) + H.cloud(850, 180, 0.85);
      // a wide grass plain under far mountains
      s += P('M200 700L320 560L400 640L500 540L640 700Z', '#B9C4E4', 3) + P('M474 570L500 540L530 574L512 566L500 582L490 566Z', W, 2.6);
      return s + H.hill(560, 716, 640, 80, '#BFD384');
    },
    pet: { move: 'hop', draw: function () { return G(-2, 4, 0.92, armadillo()); } }
  };
});
