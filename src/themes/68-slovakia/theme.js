/* Slovakia: the white castle with four towers, a painted wooden cottage, dumplings with sheep cheese, a spruce,
   a sheep playing the long shepherd flute and a mountain chamois for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1E2E4A', W = '#FFFFFF', WALL = '#FFF7E6', ROOF = '#D8604A', ROCK = '#8D9BB5', GREEN = '#4F9A5B', HILL = '#86BC60',
    LOG = '#8A5A3B', WOOD = '#C98A4B', GOLD = '#FFD83D', DOUGH = '#FFE7A8', FUR = '#B9794A', CREAM = '#FFE9C4', FACE = '#5A4152', PINK = '#FF8E9E';

  function castle(x, y, s) {
    var o = P('M-134 0C-110 -80 -60 -92 0 -92C70 -92 112 -70 134 0Z', HILL, 3), i;
    function tower(cx, h) {
      return R(cx - 19, -h, 38, h - 70, WALL, 3) + P('M' + (cx - 25) + ' ' + (-h + 2) + 'L' + cx + ' ' + (-h - 42) + 'L' + (cx + 25) + ' ' + (-h + 2) + 'Z', ROOF, 3) +
        C(cx, -h - 44, 4, GOLD, 2) + R(cx - 6, -h + 14, 12, 18, ROCK, 2.2, 6);
    }
    o += tower(-58, 196) + tower(58, 196) + R(-84, -158, 168, 88, WALL, 3) + P('M-90 -156L-70 -184H70L90 -156Z', ROOF, 3) + tower(-92, 180) + tower(92, 180);
    for (i = 0; i < 5; i++) o += R(-62 + i * 28, -142, 12, 20, ROCK, 2.2, 6);
    o += P('M-17 -70V-90Q0 -114 17 -90V-70Z', WOOD, 3) + H.face(0, -168, 0.7);
    o += L('M0 -70Q-30 -44 -4 -28Q26 -14 8 0', CREAM, 12) + E(-80, -34, 22, 15, GREEN, 3) + E(84, -30, 24, 16, GREEN, 3);
    return G(x, y, s, o);
  }
  // dark logs with white painted patterns
  function cottage(x, y, s) {
    return G(x, y, s, R(-38, -52, 76, 52, LOG, 3) + L('M-36 -40h72M-36 -13h72', K.ink(), 2) + P('M-48 -48L0 -92L48 -48Z', LOG, 3) +
      L('M-36 -52l6 -7l6 7l6 -7l6 7l6 -7l6 7l6 -7l6 7l6 -7l6 7l6 -7l6 7', W, 2.6) + C(0, -68, 7, W, 2.2) + C(0, -68, 2.5, ROOF) +
      R(-29, -37, 20, 20, '#8FD0F4', 2.4, 2) + L('M-19 -37v20M-29 -27h20', W, 2.4) +
      L('M-32 -41h26M-32 -13h26', W, 3) + P('M8 0V-36H30V0Z', WOOD, 3) + C(25, -17, 2.6, K.ink()) + L('M10 -41h18', W, 3));
  }
  function dumplings(x, y, s) {
    var o = '';
    [[-24, -40], [-6, -46], [14, -42], [27, -34], [-14, -33], [6, -32]].forEach(function (p) { o += E(p[0], p[1], 12, 10, DOUGH, 2.6); });
    return G(x, y, s, o + E(-8, -50, 7, 4, W, 2) + E(16, -48, 6, 4, W, 2) + C(2, -54, 3, ROOF) + C(-20, -48, 3, ROOF) +
      P('M-44 -32H44Q40 0 16 0H-16Q-40 0 -44 -32Z', '#4C86C9', 3) + H.face(0, -18, 0.85) + L('M30 -40L48 -74', K.ink(), 6) + L('M30 -40L48 -74', WOOD, 2.6) +
      K.live('bob', L('M-10 -62q-7 -8 0 -15M10 -64q7 -8 0 -15', K.ink(), 3)));
  }
  function spruce(x, y, s) {
    function tier(w, b, t) { return P('M' + (-w) + ' ' + b + 'L0 ' + t + 'L' + w + ' ' + b + 'Z', GREEN, 3); }
    return G(x, y, s, R(-7, -14, 14, 14, LOG, 3) + K.live('wag', tier(34, -12, -52) + tier(28, -34, -72) + tier(21, -56, -94)) + H.face(0, -30, 0.7));
  }
  // a sheep with a shepherd flute much longer than itself
  function sheep(x, y, s) {
    var wool = '';
    [[-26, -30], [-12, -42], [8, -40], [16, -26], [-2, -20], [-20, -18]].forEach(function (p) { wool += C(p[0], p[1], 15, W, 3); });
    return G(x - 10 * s, y, s, L('M-20 -18V-3M-6 -16V-3M10 -16V-3', K.ink(), 8) + wool + E(-6, -30, 18, 13, W) +
      E(2, -62, 8, 5, FACE, 2.4) + E(32, -62, 8, 5, FACE, 2.4) + E(17, -60, 14, 17, FACE, 3) + C(11, -77, 8, W, 2.6) + C(22, -77, 8, W, 2.6) +
      H.eye(11, -63, 5) + H.eye(24, -63, 5) + E(8, -53, 3.5, 2.5, PINK) + E(27, -53, 3.5, 2.5, PINK) +
      L('M19 -50L44 0', K.ink(), 11) + L('M19 -50L44 0', WOOD, 6) + C(27, -33, 1.8, K.ink()) + C(32, -23, 1.8, K.ink()) + C(14, -30, 6, FACE, 2.6) +
      K.live('bob', E(46, -62, 5, 4, K.ink()) + L('M51 -62v-18l8 5', K.ink(), 2.6) + E(50, -34, 4, 3, K.ink()) + L('M54 -34v-13', K.ink(), 2.4)));
  }
  function chamois() {
    var s = K.live('wag', P('M-38 4L-52 -8L-44 16Z', FACE, 3));
    s += L('M-30 18L-36 48M-16 22V48M14 22V48M26 18L32 48', K.ink(), 11) + L('M-30 18L-35 45M-16 22V45M14 22V45M26 18L31 45', FUR, 5);
    s += E(-6, 12, 37, 22, FUR, 3.5) + E(-8, 22, 23, 9, CREAM, 2.4) + P('M14 6L20 -22L40 -18L34 16Z', FUR, 3);
    // little hooked horns
    s += L('M22 -34Q18 -56 32 -53M38 -36Q40 -58 54 -52', K.ink(), 9) + L('M22 -34Q18 -56 32 -53M38 -36Q40 -58 54 -52', '#7C6A70', 4);
    s += P('M16 -30L-4 -38L12 -14Z', FUR, 3) + P('M46 -30L66 -36L50 -14Z', FUR, 3) + E(31, -20, 22, 21, CREAM, 3.5);
    s += P('M13 -28Q20 -30 26 -18L27 -6Q14 -10 13 -28ZM49 -28Q42 -30 37 -18L36 -6Q49 -10 49 -28Z', FACE, 2);
    s += H.eye(22, -23, 7) + H.eye(40, -23, 7) + E(31, -9, 6, 4, K.ink()) + L('M24 -3q7 6 14 0', K.ink(), 2.6) + E(13, -9, 4.5, 3, PINK) + E(50, -9, 4.5, 3, PINK);
    return s;
  }

  return {
    id: 'slovakia', name: 'Slovakia', sky: '#A9DDF0', line: '#94D0E8', ground: '#C9E08F', ground2: '#93BE5E', house: '#FFF4E0',
    accent: '#3E64B5', accent2: '#E8735A', ink: INK, wallInk: INK, boardA: '#F3F8FD', boardB: '#E3EEF8',
    monument: castle, props: [cottage, dumplings, spruce, sheep],
    sky2: function () {
      var peak = function (x, w, h) {
        return P('M' + (x - w) + ' 710L' + (x - w * 0.35) + ' ' + (710 - h * 0.8) + 'L' + (x - w * 0.15) + ' ' + (710 - h * 0.66) + 'L' + (x + w * 0.1) + ' ' + (710 - h) + 'L' + (x + w) + ' 710Z', ROCK, 3) +
          P('M' + (x - w * 0.11) + ' ' + (710 - h * 0.78) + 'L' + (x + w * 0.1) + ' ' + (710 - h) + 'L' + (x + w * 0.33) + ' ' + (710 - h * 0.74) + 'l-' + (w * 0.12) + ' -10l-' + (w * 0.1) + ' 14l-' + (w * 0.1) + ' -12Z', W, 3);
      };
      return H.sun(110, 110, 42) + H.cloud(420, 140, 1) + H.cloud(900, 170, 0.9) + peak(330, 210, 260) + peak(610, 200, 310) + peak(880, 220, 230) +
        H.hill(100, 710, 420, 130, GREEN) + H.hill(590, 710, 500, 110, HILL);
    },
    pet: { move: 'hop', draw: function () { return G(-6, 3, 0.94, chamois()); } }
  };
});
