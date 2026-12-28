/* Albania: the white town of many windows on its hill, an olive tree, a golden pie, lemons, a tortoise on a skateboard, and a pelican for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2A3346', W = '#FFFFFF', WALL = '#FFF9EA', ROOF = '#C8684A', HILL = '#9DB865', STONE = '#D8C8A6', WOOD = '#8F6238',
    LEAF = '#6E9A45', OLIVE = '#4E5B2A', CRUST = '#E7A740', DOUGH = '#FFD679', LEMON = '#FFDA3A', SHELL = '#7E9A3E', SKIN = '#B9D27A',
    PEL = '#FFFDF8', BILL = '#F6A24A', BLUE = '#3E86C9';

  function house(x, y, w, h) {
    var o = R(x, y, w, h, WALL, 3), i, j, n = Math.floor((w - 8) / 20);
    for (j = 0; j < Math.floor((h - 8) / 26); j++) for (i = 0; i < n; i++) o += R(x + (w - n * 20 + 6) / 2 + i * 20, y + 8 + j * 26, 13, 18, '#6FA8D6', 2.4, 5);
    return o + P('M' + (x - 8) + ' ' + y + 'L' + (x + 14) + ' ' + (y - 20) + 'H' + (x + w - 14) + 'L' + (x + w + 8) + ' ' + y + 'Z', ROOF, 3);
  }
  function town(x, y, s) {
    var o = P('M-130 0C-100 -70 -64 -210 0 -214C64 -210 100 -70 130 0Z', HILL, 3);
    o += house(-48, -228, 96, 62) + house(-86, -150, 80, 60) + house(8, -154, 82, 62) + house(-116, -72, 76, 56) + house(-32, -76, 68, 58) + house(44, -70, 76, 56);
    return G(x, y, s, o + E(-116, -6, 22, 14, LEAF, 3) + E(116, -6, 24, 14, LEAF, 3) + E(0, -4, 30, 12, LEAF, 3));
  }
  function olive(x, y, s) {
    var o = P('M-12 0Q-2 -18 -9 -46H10Q2 -22 14 0Z', WOOD, 3), i, pts = [[-24, -70], [22, -74], [-6, -52], [14, -52], [-22, -50], [28, -56]];
    o += K.live('wag', E(-20, -64, 24, 20, LEAF, 3) + E(22, -66, 24, 20, LEAF, 3) + E(0, -84, 26, 20, LEAF, 3) + H.face(0, -72, 0.9));
    for (i = 0; i < pts.length; i++) o += E(pts[i][0], pts[i][1], 4, 5.5, OLIVE, 1.8);
    return G(x, y, s, o);
  }
  function byrek(x, y, s) {
    var o = E(0, -12, 46, 14, W, 3) + E(0, -30, 38, 22, CRUST, 3) + E(0, -34, 30, 16, DOUGH, 2.4);
    o += L('M-24 -34q4 -14 24 -13q22 1 21 12q-2 9 -18 9', CRUST, 4) + H.face(0, -28, 0.9) + L('M-10 -58q-7 -8 1 -16M12 -58q-7 -8 1 -16', K.ink(), 2.6);
    return G(x, y, s, o);
  }
  function lemons(x, y, s) {
    var o = E(-18, -40, 17, 13, LEMON, 2.8) + E(18, -40, 17, 13, LEMON, 2.8) + E(0, -55, 18, 14, LEMON, 2.8) + E(10, -71, 10, 5, LEAF, 2.4) + H.face(0, -55, 0.7);
    o += P('M-38 -36H38L28 0H-28Z', WOOD, 3) + L('M-34 -24H34M-31 -12H31M-16 -34l4 32M16 -34l-4 32', '#C99A5E', 3);
    return G(x, y, s, o);
  }
  // a tortoise that found a quicker way to travel
  function skater(x, y, s) {
    var o = L('M-42 -10Q0 -6 42 -10L50 -18', K.ink(), 9) + L('M-42 -10Q0 -6 42 -10L50 -18', '#E0473F', 4) + C(-26, -3, 6, LEMON, 2.4) + C(26, -3, 6, LEMON, 2.4);
    o += E(-20, -17, 8, 7, SKIN, 2.6) + E(16, -17, 8, 7, SKIN, 2.6) + P('M-36 -22C-36 -70 30 -70 30 -22Z', SHELL, 3) + L('M-20 -48L-8 -56L8 -54L18 -44M-8 -56l-2 30M8 -54l6 30', OLIVE, 3);
    o += C(40, -44, 18, SKIN, 3) + H.eye(34, -49, 6) + H.eye(47, -49, 6) + L('M34 -37q7 7 14 0', K.ink(), 2.4) + E(29, -40, 4, 3, '#FF8E9E');
    o += P('M24 -58Q40 -74 56 -58Z', BLUE, 3) + K.live('wag', L('M24 -58l-16 -6M26 -60l-12 -12', BLUE, 4)) + L('M-62 -40h16M-66 -26h18', K.ink(), 2.6);
    return G(x, y, s, o);
  }
  function pelican() {
    var s = L('M-20 30v14M2 30v14', BILL, 6) + L('M-28 45h12M-4 45h12', BILL, 4);
    s += K.live('wag', P('M-42 6L-64 -4L-58 12L-66 20L-40 24Z', PEL, 3.5)) + E(-12, 14, 36, 24, PEL, 3.5);
    s += P('M2 6Q-4 -20 10 -32L30 -22Q14 -6 26 14Z', PEL) + L('M2 4Q-4 -20 10 -32M30 -22Q16 -8 24 6', K.ink(), 3.5);
    s += K.live('flap', P('M-28 4Q-4 -4 8 18Q-8 32 -30 28L-22 22L-36 20L-28 14L-40 8Z', '#DCE3EA', 3));
    s += C(16, -32, 20, PEL, 3.5) + L('M6 -51q-6 -8 -14 -6M12 -53q0 -8 -6 -11', K.ink(), 3);
    s += P('M28 -30Q30 0 52 -6Q64 -10 70 -20Z', '#FFD36A', 3) + P('M28 -36L68 -24Q74 -20 68 -18L28 -26Z', BILL, 3);
    s += H.eye(10, -37, 6.5) + H.eye(25, -38, 6.5) + E(8, -23, 5, 3.5, '#FF8E9E');
    return G(-2, 4, 0.9, s);
  }

  return {
    id: 'albania', name: 'Albania', sky: '#9FD6F0', line: '#8AC9E8', ground: '#F2DFAE', ground2: '#A9BF66', house: '#FFF9EC',
    accent: '#C25A41', accent2: '#EDA28C', ink: INK, wallInk: INK, boardA: '#FFF9F2', boardB: '#F8EDE0',
    monument: town, props: [olive, byrek, lemons, skater],
    sky2: function () {
      function peak(x, w, h, col) {
        return P('M' + (x - w / 2) + ' 690L' + x + ' ' + (690 - h) + 'L' + (x + w / 2) + ' 690Z', col, 3) +
          P('M' + (x - w * 0.12) + ' ' + (690 - h * 0.76) + 'L' + x + ' ' + (690 - h) + 'L' + (x + w * 0.12) + ' ' + (690 - h * 0.76) + 'l-16 -8l-14 12l-18 -12Z', W, 2.6);
      }
      return H.sun(1090, 110, 42) + H.cloud(320, 130, 1.1) + H.cloud(830, 170, 0.8) + peak(250, 520, 230, '#8FB0C4') + peak(640, 560, 180, '#A6C2D2') +
        P('M-20 646q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', '#38AFC9', 3) + L('M400 672h50M690 664h60M900 678h40', W, 4);
    },
    pet: { move: 'fly', draw: pelican }
  };
});
