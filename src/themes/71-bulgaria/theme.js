/* Bulgaria: the red rocks of Belogradchik, a rose bush, a pot of yoghurt with a cat in it, a water fountain, baskets of peppers, and a bee for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#3B2338', W = '#FFFFFF', ROCK = '#D9825A', ROCK2 = '#B9623F', WALL = '#E8D3AC', ROSE = '#F0628E', ROSE2 = '#C93F6C',
    GREEN = '#4E9A5C', YEL = '#FFD83D', CLAY = '#C9774A', CAT = '#F5A64A', PINK = '#FF8E9E';

  function rocks(x, y, s) {
    var o = P('M-128 0C-126 -60 -112 -76 -114 -116C-120 -160 -74 -168 -76 -126C-78 -98 -60 -86 -62 -50L-54 0Z', ROCK, 3);
    o += P('M46 0L58 -70C46 -98 54 -128 68 -134C56 -170 112 -180 110 -140C108 -122 120 -110 116 -80L130 0Z', ROCK, 3);
    o += P('M-70 0C-60 -70 -46 -110 -44 -166C-72 -186 -52 -238 -16 -232C20 -242 46 -204 20 -176C18 -132 52 -90 60 0Z', ROCK, 3);
    o += L('M-112 -76q18 8 40 0M58 -74q28 10 56 -2M-40 -160q26 12 56 0M-52 -90q40 16 90 0', ROCK2, 4) + H.face(-14, -204, 1.5) + H.face(-94, -134, 0.9) + H.face(86, -146, 0.9);
    o += P('M-130 0V-42H-112V-32H-96V-42H-78V-32H-60V-42H-44V0Z', WALL, 3) + P('M38 0V-42H56V-32H72V-42H90V-32H108V-42H130V0Z', WALL, 3) + R(-44, -26, 82, 26, WALL, 3) + P('M-18 0v-12a14 14 0 0 1 28 0v12Z', ROCK2, 2.8);
    return G(x, y, s, o);
  }
  function bloom(x, y, r) {
    return C(x, y, r, ROSE, 3) + L('M' + (x - r * 0.55) + ' ' + y + 'a' + r * 0.55 + ' ' + r * 0.55 + ' 0 1 1 ' + r * 0.6 + ' ' + r * 0.55 + 'a' + r * 0.32 + ' ' + r * 0.32 + ' 0 1 1 ' + r * 0.1 + ' -' + r * 0.7, ROSE2, 2.8);
  }
  function roses(x, y, s) {
    return G(x, y, s, C(-20, -24, 22, GREEN, 3) + C(20, -24, 22, GREEN, 3) + C(0, -42, 26, GREEN, 3) + bloom(-24, -40, 13) + bloom(24, -36, 13) + bloom(2, -62, 16) + bloom(-4, -18, 12) + P('M-24 -10H24L18 0H-18Z', CLAY, 3));
  }
  // a cat that found the yoghurt
  function yoghurt(x, y, s) {
    var o = P('M-26 -52L-32 -86L-10 -68H10L32 -86L26 -52Z', CAT, 3) + C(0, -54, 25, CAT, 3) + H.eye(-9, -60, 6.5) + H.eye(10, -60, 6.5) + E(-17, -48, 4.5, 3, PINK) + E(18, -48, 4.5, 3, PINK) +
      E(0, -46, 12, 8, W, 2.6) + P('M-3 -52h6l-3 4Z', PINK, 1.8) + P('M-3 -41q3 9 8 0Z', PINK, 2) + L('M-14 -47l-16 -3M-14 -43l-15 3M14 -47l16 -3M14 -43l15 3', K.ink(), 2);
    o += P('M-34 -34H34C44 -14 34 0 22 0H-22C-34 0 -44 -14 -34 -34Z', CLAY, 3) + R(-38, -40, 76, 10, W, 3, 5) + P('M-22 -30v10a5 5 0 0 0 10 0v-10M16 -30v5a4 4 0 0 0 8 0v-5', W, 2.4) +
      E(-20, -40, 9, 7, CAT, 2.6) + E(20, -40, 9, 7, CAT, 2.6) + L('M-18 -10q6 -7 12 0t12 0t12 0', W, 3);
    return G(x, y, s, o);
  }
  function peppers(x, y, s) {
    function pep(dx, dy, col, rot) { return G(dx, dy, 1, P('M-13 -12C-20 6 -8 22 0 16C8 22 20 6 13 -12C6 -18 -6 -18 -13 -12Z', col, 3) + L('M0 -15q0 -9 7 -11', GREEN, 5), rot); }
    return G(x, y, s, pep(-22, -44, '#E5484D', -15) + pep(22, -44, '#F6962E', 15) + pep(0, -52, GREEN, 0) + pep(-4, -38, YEL, 8) + P('M-40 -36H40L30 0H-30Z', '#C98F5A', 3) + L('M-36 -24H36M-33 -12H33', '#9B643C', 3) + H.face(0, -17, 0.8));
  }
  function fountain(x, y, s) {
    var o = P('M-28 0V-70Q0 -94 28 -70V0Z', WALL, 3) + L('M-28 -58H28', ROCK2, 4) + C(0, -70, 7, ROSE, 2.4) + C(0, -40, 8, YEL, 2.6) + L('M0 -36q14 2 15 24', '#4FAFD0', 6) +
      R(-36, -16, 72, 16, '#B9B3AA', 3, 4) + E(0, -16, 32, 5, '#63C6DC', 2.4) + C(20, -22, 3, '#63C6DC', 1.6) + C(10, -24, 2.5, '#63C6DC', 1.6);
    return G(x, y, s, o);
  }
  function bee() {
    var s = K.live('flap', E(-20, -30, 15, 25, '#DDF3FB', 3) + E(8, -34, 15, 25, '#DDF3FB', 3));
    s += P('M-42 2L-60 8L-42 16Z', INK, 3) + E(-12, 8, 34, 27, YEL, 3.5) + L('M-30 -13q-9 22 0 43M-12 -18q-7 27 0 52', INK, 9);
    s += C(24, -2, 27, YEL, 3.5) + L('M18 -28q-4 -18 -16 -20M34 -27q4 -18 16 -18', K.ink(), 3.5) + C(2, -48, 5, INK) + C(50, -45, 5, INK);
    s += H.eye(15, -8, 8) + H.eye(35, -8, 8) + L('M19 8q7 8 14 0', INK, 3) + E(5, 6, 5, 4, PINK) + E(44, 5, 5, 4, PINK);
    s += L('M8 24Q20 38 40 30', GREEN, 4) + bloom(46, 28, 12);
    return s;
  }

  return {
    id: 'bulgaria', name: 'Bulgaria', sky: '#FBD9C4', line: '#F4C6AC', ground: '#DCE5A8', ground2: '#9DBB66', house: '#FFF7EA',
    accent: '#C94F78', accent2: '#5E9E6B', ink: INK, wallInk: INK, boardA: '#FFF5F6', boardB: '#FBE7EB',
    monument: rocks, props: [roses, yoghurt, peppers, fountain],
    sky2: function () {
      var o = H.sun(1090, 120, 42) + H.cloud(300, 120, 1.1) + H.cloud(780, 170, 0.8) + H.hill(200, 720, 620, 210, '#8DB57A') + H.hill(720, 720, 700, 150, '#A9C97A'), i;
      for (i = 0; i < 24; i++) o += C(20 + i * 51, 668 + (i % 3) * 14, 9, i % 2 ? ROSE : '#F99CB8', 2.4);
      return o;
    },
    pet: { move: 'fly', draw: function () { return G(0, 3, 0.94, bee()); } }
  };
});
