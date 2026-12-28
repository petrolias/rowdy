/* Latvia: the red castle tower in the woods, a round cheese in an oak wreath, amber, a cat on a rooftop, a daisy and a white wagtail for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#2F2436', W = '#FFFFFF', BRICK = '#C25A45', BRICK2 = '#9C3F33', ROOF = '#7A4A55', CHEESE = '#FFD863', AMBER = '#F5A623',
    AMBER2 = '#FFD27A', LEAF = '#4E9A4A', WOOD = '#A8703D', CAT = '#4A4458';

  function castle(x, y, s) {
    var o = R(-124, -92, 92, 92, BRICK, 3) + P('M-132 -90L-78 -138L-28 -90Z', ROOF, 3) + R(20, -68, 108, 68, BRICK, 3), i;
    for (i = 0; i < 4; i++) o += R(20 + i * 29, -82, 19, 16, BRICK, 3);
    o += R(-42, -196, 92, 196, BRICK, 3) + R(-52, -210, 112, 16, W, 3, 3) + P('M-54 -208L4 -266L62 -208Z', ROOF, 3) + L('M4 -266v-14', K.ink(), 3.5) + C(4, -282, 5, CHEESE, 2);
    for (i = 0; i < 3; i++) o += R(-28 + i * 26, -188, 14, 24, CAT, 2.4, 7);
    o += P('M-18 0V-40Q4 -66 26 -40V0Z', WOOD, 3) + H.face(4, -106, 1.5) + R(-92, -66, 18, 26, CAT, 2.4, 9) + R(68, -48, 18, 24, CAT, 2.4, 9) +
      L('M-34 -144h16M20 -138h16M-30 -74h14M24 -66h16M-116 -30h18M-70 -20h16M36 -20h18M96 -40h16', BRICK2, 4);
    return G(x, y, s, o);
  }
  // a midsummer cheese wearing oak leaves
  function cheese(x, y, s) {
    var o = E(0, -8, 42, 8, WOOD, 3) + R(-34, -54, 68, 46, CHEESE, 3, 12) + E(0, -54, 34, 11, '#FFE89A', 3) + H.face(0, -30, 1.15), i;
    for (i = 0; i < 7; i++) o += E(-30 + i * 10, -58 - (i % 3 === 1 ? 8 : i % 3 ? 5 : 2) - (i > 1 && i < 5 ? 5 : 0), 9, 6, LEAF, 2.4);
    return G(x, y, s, o + C(-18, -66, 4, '#D9A441', 2) + C(16, -68, 4, '#D9A441', 2) + L('M-20 -18h4M18 -14h4M-4 -14h4', '#C99A2E', 3));
  }
  function amber(x, y, s) {
    return G(x, y, s, P('M-30 0L-42 -34L-20 -70L14 -78L40 -46L30 0Z', AMBER, 3) + P('M-28 -36L-14 -60L4 -64L-10 -34Z', AMBER2) + H.face(3, -30, 1.1) +
      L('M28 -82v-14M34 -74l10 -10M-34 -72l-10 -10', '#F6A823', 4));
  }
  function cat(x, y, s) {
    return G(x, y, s, P('M-40 0L0 -34L40 0Z', ROOF, 3) + L('M-22 -6l8 -7M2 -10l8 6', BRICK, 3) +
      K.live('wag', L('M14 -40Q42 -40 32 -72Q28 -84 38 -90', CAT, 9)) + E(0, -46, 19, 17, CAT, 3) + P('M-22 -74L-22 -96L-7 -84ZM18 -74L18 -96L3 -84Z', CAT, 3) + C(-2, -68, 20, CAT, 3) +
      H.eye(-10, -71, 6.5) + H.eye(7, -71, 6.5) + P('M-5 -62H1L-2 -58Z', '#FF8E9E', 1.6) + L('M-14 -60l-14 -2M-14 -56l-13 3M10 -60l14 -2M10 -56l13 3', W, 1.8));
  }
  function daisy(x, y, s) {
    var o = L('M0 0V-50', LEAF, 7) + E(-15, -20, 15, 7, LEAF, 2.6) + E(15, -30, 15, 7, LEAF, 2.6), i, a;
    for (i = 0; i < 10; i++) { a = i * Math.PI / 5; o += C(Math.cos(a) * 22, -66 + Math.sin(a) * 22, 9, W, 2.4); }
    return G(x, y, s, o + C(0, -66, 19, CHEESE, 3) + H.face(0, -65, 0.9));
  }
  function wagtail() {
    var s = K.live('wag', P('M-24 12L-70 30L-66 42L-18 28Z', K.ink(), 3.5) + L('M-66 37L-30 24', W, 3));
    s += L('M-4 34L-8 50M14 34L18 50M-16 50h14M12 50h14', K.ink(), 4) + E(0, 12, 33, 27, '#B9C2CC', 3.5) + E(9, 20, 21, 17, W, 2.4);
    s += K.live('flap', P('M-14 0Q-44 -4 -48 24Q-24 30 0 16Z', '#6F7A8A', 3) + L('M-36 14L-10 10M-34 22L-12 18', W, 2.6));
    s += C(16, -20, 26, W, 3.5) + P('M-8 -28C-4 -50 30 -54 40 -30Q28 -40 16 -38Q2 -36 -8 -28Z', K.ink(), 2.6) + P('M0 -4Q16 16 34 -2Q18 4 0 -4Z', K.ink(), 2.4);
    s += H.eye(10, -24, 7) + H.eye(27, -24, 7) + P('M36 -14L60 -10L38 -5Z', '#F0A030', 3) + E(2, -12, 5, 3.5, '#FF8E9E') + E(35, -20, 3, 3, '#FF8E9E');
    return G(5, 7, 1, s + L('M10 -46q-6 -12 4 -16', K.ink(), 3) + E(20, -62, 8, 5, LEAF, 2.4));
  }

  return {
    id: 'latvia', name: 'Latvia', sky: '#FBE0C3', line: '#F3CDA4', ground: '#D5DF95', ground2: '#86AD55', house: '#FFF7EA',
    accent: '#9C3F4C', accent2: '#D9848C', ink: INK, wallInk: INK, boardA: '#FFF9F2', boardB: '#F9ECDD',
    monument: castle, props: [cheese, amber, cat, daisy],
    sky2: function () {
      var o = H.sun(1090, 112, 42) + H.cloud(320, 140, 1.1) + H.cloud(790, 120, 0.9) +
        H.hill(190, 690, 640, 170, '#A8C566') + H.hill(760, 690, 720, 110, '#BFD27A'), x;
      for (x = 340; x < 900; x += 96) o += L('M' + x + ' 690v-34', WOOD, 8) + C(x, 638, 26, '#5C9E4E', 3) + C(x - 14, 652, 16, '#5C9E4E', 3);
      return o;
    },
    pet: { move: 'hop', draw: wagtail }
  };
});
