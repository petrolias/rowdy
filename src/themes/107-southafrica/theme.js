/* South Africa: Table Mountain wearing its tablecloth of cloud, beach huts, a protea, milk tart, an ostrich off to surf, and a penguin for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#102A4C', W = '#FFFFFF', ROCK = '#9C8FB0', ROCK2 = '#7A6C94', GREEN = '#5E9E58', SEA = '#2496C8', ROSE = '#F0668C', ROSE2 = '#FFA9BF',
    LEAF = '#4F9A4A', PEN = '#2F3A55', ORANGE = '#F6962E', YEL = '#FFD83D', RED = '#E5484D', BLUE = '#3B74D6', CRUST = '#D9944A', CUSTARD = '#FFE7A8', CHEEK = '#FF8E9E';

  function table(x, y, s) {
    return G(x, y, s, P('M-136 0L-108 -70L-96 -76L-78 -164H78L94 -84L108 -76L136 0Z', ROCK, 3) +
      L('M-52 -150L-60 -74M-14 -154L-18 -92M26 -152L32 -80M60 -150L68 -96', ROCK2, 5) +
      // the cloud that lies on top like a cloth
      P('M-90 -160C-100 -190 -66 -196 -52 -184C-40 -208 -4 -206 6 -188C24 -208 58 -200 58 -182C86 -194 102 -168 86 -154Q76 -136 66 -156Q54 -142 44 -160Q20 -150 8 -164Q-8 -132 -22 -160Q-42 -146 -52 -162Q-64 -134 -76 -156Q-84 -150 -90 -160Z', W, 3) +
      H.face(2, -176, 1.3) + P('M-136 0Q-90 -54 -40 -30Q10 -62 56 -30Q100 -50 136 0Z', GREEN, 3));
  }
  function protea(x, y, s) {
    var o = L('M0 -40V-2', LEAF, 7) + E(-18, -16, 16, 7, LEAF, 2.6) + E(18, -24, 16, 7, LEAF, 2.6), i, a;
    for (i = 0; i < 9; i++) {
      a = -100 + i * 25;
      o += G(0, -54, 1, P('M-9 0Q-10 -26 0 -42Q10 -26 9 0Z', i % 2 ? ROSE2 : ROSE, 2.6), a);
    }
    return G(x, y, s, o + C(0, -54, 21, '#FFF0D0', 3) + H.face(0, -54, 0.9));
  }
  function huts(x, y, s) {
    function hut(cx, col, roof) {
      return R(cx - 15, -52, 30, 46, col, 3) + P('M' + (cx - 19) + ' -50L' + cx + ' -74L' + (cx + 19) + ' -50Z', roof, 3) + R(cx - 7, -36, 14, 30, W, 2.4) + C(cx + 3, -22, 2, K.ink()) +
        L('M' + (cx - 12) + ' -6v6M' + (cx + 12) + ' -6v6', K.ink(), 4);
    }
    return G(x, y, s, hut(-32, RED, BLUE) + hut(0, YEL, RED) + hut(32, BLUE, YEL));
  }
  function tart(x, y, s) {
    return G(x, y, s, E(0, -8, 46, 9, W, 3) + P('M-40 -38H40L32 -10H-32Z', CRUST, 3) + L('M-28 -34l-3 20M-10 -34l-1 20M10 -34l1 20M28 -34l3 20', '#B7732F', 3) +
      E(0, -40, 41, 12, CUSTARD, 3) + L('M-22 -43h4M-4 -47h4M16 -42h4M6 -35h4M-14 -36h4', '#A8652D', 3.5) + H.face(0, -23, 0.85) + R(-2, -66, 4, 20, BLUE, 2) + P('M2 -66l16 6l-16 6Z', RED, 2));
  }
  // an ostrich in sunglasses, off to surf
  function ostrich(x, y, s) {
    return G(x, y, s, G(-36, -44, 1, E(0, 0, 11, 44, YEL, 3) + L('M0 -36V36', RED, 4), 12) +
      L('M-4 -30L-10 -16L-6 -2h10M12 -30L18 -16L14 -2h10', K.ink(), 5) + K.live('wag', P('M-22 -42Q-44 -58 -32 -64Q-24 -56 -18 -60Q-12 -52 -8 -50Z', W, 2.6)) +
      E(4, -40, 25, 19, PEN, 3) + E(-2, -40, 13, 9, '#4A587A', 2) + L('M22 -46Q36 -60 26 -82', K.ink(), 10) + L('M22 -46Q36 -60 26 -82', '#F5C3A8', 5) +
      E(28, -88, 15, 13, '#F5C3A8', 3) + P('M39 -88L56 -82L39 -78Z', ORANGE, 2.6) + R(17, -96, 13, 10, PEN, 2.4, 4) + R(33, -96, 11, 10, PEN, 2.4, 4) + L('M30 -92h3M20 -93l3 -1', W, 2) + L('M26 -79q5 4 10 0', K.ink(), 2.2) + E(19, -81, 3.5, 2.5, CHEEK));
  }
  function penguin() {
    var s = E(-12, 48, 13, 6, ORANGE, 3) + E(16, 48, 13, 6, ORANGE, 3);
    s += K.live('flap', P('M-28 -6Q-58 10 -52 28Q-38 22 -26 16Z', PEN, 3.5) + P('M32 -6Q62 10 56 28Q42 22 30 16Z', PEN, 3.5));
    s += P('M2 -52C32 -52 36 -18 34 14C34 56 -30 56 -30 14C-32 -18 -28 -52 2 -52Z', PEN, 3.5);
    s += P('M2 -34C16 -46 32 -30 24 -12C36 8 30 44 2 44C-26 44 -32 8 -20 -12C-28 -30 -12 -46 2 -34Z', W, 2.4);
    // the dark band of the African penguin
    s += L('M-18 34Q-22 2 2 2Q26 2 22 34', PEN, 5) + C(-4, 16, 2, PEN) + C(9, 24, 2, PEN);
    s += H.eye(-9, -24, 8) + H.eye(13, -24, 8) + P('M-6 -14H10L2 -2Z', ORANGE, 3) + E(-19, -11, 5, 3.5, CHEEK) + E(23, -11, 5, 3.5, CHEEK) + E(-12, -35, 4, 2.5, ROSE2) + E(16, -35, 4, 2.5, ROSE2);
    return s;
  }

  return {
    id: 'southafrica', name: 'South Africa', sky: '#B7C9FF', line: '#A5B8F4', ground: '#F8E6BE', ground2: '#DDBE82', house: '#FFFDF4',
    accent: '#2B5FC2', accent2: '#F0668C', ink: INK, wallInk: INK, boardA: '#F5F7FF', boardB: '#E6EBFB',
    monument: table, props: [protea, ostrich, huts, tart],
    sky2: function () {
      return H.sun(1080, 115, 42) + H.cloud(240, 120, 1) + H.cloud(620, 90, 0.7) + table(600, 660, 2.1) +
        P('M-20 646q40 -16 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', SEA, 3) +
        L('M120 676h60M520 688h50M900 672h54M1040 694h40', W, 4) + K.live('wag', P('M340 664q20 -30 44 -4q-8 -4 -12 2q-10 -6 -18 2q-6 -6 -14 0Z', PEN, 2.6));
    },
    pet: { move: 'hop', draw: function () { return G(-2, 0, 0.95, penguin()); } }
  };
});
