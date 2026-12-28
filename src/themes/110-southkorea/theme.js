/* South Korea: a palace gate with sweeping tiled roofs, a kimchi jar, gimbap, a persimmon tree, a tiger cub who tried a chili, and a magpie. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1F2D4F', W = '#FFFFFF', STONE = '#E4DDD0', TILE = '#51627E', JADE = '#2F9C85', RED = '#D8503F', GOLD = '#FFD04A',
    CLAY = '#9B5B3C', NORI = '#2F4A45', ORANGE = '#F99330', LEAF = '#5AA651', TIGER = '#F7A23B', CREAM = '#FFF0D2', PINK = '#FF8E9E', BLUE = '#3A6FD0';

  function roof(w, y, h) {
    return P('M' + (-w - 22) + ' ' + (y - 16) + 'Q' + (-w + 20) + ' ' + (y + 8) + ' 0 ' + y + 'Q' + (w - 20) + ' ' + (y + 8) + ' ' + (w + 22) + ' ' + (y - 16) +
      'Q' + (w - 24) + ' ' + (y - 14) + ' ' + (w * 0.6) + ' ' + (y - h) + 'H' + (-w * 0.6) + 'Q' + (-w + 24) + ' ' + (y - 14) + ' ' + (-w - 22) + ' ' + (y - 16) + 'Z', TILE, 3.5) +
      L('M' + (-w * 0.62) + ' ' + (y - h) + 'H' + (w * 0.62), W, 6);
  }
  function monument(x, y, s) {
    var o = R(-112, -92, 224, 92, STONE, 3.5) + P('M-34 0V-44Q-34 -74 0 -74Q34 -74 34 -44V0Z', '#6B4633', 3) + L('M0 -72V0', K.ink(), 3) + C(-9, -30, 4, GOLD, 2) + C(9, -30, 4, GOLD, 2) +
      L('M-108 -62h66M42 -62h66M-108 -32h66M42 -32h66M-76 -92v30M74 -62v30M-76 -32v30', K.ink(), 2.4) + H.face(-72, -46, 0.9) + H.face(72, -46, 0.9), i;
    o += R(-100, -142, 200, 50, RED, 3);
    for (i = 0; i < 6; i++) o += R(-86 + i * 32, -134, 14, 36, JADE, 2.4);
    o += roof(112, -136, 36) + R(-72, -200, 144, 28, JADE, 3) + L('M-60 -186h120', GOLD, 8) + roof(84, -196, 48);
    return G(x, y, s, o);
  }
  function jar(x, y, s) {
    return G(x, y, s, P('M-20 -66H20C46 -54 40 -14 22 0H-22C-40 -14 -46 -54 -20 -66Z', CLAY, 3) + E(0, -68, 28, 7, CLAY, 3) + P('M-18 -72Q0 -92 18 -72Z', CLAY, 3) + C(0, -84, 4.5, CLAY, 2.4) +
      L('M-28 -52Q-34 -40 -30 -28', '#C9855C', 5) + H.face(0, -36, 1.05));
  }
  function gimbap(x, y, s) {
    function roll(cx, cy) {
      return C(cx, cy, 24, NORI, 3) + C(cx, cy, 18, W) + C(cx - 6, cy - 7, 5, GOLD, 2) + C(cx + 7, cy - 6, 5, ORANGE, 2) + C(cx + 1, cy + 8, 6, LEAF, 2);
    }
    return G(x, y, s, E(0, -7, 46, 10, BLUE, 3) + roll(-20, -30) + roll(22, -30) + roll(2, -58) + H.face(2, -58, 0.55));
  }
  function persimmon(x, y, s) {
    var o = P('M-9 0Q-2 -24 -10 -44L0 -38L12 -52L8 -30Q4 -16 10 0Z', '#8A5A45', 3) + C(-22, -56, 21, LEAF, 3) + C(23, -58, 21, LEAF, 3) + C(0, -74, 24, LEAF, 3),
      a = [[-28, -50], [27, -52], [-6, -88], [14, -72]], i;
    for (i = 0; i < 4; i++) o += C(a[i][0], a[i][1], 9, ORANGE, 2.6) + L('M' + (a[i][0] - 5) + ' ' + (a[i][1] - 7) + 'h10', NORI, 3.5);
    return G(x, y, s, o + H.face(-6, -62, 0.75));
  }
  // a tiger cub who has just tasted a very hot chili
  function tiger(x, y, s) {
    return G(x, y, s, K.live('wag', L('M20 -12Q50 -6 42 -40', K.ink(), 14) + L('M20 -12Q50 -6 42 -40', TIGER, 8)) +
      E(0, -22, 25, 22, TIGER, 3) + E(0, -18, 13, 14, CREAM) + E(-14, -3, 11, 6, CREAM, 2.6) + E(14, -3, 11, 6, CREAM, 2.6) +
      C(-22, -76, 9, TIGER, 3) + C(22, -76, 9, TIGER, 3) + C(0, -56, 28, TIGER, 3) + L('M-7 -82v9M0 -84v13M7 -82v9M-27 -58h9M27 -58h-9', K.ink(), 4) +
      H.eye(-10, -62, 7.5) + H.eye(10, -62, 7.5) + E(-19, -48, 6, 4, RED) + E(19, -48, 6, 4, RED) + E(0, -43, 10, 9, '#7A2B35', 2.6) + E(0, -39, 6, 4, PINK) +
      P('M12 -20Q30 -8 46 -24Q32 -18 20 -30Z', RED, 2.6) + L('M14 -25l-4 -7', LEAF, 4) +
      C(-36, -46, 6, W, 2.4) + C(-46, -56, 8, W, 2.4) + C(36, -46, 6, W, 2.4) + C(46, -60, 8, W, 2.4));
  }
  function magpie() {
    var s = K.live('wag', P('M-22 10L-58 30L-52 38L-14 24Z', BLUE, 3.5));
    s += E(0, 6, 30, 26, INK, 3.5) + P('M-12 14Q4 2 22 12Q22 32 2 32Q-12 30 -12 14Z', W, 3);
    s += C(14, -20, 24, INK, 3.5) + H.eye(10, -24, 8) + H.eye(29, -24, 8) + P('M32 -16L56 -10L32 -4Z', GOLD, 3) + E(2, -12, 5, 3.5, PINK);
    s += L('M10 -44q-4 -10 -12 -10M14 -44q2 -10 10 -12', K.ink(), 4);
    s += K.live('flap', P('M-6 0C-30 -34 -52 -20 -52 0C-42 -4 -40 10 -30 8C-28 18 -18 16 -10 14Z', BLUE, 3.5) + L('M-40 -8Q-30 -14 -18 -6', W, 5));
    s += L('M-4 32v10M12 32v10', ORANGE, 4.5);
    return s;
  }

  return {
    id: 'southkorea', name: 'South Korea', sky: '#CDE9FB', line: '#B7DDF6', ground: '#E9D9B0', ground2: '#93BE6B', house: '#FFF8EA',
    accent: RED, accent2: JADE, ink: INK, wallInk: INK, boardA: '#F5FAFE', boardB: '#E6F0FA',
    monument: monument, props: [jar, tiger, gimbap, persimmon],
    sky2: function () {
      return H.sun(1090, 112, 42) + H.cloud(330, 140, 1.1) + H.cloud(850, 210, 0.9) + H.hill(380, 720, 520, 190, '#7FB39A') + H.hill(720, 720, 460, 130, '#A5CF8A') +
        H.hill(20, 720, 420, 150, '#A5CF8A');
    },
    pet: { move: 'fly', draw: magpie }
  };
});
