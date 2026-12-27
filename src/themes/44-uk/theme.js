/* United Kingdom: the clock tower at Westminster, a teapot, a red bus, a rain cloud and a corgi with a crown. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1E2E45', W = '#FFFFFF', STONE = '#E9C77E', STONE2 = '#C99F55', ROOF = '#5C7A8C', RED = '#E0433C', BLUE = '#3C63B8', GOLD = '#FFD34D', CORGI = '#EE9A45', HOG = '#8A634A';
  function monument(x, y, s) {
    var o = R(-44, -154, 88, 154, STONE, 3.5), i;
    for (i = -1; i < 2; i++) o += R(i * 24 - 7, -144, 14, 60, STONE2, 2.4, 7) + R(i * 24 - 7, -72, 14, 54, STONE2, 2.4, 7);
    o += R(-58, -36, 16, 36, STONE, 3) + R(42, -36, 16, 36, STONE, 3) + R(-52, -218, 104, 66, STONE, 3.5) + C(0, -185, 27, W, 4) + L('M0 -185V-204M0 -185L14 -179', K.ink(), 4) + C(0, -185, 3.5, K.ink());
    for (i = 0; i < 8; i++) o += C(Math.round(21 * Math.cos(i * Math.PI / 4)), -185 + Math.round(21 * Math.sin(i * Math.PI / 4)), 1.8, K.ink());
    o += R(-56, -226, 112, 10, GOLD, 3) + P('M-48 -226L-16 -268H16L48 -226Z', ROOF, 3.5) + R(-14, -282, 28, 16, STONE, 3) + P('M-18 -282L0 -318L18 -282Z', ROOF, 3.5) + C(0, -320, 5, GOLD, 2.4);
    return G(x, y, s * 0.82, o);
  }
  function teapot(x, y, s) {
    return G(x, y, s, L('M28 -46q28 -2 16 22q-6 8 -18 6', K.ink(), 12) + L('M28 -46q28 -2 16 22q-6 8 -18 6', '#8FD1E8', 6) + P('M-28 -30Q-48 -32 -52 -58L-40 -60Q-38 -46 -26 -44Z', '#8FD1E8', 3) + E(0, -30, 34, 30, '#8FD1E8', 3) + R(-18, -66, 36, 10, W, 3, 5) + C(0, -71, 6, RED, 3) + H.face(0, -30, 1.1) + L('M-22 -8q22 8 44 0', W, 4));
  }
  function wheel(x) { return K.live('spin', C(x, -10, 10, K.ink()) + C(x, -10, 4, W) + L('M' + (x - 8) + ' -10h16', W, 1.6)); }
  function bus(x, y, s) {
    var o = R(-44, -86, 88, 76, RED, 3, 14) + L('M-42 -48h84', GOLD, 5), i;
    for (i = 0; i < 3; i++) o += R(-36 + i * 26, -76, 20, 20, '#D9F1FB', 2.4, 5);
    o += R(-36, -40, 20, 18, '#D9F1FB', 2.4, 4) + R(-10, -40, 46, 18, '#D9F1FB', 2.4, 4) + H.eye(2, -32, 6) + H.eye(22, -32, 6) + L('M2 -18q11 8 22 0', K.ink(), 2.8) + E(-10, -18, 4, 3, '#FF8E9E') + E(36, -18, 4, 3, '#FF8E9E');
    return G(x, y, s, o + wheel(-26) + wheel(26));
  }
  function raincloud(x, y, s) {
    return G(x, y, s, L('M-20 -34l-4 10M0 -30l-4 10M20 -34l-4 10M-10 -16l-4 10M12 -16l-4 10', '#2F86D6', 4) + H.cloud(0, -52, 0.62) + H.face(0, -49, 0.8) + L('M24 -54V-90', K.ink(), 3.5) + P('M-6 -88Q24 -126 54 -88Q46 -96 39 -88Q31 -96 24 -88Q17 -96 9 -88Q2 -96 -6 -88Z', BLUE, 3));
  }
  function hedgehog(x, y, s) {
    var d = 'M-38 -6', i, a;
    for (i = 0; i <= 9; i++) { a = Math.PI * (1 - i / 9); d += 'L' + Math.round(Math.cos(a) * 46) + ' ' + Math.round(-10 - Math.sin(a) * 50) + 'L' + Math.round(Math.cos(a - 0.17) * 34) + ' ' + Math.round(-10 - Math.sin(a - 0.17) * 37); }
    return G(x, y, s, P(d + 'L38 -4Z', HOG, 3) + E(8, -20, 26, 20, '#F6D6AE', 3) + H.face(8, -23, 0.9) + C(8, -18, 4, K.ink()) + L('M-14 -2h14M16 -2h14', K.ink(), 6) +
      E(8, -48, 27, 6, K.ink()) + P('M-8 -49Q-8 -72 8 -72Q24 -72 24 -49Z', INK, 3) + L('M-7 -53h30', RED, 4));
  }
  function corgi() {
    var s = L('M-30 22V38M-14 26V40M10 26V40M24 22V38', K.ink(), 14) + L('M-30 22V37M-14 26V39M10 26V39M24 22V37', W, 8);
    s += E(-8, 16, 36, 20, CORGI, 3.5) + P('M2 8Q20 4 28 14Q22 34 4 32Z', W) + K.live('wag', E(-44, 8, 9, 7, W, 3));
    s += L('M-22 20V-30', K.ink(), 3.5) + K.live('wag', P('M-54 -26Q-22 -68 10 -26Q2 -34 -6 -26Q-14 -34 -22 -26Q-30 -34 -38 -26Q-46 -34 -54 -26Z', BLUE, 3));
    s += P('M2 -22L-2 -52L22 -34ZM52 -22L56 -52L32 -34Z', CORGI, 3.5) + P('M5 -30L4 -43L14 -34ZM49 -30L50 -43L40 -34Z', '#FF8E9E') + E(27, -12, 29, 25, CORGI, 3.5);
    s += P('M23 -36Q29 -20 45 -6Q42 12 27 12Q12 12 9 -6Q23 -20 23 -36Z', W) + H.eye(15, -17, 8) + H.eye(39, -17, 8) + E(27, -5, 5.5, 4, K.ink()) + P('M19 2Q27 16 35 2Z', '#E8607A', 2.4) + E(4, -4, 5, 3.5, '#FF8E9E') + E(50, -4, 5, 3.5, '#FF8E9E');
    s += P('M13 -36L10 -54L20 -45L27 -58L34 -45L44 -54L41 -36Z', GOLD, 3);
    return s;
  }
  return {
    id: 'uk', name: 'United Kingdom', sky: '#B9C9D6', line: '#AABCCB', ground: '#A9D477', ground2: '#7DB356', house: '#F6E3D4',
    accent: RED, accent2: BLUE, ink: INK, wallInk: INK, boardA: '#F6F9FB', boardB: '#E6EDF2',
    monument: monument, props: [teapot, bus, raincloud, hedgehog],
    sky2: function () { return H.sun(1095, 115, 36) + H.cloud(1045, 150, 0.9) + H.cloud(320, 140, 1.3) + H.cloud(830, 220, 1) + H.hill(470, 720, 520, 90, '#93C264') + H.hill(820, 720, 420, 70, '#93C264'); },
    pet: { move: 'hop', draw: corgi }
  };
});
