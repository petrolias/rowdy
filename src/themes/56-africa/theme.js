/* Africa: a wide acacia tree before the sunset, a tall giraffe, a zebra, meerkats, a waterhole, and a little elephant for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#3D1F4D', W = '#FFFFFF', LEAF = '#5E9B4A', LEAF2 = '#83B85A', WOOD = '#8A5A3B', GIR = '#FFC94D', SPOT = '#B96A2C',
    ELE = '#9DA8C2', PINK = '#F5B5B8', MEER = '#D9A766', CREAM = '#FFE8BF', WATER = '#4DB7D9', CHEEK = '#FF8E9E';

  function acacia(x, y, s) {
    return G(x, y, s, C(46, -128, 74, '#FF9A3D', 3) + P('M-16 0L-6 -92L-58 -170L-44 -176L0 -122L6 -186H22L18 -118L66 -172L78 -164L22 -90L22 0Z', WOOD, 3) +
      E(-62, -180, 66, 27, LEAF, 3) + E(70, -176, 62, 26, LEAF, 3) + E(8, -210, 92, 32, LEAF2, 3) + H.face(6, -208, 1.7) +
      E(-40, -4, 26, 9, '#C9A23F', 3) + E(52, -3, 30, 8, '#C9A23F', 3));
  }
  // a giraffe wearing a bird in a nest
  function giraffe(x, y, s) {
    return G(x, y, s, L('M-26 -28V-2M-12 -26V-2M8 -26V-2M20 -28V-2', K.ink(), 9) + L('M-26 -28V-5M-12 -26V-5M8 -26V-5M20 -28V-5', GIR, 4) +
      E(-4, -34, 30, 16, GIR, 3) + P('M6 -40L14 -86H30L24 -30Z', GIR, 3) + C(-16, -36, 6, SPOT) + C(0, -28, 5, SPOT) + C(19, -54, 4.5, SPOT) + C(21, -70, 4, SPOT) +
      E(26, -92, 20, 14, GIR, 3) + E(38, -86, 11, 8, CREAM, 2.4) + E(6, -96, 9, 5, GIR, 2.4) + H.eye(20, -96, 5.5) + H.eye(33, -96, 5.5) + L('M32 -84q5 4 10 0', K.ink(), 2.2) + E(15, -86, 4, 3, CHEEK) +
      E(24, -108, 15, 5, WOOD, 2.4) + K.live('wag', C(24, -117, 8, '#E5484D', 2.4) + H.eye(26, -119, 3) + P('M31 -118l8 3l-8 3Z', '#F6962E', 2)));
  }
  function zebra(x, y, s) {
    return G(x, y, s, L('M-26 -24V-2M-12 -22V-2M10 -22V-2M22 -24V-2', K.ink(), 9) + L('M-26 -24V-5M-12 -22V-5M10 -22V-5M22 -24V-5', W, 4) +
      K.live('wag', L('M-30 -38q-16 4 -14 20', K.ink(), 4)) + E(-4, -34, 30, 18, W, 3) + L('M-20 -48q6 12 0 28M-6 -51q6 16 0 33M8 -48q4 12 0 26', K.ink(), 5) +
      P('M14 -80L12 -98L24 -84ZM36 -84L46 -96L44 -78Z', W, 2.6) + L('M14 -82q12 -14 26 -4', K.ink(), 7) + E(28, -62, 19, 22, W, 3) + E(30, -46, 13, 10, '#6B5A78', 2.6) +
      H.eye(22, -68, 6) + H.eye(36, -68, 6) + L('M24 -45q6 5 12 0', W, 2.4) + E(14, -54, 4, 3, CHEEK) + L('M12 -72l6 3M44 -72l-5 3', K.ink(), 4));
  }
  function meerkats(x, y, s) {
    function one(cx, h) {
      return E(cx, -h / 2, 13, h / 2, MEER, 3) + E(cx, -h * 0.36, 7, h * 0.26, CREAM, 2) + C(cx - 11, -h - 5, 4.5, WOOD, 2) + C(cx + 11, -h - 5, 4.5, WOOD, 2) +
        C(cx, -h, 13, MEER, 3) + E(cx - 5, -h - 2, 5, 6, WOOD) + E(cx + 5, -h - 2, 5, 6, WOOD) + H.eye(cx - 5, -h - 2, 4) + H.eye(cx + 5, -h - 2, 4) + C(cx, -h + 6, 2.5, K.ink());
    }
    return G(x, y, s, one(-28, 50) + one(24, 40) + one(-2, 68) + E(0, -2, 46, 6, '#E3A35C', 2.6));
  }
  // a waterhole where a hippo takes a bath
  function pool(x, y, s) {
    return G(x, y, s, L('M36 -10V-58M44 -10V-46', LEAF, 4) + E(36, -60, 4.5, 11, WOOD, 2.4) + E(44, -48, 4, 9, WOOD, 2.4) +
      E(0, -12, 46, 12, WATER, 3) + C(-22, -52, 7, '#B59BC4', 3) + C(12, -52, 7, '#B59BC4', 3) + E(-5, -36, 23, 20, '#B59BC4', 3) + E(-5, -24, 27, 14, '#CBB4D8', 3) +
      H.eye(-14, -44, 6) + H.eye(4, -44, 6) + C(-14, -26, 2.5, K.ink()) + C(4, -26, 2.5, K.ink()) + L('M-12 -18q7 5 14 0', K.ink(), 2.4) + E(-24, -28, 4, 3, CHEEK) + E(14, -28, 4, 3, CHEEK) +
      L('M-36 -10q18 8 34 0t30 0', W, 3.5));
  }
  function elephant() {
    var s = K.live('wag', L('M-40 4q-18 2 -18 20', K.ink(), 5));
    s += L('M-30 20V44M-12 24V46M14 24V46', K.ink(), 18) + L('M-30 20V41M-12 24V43M14 24V43', ELE, 12) + E(-10, 10, 35, 28, ELE, 3.5);
    s += K.live('flap', E(-6, -18, 22, 27, ELE, 3.5) + E(-6, -18, 13, 18, PINK, 2));
    s += C(22, -16, 28, ELE, 3.5);
    var trunk = 'M34 -6C40 18 54 28 66 10';
    s += L(trunk, K.ink(), 19) + L(trunk, ELE, 12) + H.eye(20, -24, 8) + H.eye(41, -24, 8) + E(12, -8, 6, 4, CHEEK) + E(48, -10, 4, 3.5, CHEEK);
    s += L('M24 0q5 6 12 4', K.ink(), 2.6) + L('M20 -44q4 -8 10 -4M26 -44q8 -6 10 0', K.ink(), 2.6);
    return s;
  }

  return {
    id: 'africa', name: 'Africa', sky: '#FFC58A', line: '#F7AF74', ground: '#E9C466', ground2: '#B9A23C', house: '#FFF0D2',
    accent: '#8B3F8F', accent2: '#E0699A', ink: INK, wallInk: INK, boardA: '#FFF8EC', boardB: '#FAECD3',
    monument: acacia, props: [giraffe, zebra, meerkats, pool],
    sky2: function () {
      return C(600, 650, 190, '#FFDE59', 3) + C(600, 650, 140, '#FFB03D') + H.cloud(230, 130, 1) + H.cloud(930, 170, 0.9) +
        L('M360 230q14 -14 28 0q14 -14 28 0M760 290q11 -11 22 0q11 -11 22 0', K.ink(), 4) +
        H.hill(240, 710, 560, 130, '#C8794F') + H.hill(880, 710, 620, 100, '#B96C55');
    },
    pet: { move: 'hop', draw: function () { return G(-4, 2, 0.9, elephant()); } }
  };
});
