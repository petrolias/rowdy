/* Czechia: an old town tower with its star clock, a puppet tangled in its strings, sugar rolls, a linden tree,
   a sparkling glass vase and a hedgehog with plums for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2B2350', W = '#FFFFFF', STONE = '#EBCB96', STONE2 = '#C9A06B', ROOF = '#4A5A8C', GOLD = '#FFD83D', BLUE = '#3F77C9',
    RED = '#DE5049', WOOD = '#B9783F', GREEN = '#67A74C', PLUM = '#7C55B0', SPIKE = '#8A5A3B', CREAM = '#FFE7C0', PINK = '#FF8E9E';

  function clocktower(x, y, s) {
    var o = '', i, a;
    function side(cx) {
      return R(cx - 28, -116, 56, 116, '#F6B98A', 3) + P('M' + (cx - 34) + ' -114L' + cx + ' -164L' + (cx + 34) + ' -114Z', RED, 3) +
        R(cx - 15, -100, 12, 20, W, 2.2, 6) + R(cx + 4, -100, 12, 20, W, 2.2, 6) + R(cx - 15, -62, 12, 20, W, 2.2, 6) + R(cx + 4, -62, 12, 20, W, 2.2, 6);
    }
    o += side(-92) + side(92) + R(-56, -186, 112, 186, STONE, 3) + R(-62, -196, 124, 14, STONE2, 3, 3);
    o += P('M-58 -196L0 -258L58 -196Z', ROOF, 3) + P('M-66 -196L-52 -232L-38 -196ZM38 -196L52 -232L66 -196Z', ROOF, 2.6) + L('M0 -258v-6', K.ink(), 3) + C(0, -262, 5, GOLD, 2.2);
    o += C(0, -130, 43, GOLD, 3) + C(0, -130, 34, BLUE, 2.6) + P('M-30 -114Q0 -150 30 -114Q0 -86 -30 -114Z', '#F2A14A', 2.2) + C(6, -138, 15, 'none', 3);
    for (i = 0; i < 12; i++) { a = i * Math.PI / 6; o += C(Math.round(Math.cos(a) * 38.5 * 10) / 10, Math.round((-130 + Math.sin(a) * 38.5) * 10) / 10, 2, K.ink()); }
    o += L('M0 -130L-20 -148M0 -130L16 -112', K.ink(), 4) + C(0, -130, 5, GOLD, 2.4) + C(-20, -148, 6, GOLD, 2.2) + K.star(16, -112, 7, W);
    o += C(0, -58, 24, CREAM, 3) + H.face(0, -58, 0.9) + P('M-18 0V-16Q0 -38 18 -16V0Z', WOOD, 3) + R(-30, -188, 18, 10, BLUE, 2.2, 4) + R(12, -188, 18, 10, BLUE, 2.2, 4);
    return G(x, y, s * 0.95, o);
  }
  // a puppet that danced a bit too much and tied itself up
  function puppet(x, y, s) {
    return G(x, y, s, R(-34, -104, 68, 8, WOOD, 2.6, 3) + L('M-30 -98L18 -20M30 -98L-20 -40M0 -98V-78M-18 -98Q30 -60 -10 -34Q-30 -20 16 -30', K.ink(), 1.8) +
      L('M-8 -24L-20 -4M8 -24L26 -14', K.ink(), 9) + L('M-8 -24L-20 -4M8 -24L26 -14', BLUE, 4) + L('M-10 -42L-30 -36M10 -42L26 -56', K.ink(), 9) + L('M-10 -42L-30 -36M10 -42L26 -56', CREAM, 4) +
      P('M-13 -48H13L18 -20H-18Z', RED, 3) + C(0, -38, 2.6, GOLD) + C(0, -28, 2.6, GOLD) + C(0, -63, 17, CREAM, 3) + H.face(0, -62, 0.7) + P('M-16 -73Q2 -100 18 -74Z', GREEN, 2.8) + C(4, -90, 4, GOLD, 2));
  }
  function rolls(x, y, s) {
    function roll(cx, h) {
      return R(cx - 17, -h - 4, 34, h, WOOD, 3, 8) + L('M' + (cx - 16) + ' ' + (-h + 14) + 'l32 -10M' + (cx - 16) + ' ' + (-h + 30) + 'l32 -10M' + (cx - 16) + ' ' + (-h + 46) + 'l32 -10', CREAM, 4) +
        E(cx, -h - 3, 17, 7, '#D99A55', 2.6) + E(cx, -h - 3, 8, 3, K.ink());
    }
    return G(x, y, s, roll(-22, 56) + roll(20, 70) + H.face(20, -38, 0.7) + E(0, -5, 46, 7, W, 3) + K.live('bob', L('M-22 -70q-7 -8 0 -15', K.ink(), 3)));
  }
  function linden(x, y, s) {
    var leaf = 'M0 -30C-24 -40 -48 -56 -40 -76C-34 -92 -14 -96 0 -84C14 -96 34 -92 40 -76C48 -56 24 -40 0 -30Z';
    return G(x, y, s, P('M-8 0L-4 -40H4L8 0Z', WOOD, 3) + K.live('wag', P(leaf, GREEN, 3) + H.face(0, -62, 0.85) + C(-24, -52, 4, GOLD, 2) + C(26, -56, 4, GOLD, 2) + C(16, -82, 4, GOLD, 2)));
  }
  function vase(x, y, s) {
    return G(x, y, s, P('M-16 0H16L10 -14C34 -26 34 -54 18 -66L24 -84H-24L-18 -66C-34 -54 -34 -26 -10 -14Z', '#9FDCEB', 3) +
      L('M-22 -42L-11 -54L0 -42L11 -54L22 -42M-22 -42L-11 -30L0 -42L11 -30L22 -42', W, 2.6) + L('M-18 -66H18', K.ink(), 2.6) +
      K.star(30, -82, 9, W) + K.star(-32, -66, 6, W));
  }
  function hedgehog() {
    var spikes = 'M-56 30', i, a;
    for (i = 0; i <= 10; i++) {
      a = Math.PI + i * Math.PI * 0.92 / 10;
      spikes += 'L' + Math.round(-6 + Math.cos(a - 0.14) * 50) + ' ' + Math.round(26 + Math.sin(a - 0.14) * 50) + 'L' + Math.round(-6 + Math.cos(a) * 62) + ' ' + Math.round(26 + Math.sin(a) * 60);
    }
    var s = P(spikes + 'L44 8Q40 42 0 42Q-40 44 -56 30Z', SPIKE, 3.5);
    s += L('M-30 -6l-4 -10M-10 -14l-1 -11M-38 14l-8 -7M-14 8l-4 -9', K.ink(), 2.6);
    s += E(-24, 44, 11, 7, CREAM, 3) + E(20, 44, 11, 7, CREAM, 3);
    s += P('M6 -10Q34 -22 46 2L66 16Q50 40 20 40Q-2 30 6 -10Z', CREAM, 3.5) + C(12, -10, 9, CREAM, 3) + C(65, 16, 6, K.ink());
    s += H.eye(20, 4, 7) + H.eye(38, 4, 7) + L('M30 24q9 7 18 0', K.ink(), 2.6) + E(17, 20, 5, 3.5, PINK) + E(52, 8, 4, 3, PINK);
    s += K.live('bob', E(-24, -35, 13, 14, PLUM, 3) + L('M-24 -48q2 -7 9 -9', K.ink(), 3) + E(-12, -52, 8, 4, GREEN, 2.4) + C(-29, -40, 3, W));
    return s;
  }

  return {
    id: 'czechia', name: 'Czechia', sky: '#C9D6FB', line: '#B7C7F4', ground: '#E9D6B4', ground2: '#9DBE68', house: '#FFF2DC',
    accent: '#3F6FBF', accent2: '#E8906A', ink: INK, wallInk: INK, boardA: '#F5F6FD', boardB: '#E7EAF8',
    monument: clocktower, props: [puppet, rolls, linden, vase],
    sky2: function () {
      var i, arches = '';
      for (i = 0; i < 9; i++) arches += P('M' + (320 + i * 70) + ' 710V690Q' + (355 + i * 70) + ' 640 ' + (390 + i * 70) + ' 690V710Z', '#4FB4DE', 3);
      return H.sun(1090, 110, 42) + H.cloud(340, 130, 1.1) + H.cloud(830, 190, 0.8) + H.hill(150, 710, 440, 170, '#86BD66') + H.hill(960, 710, 420, 130, '#86BD66') +
        R(300, 632, 660, 78, STONE, 3) + arches + R(294, 622, 672, 14, STONE2, 3, 4);
    },
    pet: { move: 'hop', draw: function () { return G(-4, 2, 0.92, hedgehog()); } }
  };
});
