/* Japan: Mount Fuji with a red gate, a sushi roll, a lantern, a lucky cat and a shiba puppy. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#3A2148', W = '#FFFFFF', FUJI = '#6E87C9', RED = '#E4483F', NORI = '#2F4A45', PINK = '#F78FB3', BLOSSOM = '#FFB7CF', SHIBA = '#EE9C45', CREAM = '#FFF0D2', GOLD = '#FFD34D';
  function monument(x, y, s) {
    var o = P('M-130 0Q-78 -60 -34 -210Q0 -224 34 -210Q78 -60 130 0Z', FUJI, 3.5) + P('M-34 -210Q0 -224 34 -210L56 -148L40 -158L28 -138L12 -160L-4 -140L-18 -160L-34 -140L-44 -156L-56 -148Z', W, 3);
    o += H.face(0, -112, 1.5);
    // the gate
    o += R(-62, -66, 13, 66, RED, 3) + R(-7, -66, 13, 66, RED, 3) + R(-68, -52, 80, 10, RED, 3) + P('M-80 -82Q-28 -68 24 -82L20 -64Q-28 -56 -76 -64Z', RED, 3) + L('M-80 -83Q-28 -69 24 -83', K.ink(), 7);
    return G(x, y, s, o);
  }
  function sushi(x, y, s) {
    return G(x, y, s, L('M-12 -12L-15 -2h-8M12 -12L15 -2h8', K.ink(), 5) + R(-32, -62, 64, 52, NORI, 3, 14) + E(0, -62, 32, 15, W, 3) + E(-5, -64, 12, 7, '#FF8F66', 2.4) + E(13, -61, 7, 5, '#8CCB58', 2.4) + E(0, -32, 24, 17, CREAM, 2.6) + H.face(0, -34, 0.95));
  }
  function lantern(x, y, s) {
    return G(x, y, s, R(-16, -84, 32, 10, NORI, 3, 3) + R(-16, -20, 32, 10, NORI, 3, 3) + E(0, -47, 32, 29, RED, 3) + L('M-28 -60h56M-28 -34h56', '#FF8A75', 3) + H.face(0, -48, 1) + L('M0 -10V0M-7 -10v8M7 -10v8', GOLD, 4) + L('M0 -84v-9', K.ink(), 3));
  }
  function luckycat(x, y, s) {
    return G(x, y, s, E(0, -22, 27, 23, W, 3) + P('M-26 -52L-30 -86L-10 -74H10L30 -86L26 -52C26 -26 -26 -26 -26 -52Z', W, 3) + P('M-25 -74L-26 -79L-18 -74ZM25 -74L26 -79L18 -74Z', PINK) +
      L('M-17 -59q6 -8 12 0M5 -59q6 -8 12 0', K.ink(), 3) + P('M-4 -51h8l-4 5Z', PINK, 2) + L('M-7 -43q7 6 14 0', K.ink(), 2.4) + L('M-22 -36H22', RED, 7) + C(0, -30, 7, GOLD, 2.6) +
      K.live('wag', L('M22 -28Q42 -36 36 -62', K.ink(), 17) + L('M22 -28Q42 -36 36 -62', W, 11)) + E(-12, -3, 10, 6, W, 2.6) + E(12, -3, 10, 6, W, 2.6));
  }
  function cherry(x, y, s) {
    var o = P('M-9 0Q-2 -24 -10 -44L0 -38L12 -52L8 -30Q4 -16 10 0Z', '#8A5A45', 3), a = [[-24, -54, 20], [24, -58, 21], [0, -76, 24], [0, -50, 16]], i;
    for (i = 0; i < 4; i++) o += C(a[i][0], a[i][1], a[i][2], BLOSSOM, 3);
    for (i = 0; i < 4; i++) o += C(a[i][0] + 6, a[i][1] - 7, 3.5, W) + C(a[i][0] - 8, a[i][1] + 3, 3, PINK);
    return G(x, y, s, o + H.face(0, -66, 0.8));
  }
  function shiba() {
    var s = L('M-30 20V38M-14 24V40M10 24V40M24 20V38', K.ink(), 14) + L('M-30 20V37M-14 24V39M10 24V39M24 20V37', CREAM, 8);
    s += K.live('wag', L('M-34 4Q-58 0 -48 -18Q-38 -28 -30 -14', K.ink(), 16) + L('M-34 4Q-58 0 -48 -18Q-38 -28 -30 -14', SHIBA, 10));
    s += E(-8, 14, 33, 21, SHIBA, 3.5) + E(2, 22, 19, 11, CREAM) + P('M-6 -34L-6 -58L18 -46ZM50 -34L50 -58L26 -46Z', SHIBA, 3.5) + P('M-1 -44L-1 -51L8 -45ZM45 -44L45 -51L36 -45Z', PINK) + E(22, -18, 32, 29, SHIBA, 3.5);
    s += P('M-6 -12Q10 -22 22 -14Q34 -22 50 -12Q44 10 22 10Q0 10 -6 -12Z', CREAM) + E(9, -33, 4.5, 3, CREAM) + E(35, -33, 4.5, 3, CREAM) + H.eye(9, -22, 8) + H.eye(35, -22, 8) + E(22, -9, 5.5, 4, K.ink()) + L('M15 -2q7 7 14 0', K.ink(), 2.6) + E(-2, -8, 5, 3.5, '#FF8E9E') + E(46, -8, 5, 3.5, '#FF8E9E');
    // the rice ball
    s += P('M22 3Q26 -2 30 3L50 30Q52 36 44 36H8Q0 36 2 30Z', W, 3) + R(18, 22, 16, 14, NORI, 2.4) + E(7, 24, 7, 6, SHIBA, 3) + E(45, 24, 7, 6, SHIBA, 3);
    return s;
  }
  return {
    id: 'japan', name: 'Japan', sky: '#FFDCE8', line: '#FBCBDC', ground: '#BBDD8E', ground2: '#8FBF66', house: '#FFF6E4',
    accent: RED, accent2: FUJI, ink: INK, wallInk: INK, boardA: '#FFF7FA', boardB: '#FBE9F0',
    monument: monument, props: [sushi, lantern, luckycat, cherry],
    sky2: function () {
      var s = C(1085, 130, 52, '#FF8A6B', 3) + H.cloud(330, 150, 1.1) + H.cloud(850, 220, 0.9) + H.hill(470, 720, 520, 80, '#A5D07C') + H.hill(820, 720, 440, 60, '#A5D07C'), i;
      for (i = 0; i < 12; i++) s += E(60 + (i * 197) % 1100, 70 + (i * 83) % 260 * (i % 3 ? 0.5 : 1), 7, 4.5, BLOSSOM, 1.8);
      return s;
    },
    pet: { move: 'hop', draw: shiba }
  };
});
