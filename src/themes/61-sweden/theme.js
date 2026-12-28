/* Sweden: a red wooden cottage, a painted horse, a cinnamon bun, birches, a hare on skis, and a moose calf for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#1F2A4D', W = '#FFFFFF', RED = '#B9432F', ROOF = '#4C5566', BLUE = '#2F77B5', YEL = '#FFD45A',
    PINE = '#3F7F5C', LEAF = '#8CC152', BUN = '#D99A4E', DOUGH = '#F1C27D', MOOSE = '#9A6B47', MUZZLE = '#C9A07A', HORN = '#E8C58F';

  function pine(x, y, s) {
    return G(x, y, s, R(-7, -18, 14, 18, '#8A5A33', 3) + P('M-36 -16L0 -62L36 -16Z', PINE, 3) + P('M-30 -44L0 -88L30 -44Z', PINE, 3) + P('M-22 -72L0 -108L22 -72Z', PINE, 3));
  }
  function window4(x, y) { return R(x, y, 34, 36, W, 3) + R(x + 6, y + 6, 22, 24, '#BFE3F5', 2) + L('M' + (x + 17) + ' ' + (y + 6) + 'v24M' + (x + 6) + ' ' + (y + 18) + 'h22', W, 3); }
  function cottage(x, y, s) {
    var o = pine(-112, 0, 1.5) + pine(112, 0, 1.25), i;
    o += R(44, -202, 24, 50, W, 3) + R(40, -210, 32, 12, ROOF, 3) + R(-96, -132, 192, 132, RED, 3);
    for (i = -80; i < 90; i += 18) o += L('M' + i + ' -128V-4', '#93311F', 2.5);
    o += P('M-116 -126L0 -212L116 -126Z', ROOF, 3) + P('M-82 -130L0 -190L82 -130Z', RED, 3) + L('M-112 -128L0 -210L112 -128', W, 7);
    o += C(0, -154, 15, W, 3) + C(0, -154, 8, '#BFE3F5', 2);
    o += R(-92, -128, 11, 126, W, 2.4) + R(81, -128, 11, 126, W, 2.4) + window4(-70, -96) + window4(36, -96);
    o += R(-22, -78, 44, 78, W, 3) + R(-15, -70, 30, 70, BLUE, 2.4) + C(8, -34, 3.5, YEL, 2) + R(-32, -6, 64, 8, '#C9D0D6', 3, 2);
    return G(x, y, s, o);
  }
  // the painted wooden horse
  function horse(x, y, s) {
    return G(x, y, s, P('M-34 0L-30 -40Q-40 -46 -40 -58Q-22 -52 -4 -56Q4 -62 6 -82L12 -96L20 -84Q34 -80 40 -62L28 -54L20 -60Q22 -46 26 -36L30 0H16L12 -26Q-2 -20 -14 -26L-20 0Z', '#E4572E', 3) +
      L('M-24 -48Q-6 -40 16 -50', W, 5) + L('M-22 -36Q-6 -28 14 -38', BLUE, 5) + L('M10 -80Q4 -68 6 -60', YEL, 5) +
      C(-6, -48, 4, YEL, 2) + C(21, -74, 3.5, K.ink()) + E(26, -66, 4, 3, '#FF8E9E'));
  }
  function bun(x, y, s) {
    return G(x, y, s, P('M-36 0Q-46 -40 -20 -56Q0 -70 22 -56Q46 -40 36 0Z', BUN, 3) +
      L('M2 -46Q-24 -48 -26 -28Q-24 -10 0 -10Q28 -12 26 -34Q22 -52 -4 -56', DOUGH, 7) +
      C(-22, -46, 2.6, W) + C(14, -52, 2.6, W) + C(28, -20, 2.6, W) + C(-30, -16, 2.6, W) + H.face(0, -28, 0.85) + P('M-42 0H42L34 8H-34Z', BLUE, 3));
  }
  function birch(x, y, s) {
    return G(x, y, s, P('M-9 0L-6 -74H6L9 0Z', W, 3) + L('M-6 -14h7M1 -30h6M-6 -46h7M0 -60h5', K.ink(), 3) +
      K.live('wag', E(0, -88, 30, 26, LEAF, 3) + E(-20, -70, 18, 14, LEAF, 3) + E(22, -72, 18, 14, LEAF, 3)) + H.face(0, -88, 0.8));
  }
  // a hare on skis, with a bun for a hat
  function hare(x, y, s) {
    function ear(cx, turn) { return G(cx, -66, 1, E(0, 0, 6, 17, '#E9E3DA', 3) + E(0, 2, 2.5, 10, '#F5B5B8'), turn); }
    return G(x, y, s, G(-5, 0, 0.92, L('M-28 -40L-40 -2M28 -40L40 -2', K.ink(), 4) + ear(-13, -34) + ear(15, 34) +
      E(0, -24, 18, 19, '#E9E3DA', 3) + C(0, -48, 17, '#E9E3DA', 3) + H.eye(-6, -51, 5) + H.eye(8, -51, 5) + E(2, -42, 4, 3, '#FF8E9E') + L('M-3 -37q5 5 10 0', K.ink(), 2.4) +
      E(0, -68, 16, 9, BUN, 3) + L('M-9 -69q9 -8 17 0q-7 5 -11 0', DOUGH, 3) + L('M-22 -20L-28 -26M22 -20L28 -26', K.ink(), 9) +
      L('M-40 -3H-2Q6 -3 8 -10M2 1H36Q46 1 48 -8', BLUE, 6)));
  }
  function moose() {
    function horn(sx) {
      return G(sx < 0 ? -12 : 26, -34, 1, P('M0 4L4 -6Q14 -6 30 -22L24 -10L40 -12L28 -2L38 4Q18 14 4 10Z', HORN, 3), 0);
    }
    var s = L('M-30 24V46M-16 28V48M6 28V48M18 24V46', K.ink(), 11) + L('M-30 24V44M-16 28V46M6 28V46M18 24V44', MOOSE, 5);
    s += E(-10, 16, 32, 22, MOOSE, 3.5) + K.live('wag', E(-42, 6, 7, 10, MOOSE, 3));
    s += G(2, 0, 1, P('M-6 -34Q-26 -36 -40 -52L-34 -40L-48 -40L-36 -30L-44 -22Q-22 -16 -8 -24Z', HORN, 3)) + horn(1);
    s += E(14, -16, 24, 23, MOOSE, 3.5) + E(26, -2, 19, 14, MUZZLE, 3) + H.eye(6, -23, 7) + H.eye(25, -23, 7);
    s += C(21, -2, 2.6, K.ink()) + C(35, -2, 2.6, K.ink()) + L('M20 6q8 5 15 0', K.ink(), 2.6) + E(1, -10, 5, 3.5, '#FF8E9E');
    s += L('M-4 14Q6 22 18 14', BLUE, 7) + C(7, 24, 6, YEL, 2.6);
    return s;
  }

  return {
    id: 'sweden', name: 'Sweden', sky: '#BFE4F7', line: '#A9D6EF', ground: '#BFDC8F', ground2: '#8FBE66', house: '#FFF6DF',
    accent: BLUE, accent2: '#F4C542', ink: INK, wallInk: INK, boardA: '#F5FAFD', boardB: '#E5F0F8',
    monument: cottage, props: [horse, bun, birch, hare],
    sky2: function () {
      return H.sun(1085, 115, 42) + H.cloud(320, 130, 1.1) + H.cloud(820, 180, 0.8) +
        H.hill(330, 700, 520, 190, '#A9CF8A') + H.hill(820, 700, 480, 150, '#9AC57C') + pine(300, 610, 1) + pine(360, 625, 0.75) + pine(830, 632, 0.9) +
        P('M-20 660q40 -14 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0V720H-20Z', '#5FB4DA', 3);
    },
    pet: { move: 'hop', draw: function () { return G(2, 3, 0.95, moose()); } }
  };
});
