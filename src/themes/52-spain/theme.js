/* Spain: a castle with round towers, oranges, a fan, a guitar, a sunbathing orange, and a lynx kitten. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#4A1F35', W = '#FFFFFF', STONE = '#F6DCA4', STONE2 = '#D9B36C', ORANGE = '#F7932B', RED = '#DE4655', LEAF = '#4FA94D', ROOF = '#4F6FB8', WOOD = '#C98A4B', YEL = '#FFD83D', FUR = '#E7B368';

  function tower(x, w, h) {
    return R(x - w / 2, -h, w, h, STONE, 3.5) + R(x - w / 2 - 6, -h - 8, w + 12, 12, STONE2, 3, 3) + P('M' + (x - w / 2 - 4) + ' ' + (-h - 8) + 'Q' + (x - 6) + ' ' + (-h - 30) + ' ' + x + ' ' + (-h - 62) + 'Q' + (x + 6) + ' ' + (-h - 30) + ' ' + (x + w / 2 + 4) + ' ' + (-h - 8) + 'Z', ROOF, 3.5) +
      L('M' + x + ' ' + (-h - 60) + 'v-16', K.ink(), 3) + K.live('wag', P('M' + x + ' ' + (-h - 76) + 'l22 6l-22 7Z', RED, 2.4)) + P('M' + (x - 8) + ' ' + (-h + 44) + 'v-14q8 -12 16 0v14Z', ROOF, 2.6);
  }
  function castle(x, y, s) {
    var o = R(-96, -96, 192, 96, STONE2, 3.5), i;
    for (i = 0; i < 9; i++) o += R(-92 + i * 21, -110, 13, 16, STONE2, 3);
    return G(x, y, s, o + tower(0, 58, 180) + tower(-98, 48, 130) + tower(98, 48, 130) + P('M-26 0V-38Q0 -70 26 -38V0Z', WOOD, 3) + L('M0 -52V0', K.ink(), 2.4) + H.face(0, -122, 1.3));
  }
  function orange(x, y, r) { return C(x, y, r, ORANGE, 3) + E(x + 5, y - r, 8, 4, LEAF, 2.4); }
  function basket(x, y, s) {
    return G(x, y, s, orange(-18, -40, 17) + orange(18, -40, 17) + orange(0, -60, 18) + H.face(0, -58, 0.8) + P('M-38 -36H38L28 0H-28Z', WOOD, 3) + L('M-33 -24h66M-30 -12h60', K.ink(), 2.4));
  }
  function fan(x, y, s) {
    var d = 'M0 -12L-48 -46Q-38 -82 0 -86Q38 -82 48 -46Z';
    return G(x, y, s, P(d, RED, 3) + L('M0 -12L-34 -68M0 -12L-12 -83M0 -12L12 -83M0 -12L34 -68', K.ink(), 2) + C(-26, -55, 5, W) + C(0, -68, 5, W) + C(26, -55, 5, W) + C(0, -12, 7, YEL, 3) + L('M0 -6q-10 8 -2 6', K.ink(), 3));
  }
  function guitar(x, y, s) {
    return G(x, y, s, R(-6, -92, 12, 40, '#8A5A33', 3, 3) + R(-10, -100, 20, 14, '#8A5A33', 3, 4) + P('M0 -60C-24 -62 -22 -40 -14 -34C-34 -22 -30 0 0 0C30 0 34 -22 14 -34C22 -40 24 -62 0 -60Z', WOOD, 3) + C(0, -36, 7, K.ink()) + L('M-3 -90V-12M3 -90V-12', W, 1.4) + H.face(0, -18, 0.7));
  }
  // the joke: an orange on holiday, sunbathing with dark glasses
  function sunbather(x, y, s) {
    return G(x, y, s, P('M-44 0L-32 -16H44L34 0Z', '#3FB6C9', 3) + L('M-28 -8h62', W, 4) + C(-2, -36, 25, ORANGE, 3) + E(6, -62, 10, 5, LEAF, 2.4) + R(-22, -46, 18, 12, K.ink(), 2, 5) + R(2, -46, 18, 12, K.ink(), 2, 5) + L('M-4 -41h6', K.ink(), 3) + L('M-9 -26q8 8 17 0', K.ink(), 2.8) +
      L('M30 -16v-52', K.ink(), 3.5) + P('M8 -68Q30 -100 52 -68Z', RED, 3));
  }
  function lynx() {
    var s = L('M-30 14V38M-12 20V40M10 20V40M26 14V38', K.ink(), 14) + L('M-30 14V36M-12 20V38M10 20V38M26 14V36', FUR, 8);
    s += K.live('wag', L('M-36 2Q-52 -4 -50 -20', K.ink(), 12) + L('M-36 2Q-52 -4 -50 -20', FUR, 6) + C(-50, -21, 6, K.ink())) + E(-6, 10, 34, 22, FUR, 3.5) + C(-22, 4, 4, WOOD) + C(-8, 16, 4, WOOD) + C(-26, 17, 3, WOOD);
    s += P('M-4 -34L-6 -62L16 -44ZM26 -44L48 -62L46 -34Z', FUR, 3.5) + L('M-6 -62l-3 -9M48 -62l3 -9', K.ink(), 4) + P('M-10 -18L-16 6L2 0ZM52 -18L58 6L40 0Z', W, 3) + E(21, -20, 31, 27, FUR, 3.5);
    s += H.eye(10, -25, 8.5) + H.eye(33, -25, 8.5) + E(21, -6, 15, 10, W, 2.6) + P('M16 -12h10l-5 6Z', RED, 2.4) + L('M15 -2q6 5 12 0', K.ink(), 2.4) + E(-1, -9, 5, 3.5, '#FF8E9E') + E(44, -9, 5, 3.5, '#FF8E9E');
    return s + orange(46, 22, 12);
  }
  return {
    id: 'spain', name: 'Spain', sky: '#FFC9A3', line: '#F9B588', ground: '#F7E0A8', ground2: '#C9B45A', house: '#FFF6EA',
    accent: RED, accent2: ORANGE, ink: INK, wallInk: INK, boardA: '#FFF9F2', boardB: '#FDEDDD',
    monument: castle, props: [basket, fan, sunbather, guitar],
    sky2: function () {
      var s = H.sun(1080, 122, 50) + H.cloud(330, 150, 1) + H.cloud(840, 110, 0.8) + H.hill(450, 720, 500, 110, '#D7C266') + H.hill(820, 720, 480, 80, '#C9B45A'), i;
      for (i = 0; i < 5; i++) s += C(360 + i * 130, 650 - (i % 2) * 14, 26, LEAF, 3) + L('M' + (360 + i * 130) + ' ' + (676 - (i % 2) * 14) + 'v30', K.ink(), 6) + C(350 + i * 130, 646 - (i % 2) * 14, 6, ORANGE, 2) + C(372 + i * 130, 658 - (i % 2) * 14, 6, ORANGE, 2);
      return s;
    },
    pet: { move: 'hop', draw: lynx }
  };
});
