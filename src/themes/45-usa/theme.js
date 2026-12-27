/* United States: the Statue of Liberty, a doughnut with legs, a taxi and a squirrel on a skateboard. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2A2140', W = '#FFFFFF', COPPER = '#72C4A8', COPPER2 = '#54A88C', STONE = '#E5CFA8', STONE2 = '#C6A878', YEL = '#FFCF2E', RED = '#E5483C', BLUE = '#3C6FD0', FUR = '#B96F3E', CREAM = '#FFE3BC';
  function monument(x, y, s) {
    var o = R(-70, -30, 140, 30, STONE2, 3) + R(-50, -84, 100, 54, STONE, 3) + R(-62, -94, 124, 12, STONE2, 3) + L('M-24 -72v30M0 -72v30M24 -72v30', K.ink(), 3), i, a;
    o += L('M20 -168L52 -228', K.ink(), 20) + L('M20 -168L52 -228', COPPER, 14);
    o += P('M-40 -94Q-30 -140 -22 -176Q0 -190 24 -176Q32 -140 40 -94Z', COPPER, 3.5) + L('M-20 -100l14 -68M4 -96l8 -74M26 -100l-4 -48', COPPER2, 4);
    o += R(-44, -156, 28, 38, COPPER2, 3, 4) + E(-18, -138, 9, 7, COPPER, 2.4);
    for (i = 0; i < 7; i++) { a = Math.PI * (1.08 + i * 0.14); o += P('M' + Math.round(Math.cos(a - 0.09) * 20) + ' ' + Math.round(-203 + Math.sin(a - 0.09) * 20) + 'L' + Math.round(Math.cos(a) * 46) + ' ' + Math.round(-203 + Math.sin(a) * 40) + 'L' + Math.round(Math.cos(a + 0.09) * 20) + ' ' + Math.round(-203 + Math.sin(a + 0.09) * 20) + 'Z', COPPER, 2.6); }
    o += C(0, -198, 22, COPPER, 3.5) + H.face(0, -198, 0.85) + L('M-19 -212Q0 -226 19 -212', K.ink(), 8) + L('M-19 -212Q0 -226 19 -212', COPPER2, 4);
    o += R(46, -238, 20, 12, STONE, 3) + K.live('flap', P('M50 -238Q38 -262 58 -276Q56 -262 66 -262Q74 -246 62 -238Z', YEL, 3));
    return G(x, y, s * 0.94, o);
  }
  function doughnut(x, y, s) {
    return G(x, y, s, L('M-10 -20L-14 -2h-9M10 -20L14 -2h9', K.ink(), 5) + C(0, -48, 34, '#E3A35B', 3) + P('M-30 -50C-30 -90 30 -90 30 -50Q24 -38 16 -48Q8 -36 0 -46Q-10 -34 -18 -46Q-26 -40 -30 -50Z', '#F78FC4', 3) +
      L('M-20 -62l6 -4M-4 -76l7 1M16 -68l5 5M6 -58l6 -3', W, 4) + E(0, -30, 9, 6, '#FFD3B0', 2.6) + H.face(0, -51, 0.9));
  }
  function wheel(x) { return K.live('spin', C(x, -11, 11, K.ink()) + C(x, -11, 4.5, W) + L('M' + (x - 8) + ' -11h16', W, 1.6)); }
  function taxi(x, y, s) {
    var o = P('M-46 -12V-36Q-42 -40 -28 -42L-18 -64H20L32 -42Q48 -40 48 -30V-12Z', YEL, 3) + R(-8, -74, 18, 10, W, 3, 3) + P('M-16 -58H-2V-42H-24ZM4 -58H18L26 -42H4Z', '#D9F1FB', 2.4), i;
    for (i = 0; i < 9; i++) o += R(-41 + i * 9, -30 + (i % 2) * 4, 9, 4, K.ink());
    return G(x, y, s, o + H.eye(34, -30, 5) + L('M36 -19q6 4 10 -2', K.ink(), 2.4) + wheel(-26) + wheel(26));
  }
  function squirrelBody() {
    return K.live('wag', P('M-14 12C-58 18 -66 -28 -44 -46C-24 -62 -6 -42 -20 -34C-36 -34 -34 -10 -10 -8Z', FUR, 3.5) + L('M-22 2C-46 -2 -50 -30 -36 -42', '#E2A266', 6)) +
      E(2, 6, 20, 23, FUR, 3.5) + E(8, 10, 11, 16, CREAM) + P('M0 -38L-2 -58L14 -44ZM30 -38L38 -56L20 -46Z', FUR, 3.5) + E(17, -24, 24, 22, FUR, 3.5) + E(24, -14, 15, 11, CREAM) +
      H.eye(11, -29, 7.5) + H.eye(31, -29, 7.5) + C(27, -18, 4, K.ink()) + R(22, -12, 8, 7, W, 2) + E(3, -17, 5, 3.5, '#FF8E9E') +
      // hot dog
      R(12, 1, 38, 13, '#E6A24A', 3, 6) + R(9, -2, 44, 8, '#D8553F', 3, 4) + L('M14 2l6 -2l6 3l6 -3l6 3l6 -3', YEL, 2.6) + E(16, 12, 6, 5, FUR, 2.6) + E(42, 12, 6, 5, FUR, 2.6);
  }
  function squirrel(x, y, s) { return G(x, y, s, G(0, -30, 1, squirrelBody())); }
  function hydrant(x, y, s) {
    return G(x, y, s, R(-26, -8, 52, 8, RED, 3, 3) + R(-19, -54, 38, 46, RED, 3) + R(-34, -40, 16, 17, RED, 3, 4) + R(18, -40, 16, 17, RED, 3, 4) + P('M-23 -54C-23 -82 23 -82 23 -54Z', RED, 3) + R(-7, -84, 14, 10, RED, 3, 3) + L('M-19 -54h38', W, 4) + H.face(0, -34, 0.85));
  }
  function skater() {
    var s = G(0, -2, 1, squirrelBody()) + L('M-4 27v6M14 27v6', K.ink(), 8);
    s += P('M-48 28Q-44 40 -34 39H36Q48 40 52 28L42 32H-38Z', BLUE, 3);
    s += K.live('spin', C(-28, 45, 7, YEL, 3) + L('M-33 45h10', K.ink(), 2)) + K.live('spin', C(28, 45, 7, YEL, 3) + L('M23 45h10', K.ink(), 2));
    return s;
  }
  return {
    id: 'usa', name: 'United States', sky: '#FFCBA8', line: '#F9BB94', ground: '#B9C0CC', ground2: '#99A2B2', house: '#FFF5EA',
    accent: BLUE, accent2: RED, ink: INK, wallInk: INK, boardA: '#FFF8F3', boardB: '#FBEBE0',
    monument: monument, props: [doughnut, taxi, squirrel, hydrant],
    sky2: function () {
      var s = H.sun(1090, 120, 42) + H.cloud(330, 140, 1.1) + H.cloud(860, 220, 0.9), i, x, h, c = ['#C98BB0', '#A88BC4', '#8FA3CF'];
      for (i = 0; i < 9; i++) { x = 340 + i * 62; h = 70 + (i * 47) % 90; s += R(x, 700 - h, 54, h + 10, c[i % 3], 3, 3) + L('M' + (x + 14) + ' ' + (716 - h) + 'h6M' + (x + 34) + ' ' + (716 - h) + 'h6M' + (x + 14) + ' ' + (740 - h) + 'h6M' + (x + 34) + ' ' + (740 - h) + 'h6', '#FFE9A8', 7); }
      return s;
    },
    pet: { move: 'drive', draw: skater }
  };
});
