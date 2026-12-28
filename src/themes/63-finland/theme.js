/* Finland: an old castle on a lake rock, a sauna, blueberries, a rye pie, a bear in a tub, and a flying squirrel for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#14304A', W = '#FFFFFF', STONE = '#CBBFB2', STONE2 = '#A99B8E', ROOF = '#7A4A3A', LOG = '#B97F45', PINE = '#2F7A5E',
    BERRY = '#4B5FB5', RYE = '#B9772F', RICE = '#FFF0C9', BEAR = '#A5683C', SQ = '#B8AFA6', CREAM = '#FFEFD6', LAKE = '#3E9FD0';

  function pine(x, y, s) {
    return G(x, y, s, R(-6, -16, 12, 16, '#8A5A33', 3) + P('M-30 -14L0 -56L30 -14Z', PINE, 3) + P('M-25 -40L0 -80L25 -40Z', PINE, 3) + P('M-18 -66L0 -98L18 -66Z', PINE, 3));
  }
  function tower(x, w, h) {
    var m = x + w / 2;
    return R(x, -h, w, h - 24, STONE, 3) + P('M' + (x - 7) + ' ' + -h + 'L' + m + ' ' + (-h - 54) + 'L' + (x + w + 7) + ' ' + -h + 'Z', ROOF, 3) +
      R(m - 7, -h + 18, 14, 20, K.ink(), 2, 7) + R(m - 7, -h + 56, 14, 20, K.ink(), 2, 7) + L('M' + (x + 8) + ' -60h14M' + (x + w - 24) + ' ' + (-h + 46) + 'h14', STONE2, 4);
  }
  function castle(x, y, s) {
    var o = P('M-134 0Q-126 -34 -92 -34Q-40 -48 20 -36Q100 -44 136 0Z', '#8F9AA3', 3), i;
    o += R(-90, -112, 180, 80, STONE, 3);
    for (i = -90; i < 90; i += 28) o += R(i, -126, 18, 16, STONE, 3);
    o += tower(-112, 56, 170) + tower(-26, 54, 196) + tower(60, 52, 154);
    o += P('M-46 -34v-28q16 -22 32 0v28Z', ROOF, 3) + L('M28 -90h18M36 -66h14M-52 -92h16', STONE2, 4);
    return G(x, y, s, o + pine(-122, -8, 0.6) + pine(122, -6, 0.55));
  }
  function sauna(x, y, s) {
    var o = R(-34, -50, 68, 50, LOG, 3), i;
    for (i = 1; i < 4; i++) o += L('M-32 ' + (-i * 12) + 'H32', '#8A5A33', 2.4);
    o += R(14, -86, 12, 26, STONE2, 3) + P('M-44 -46L0 -82L44 -46Z', ROOF, 3) + R(-11, -36, 22, 36, '#8A5A33', 3) + C(0, -24, 6, '#FFD83D', 2.4);
    return G(x, y, s, o + K.live('wag', C(22, -96, 8, W, 2.4) + C(30, -108, 10, W, 2.4)));
  }
  function berries(x, y, s) {
    var o = L('M-28 -36Q0 -80 28 -36', K.ink(), 5), pts = [[-20, -42], [-6, -48], [9, -45], [22, -40], [-12, -36], [4, -36], [-1, -58]], i;
    for (i = 0; i < pts.length; i++) o += C(pts[i][0], pts[i][1], 10, BERRY, 3) + C(pts[i][0] - 3, pts[i][1] - 3, 2.4, W);
    o += P('M-34 -34H34L26 0H-26Z', LOG, 3) + L('M-30 -22H30', '#8A5A33', 3) + H.face(0, -14, 0.65);
    return G(x, y, s, o);
  }
  // a rye pie filled with rice
  function pie(x, y, s) {
    return G(x, y, s, P('M-44 -26Q-30 -62 0 -62Q30 -62 44 -26Q30 4 0 4Q-30 4 -44 -26Z', RYE, 3) + E(0, -29, 29, 21, RICE, 3) +
      L('M-37 -38l9 7M-24 -51l6 10M0 -57v10M24 -51l-6 10M37 -38l-9 7M-30 -10l8 -5M30 -10l-8 -5M0 -2v-7', K.ink(), 2.4) + H.face(0, -29, 0.8));
  }
  function tub(x, y, s) {
    return G(x, y, s, G(-9, 0, 0.94, C(-16, -68, 8, BEAR, 3) + C(16, -68, 8, BEAR, 3) + C(0, -52, 22, BEAR, 3) + E(0, -44, 11, 8, CREAM, 2.4) + E(0, -47, 4.5, 3.5, K.ink()) +
      L('M-12 -58q5 -5 9 0M4 -58q5 -5 9 0M-5 -40q5 4 10 0', K.ink(), 2.4) + E(-15, -47, 4, 3, '#FF8E9E') + E(15, -47, 4, 3, '#FF8E9E') +
      P('M-16 -68Q0 -90 16 -68Q0 -76 -16 -68Z', W, 3) + P('M-36 -36H36L30 0H-30Z', LOG, 3) + L('M-34 -26H34M-32 -8H32', ROOF, 5) +
      C(-30, -38, 8, W, 2.4) + C(-17, -34, 9, W, 2.4) + C(22, -36, 9, W, 2.4) + C(33, -39, 6, W, 2.4) +
      E(40, -56, 11, 8, '#FFD83D', 2.6) + C(46, -66, 6, '#FFD83D', 2.6) + P('M50 -67l7 2l-7 3Z', '#F6962E', 2)));
  }
  function squirrel() {
    var s = K.live('wag', P('M-24 16Q-66 24 -62 -16Q-58 -44 -34 -36Q-46 -20 -36 -8Q-28 2 -14 4Z', '#8F867E', 3.5));
    s += K.live('flap', P('M-46 -6L-12 -4L20 -4L56 -8Q44 14 52 36L20 28L-10 28L-44 38Q-34 16 -46 -6Z', SQ, 3.5));
    s += E(4, 16, 22, 24, SQ, 3.5) + E(5, 22, 13, 15, CREAM, 2.6);
    s += P('M-12 -38L-12 -56L4 -46ZM22 -46L38 -54L36 -36Z', SQ, 3) + E(13, -24, 28, 23, SQ, 3.5) + E(14, -15, 18, 12, CREAM, 2.4);
    s += C(2, -28, 10, W, 2.6) + C(26, -28, 10, W, 2.6) + C(4, -27, 6.5, K.ink()) + C(28, -27, 6.5, K.ink()) + C(6, -30, 2.4, W) + C(30, -30, 2.4, W);
    s += E(16, -16, 5, 3.5, '#FF8E9E', 2) + L('M9 -9q7 5 14 0', K.ink(), 2.4) + E(-8, -16, 5, 3.5, '#FF8E9E') + E(36, -16, 4, 3.5, '#FF8E9E');
    s += C(-46, -6, 6, CREAM, 2.6) + C(56, -8, 6, CREAM, 2.6) + C(-42, 38, 6, CREAM, 2.6) + C(52, 36, 6, CREAM, 2.6);
    return s;
  }

  return {
    id: 'finland', name: 'Finland', sky: '#B9DDF5', line: '#A3CEEC', ground: '#C9DFA0', ground2: '#83B37A', house: '#FFF8E6',
    accent: '#1E5FA8', accent2: '#6FA8DC', ink: INK, wallInk: INK, boardA: '#F4F9FD', boardB: '#E3EEF8',
    monument: castle, props: [sauna, berries, pie, tub],
    sky2: function () {
      var i, o = H.sun(1085, 112, 40) + H.cloud(310, 130, 1) + H.cloud(820, 170, 0.85);
      for (i = 0; i < 16; i++) o += pine(i * 82, 640 + (i % 3) * 8, 0.9 + (i % 4) * 0.18);
      return o + P('M-20 646q40 -14 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', LAKE, 3) + L('M420 672h50M700 664h60M900 680h40', W, 4);
    },
    pet: { move: 'fly', draw: squirrel }
  };
});
