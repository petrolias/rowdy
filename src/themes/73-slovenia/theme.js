/* Slovenia: a castle high above a lake, a painted beehive, a bear in the honey, a nut roll, a wooden boat, and a bee for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#173B2E', W = '#FFFFFF', ROCK = '#B8AFA0', ROCK2 = '#958B7C', WALL = '#FFF3D9', ROOF = '#D9573F',
    GREEN = '#4E9A51', WOOD = '#B9783F', HONEY = '#FFC531', BEAR = '#9B6238', SNOUT = '#E8C08F', WATER = '#38B6C4', CAKE = '#E8AE5C';

  function castle(x, y, s) {
    var o = P('M-128 0L-104 -64L-82 -72L-70 -124L-44 -136H70L84 -96L106 -84L128 0Z', ROCK, 3) +
      L('M-82 -72l20 30M-44 -136l8 46M84 -96l-22 34M20 -100l10 40', ROCK2, 4), i;
    o += R(-66, -180, 122, 46, WALL, 3) + P('M-72 -180L-52 -204H44L62 -180Z', ROOF, 3);
    o += R(-84, -206, 36, 74, WALL, 3) + P('M-92 -206L-66 -256L-40 -206Z', ROOF, 3);
    o += R(46, -190, 30, 56, WALL, 3) + P('M38 -190L61 -228L84 -190Z', ROOF, 3);
    for (i = 0; i < 4; i++) o += R(-36 + i * 22, -168, 11, 18, ROCK2, 2.4, 5);
    o += R(-72, -190, 12, 20, ROCK2, 2.4, 6) + R(55, -176, 12, 18, ROCK2, 2.4, 6) + L('M-66 -256v-14', K.ink(), 3) +
      K.live('wag', P('M-66 -270l24 6l-24 7Z', HONEY, 2.4));
    o += E(-100, -8, 26, 20, GREEN, 3) + E(-66, -4, 22, 15, GREEN, 3) + E(98, -8, 28, 20, GREEN, 3) + E(58, -3, 20, 13, GREEN, 3);
    return G(x, y, s, o + L('M-132 0q11 -8 22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0t22 0', WATER, 6));
  }
  function hive(x, y, s) {
    var o = L('M-24 -2v-12M24 -2v-12', K.ink(), 8) + R(-32, -68, 64, 56, WOOD, 3) + P('M-40 -66L0 -90L40 -66Z', ROOF, 3), i;
    var cols = ['#E5484D', '#3E8FD0', HONEY, GREEN];
    for (i = 0; i < 4; i++) o += R(-27 + (i % 2) * 29, -63 + Math.floor(i / 2) * 24, 25, 21, cols[i], 2.4) + R(-21 + (i % 2) * 29, -47 + Math.floor(i / 2) * 24, 13, 4, K.ink());
    o += H.face(-14, -55, 0.45) + C(16, -55, 5, W, 2) + C(-14, -30, 6, W, 2) + P('M10 -26q6 -10 14 0Z', W, 2);
    return G(x, y, s, o);
  }
  function bear(x, y, s) {
    var o = E(-12, -6, 14, 8, BEAR, 3) + E(20, -6, 14, 8, BEAR, 3) + E(2, -28, 28, 26, BEAR, 3) + C(-18, -74, 10, BEAR, 3) + C(20, -74, 10, BEAR, 3) +
      C(1, -56, 25, BEAR, 3) + H.eye(-8, -62, 6) + H.eye(11, -62, 6) + E(2, -47, 13, 10, SNOUT, 2.4) + E(2, -52, 5, 3.5, K.ink()) + P('M-2 -44q4 9 9 1Z', '#FF8E9E', 2);
    // the honey pot it is hugging, and the bee on its ear
    o += P('M-10 -30H24L22 -26C34 -16 30 -2 20 -2H-6C-16 -2 -20 -16 -8 -26Z', '#D97B45', 3) + P('M-9 -30q4 14 9 2q5 10 10 0q6 14 13 -2Z', HONEY, 2.4) +
      C(-13, -18, 7, BEAR, 3) + C(29, -18, 7, BEAR, 3) + G(30, -86, 0.34, bee());
    return G(x, y, s, o);
  }
  function potica(x, y, s) {
    return G(x, y, s, E(0, -4, 40, 7, W, 3) + P('M-32 -8C-36 -46 -20 -64 0 -64C20 -64 36 -46 32 -8Z', CAKE, 3) +
      L('M-20 -54q-6 8 -8 18M0 -60v10M20 -54q6 8 8 18', '#8A5328', 4) + H.face(0, -28, 1) + L('M-8 -74q-6 -8 2 -14M10 -74q-6 -8 2 -14', K.ink(), 2.6));
  }
  function boat(x, y, s) {
    return G(x, y, s, L('M-28 -20V-62M28 -20V-62', K.ink(), 4) + P('M-40 -60Q0 -92 40 -60Z', W, 3) + P('M-22 -66Q-12 -74 -8 -74L-12 -60H-26ZM8 -74Q14 -74 22 -66L26 -60H12Z', '#E5484D') +
      L('M-40 -60H40', K.ink(), 3) + P('M-50 -30Q0 -16 50 -30Q42 -4 24 -4H-24Q-42 -4 -50 -30Z', WOOD, 3) + H.face(0, -14, 0.7) +
      L('M-48 -2q12 -9 24 0t24 0t24 0t24 0', WATER, 5));
  }
  function bee() {
    var s = K.live('flap', E(-16, -28, 14, 22, W, 3) + E(8, -32, 13, 22, W, 3));
    s += P('M-38 2L-54 6L-38 14Z', K.ink(), 3) + E(-8, 8, 34, 27, HONEY, 3.5) +
      P('M-24 -15Q-14 8 -24 32L-13 35Q-3 8 -13 -18Z', K.ink()) + P('M-2 -19Q8 8 -2 35L9 33Q19 8 9 -17Z', K.ink());
    s += L('M24 -22q0 -20 -10 -24M38 -20q4 -18 16 -20', K.ink(), 3) + C(14, -46, 4, K.ink()) + C(54, -40, 4, K.ink()) +
      C(30, -2, 23, HONEY, 3.5) + H.face(31, -1, 1.05) + L('M-10 34v7M6 34v7', K.ink(), 4);
    return s;
  }

  return {
    id: 'slovenia', name: 'Slovenia', sky: '#A9DDF2', line: '#94CFE9', ground: '#A6D477', ground2: '#6DB25C', house: '#FFF9E8',
    accent: '#2F8F6B', accent2: '#7CCBA6', ink: INK, wallInk: INK, boardA: '#F4FBF6', boardB: '#E2F2E8',
    monument: castle, props: [hive, bear, potica, boat],
    sky2: function () {
      return H.sun(1090, 112, 40) + H.cloud(300, 140, 1.05) + H.cloud(880, 200, 0.8) +
        P('M120 640L360 360L430 440L560 270L650 390L710 340L960 640Z', '#8FA9C4', 3) +
        P('M510 334L560 270L609 334L584 322L562 346L540 322ZM330 395L360 360L394 399L372 390L354 406ZM684 372L710 340L742 381L722 372L706 386Z', W, 2.4) +
        P('M-20 640q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', WATER, 3) + L('M430 668h50M690 660h60M900 676h40', W, 4);
    },
    pet: { move: 'fly', draw: bee }
  };
});
