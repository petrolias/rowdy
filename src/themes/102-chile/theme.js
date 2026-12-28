/* Chile: the towers of Paine, a monkey puzzle tree, an old statue of Rapa Nui, a hill lift, a penguin on skis and a tiny pudu for a pet. */
RowdyScenes.addCountry(function (K, H) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var INK = '#23314F', W = '#FFFFFF', ROCK = '#C9A184', ROCK2 = '#8C7A8E', SNOW = '#F4F8FF', LAKE = '#35B6C9',
    GREEN = '#3F8F5A', RED = '#D9534F', BLUE = '#3E6FC4', YEL = '#FFD83D', STONE = '#A9A49C', STONE2 = '#8E877F', WOOD = '#B9824F';

  function towers(x, y, s) {
    var o = P('M-132 0L-104 -100L-78 -90L-52 -60L60 -60L96 -108L132 0Z', ROCK2, 3);
    o += P('M-74 -40L-64 -200L-48 -232L-28 -204L-20 -40Z', ROCK, 3) + P('M-30 -40L-16 -232L4 -262L24 -226L32 -40Z', ROCK, 3) + P('M26 -40L38 -194L56 -214L74 -186L80 -40Z', ROCK, 3);
    o += L('M-48 -190v90M4 -216v110M56 -176v80', ROCK2, 4) + P('M-57 -213L-48 -232L-37 -216L-47 -206Z M-6 -247L4 -262L14 -244L2 -234Z M46 -203L56 -214L67 -198L55 -192Z', SNOW, 2.4);
    o += P('M-132 0Q-110 -50 -60 -48Q0 -72 56 -46Q112 -50 132 0Z', '#7FA66A', 3) + E(0, -17, 82, 15, LAKE, 3) + L('M-40 -18h30M16 -12h34', W, 3);
    return G(x, y, s, o);
  }
  function araucaria(x, y, s) {
    var o = P('M-7 0L-4 -76H4L7 0Z', WOOD, 3), i, w, yy;
    for (i = 0; i < 3; i++) {
      w = 40 - i * 8; yy = -44 - i * 18;
      o += L('M0 ' + yy + 'Q' + -w * 0.7 + ' ' + (yy + 10) + ' ' + -w + ' ' + (yy - 12) + 'M0 ' + yy + 'Q' + w * 0.7 + ' ' + (yy + 10) + ' ' + w + ' ' + (yy - 12), K.ink(), 11) +
        L('M0 ' + yy + 'Q' + -w * 0.7 + ' ' + (yy + 10) + ' ' + -w + ' ' + (yy - 12) + 'M0 ' + yy + 'Q' + w * 0.7 + ' ' + (yy + 10) + ' ' + w + ' ' + (yy - 12), GREEN, 6);
    }
    return G(x, y, s, o + E(0, -86, 14, 10, GREEN, 3));
  }
  // an old stone figure, drawn as it is
  function moai(x, y, s) {
    return G(x, y, s, P('M-24 0L-20 -30L-26 -40L-22 -88Q0 -98 22 -88L26 -40L20 -30L24 0Z', STONE, 3) +
      P('M-20 -68H20L16 -60H-16Z', STONE2, 2.4) + P('M-5 -66L-9 -42H9L5 -66Z', STONE, 2.6) + L('M-12 -33H12M-8 -28H8', K.ink(), 2.6) +
      L('M-24 -70v24M24 -70v24', K.ink(), 3) + E(-30, -2, 13, 6, GREEN, 2.4) + E(30, -3, 14, 7, GREEN, 2.4));
  }
  function lift(x, y, s) {
    return G(x, y, s, P('M-46 0V-18L46 -62V0Z', '#C7B299', 3) + L('M-44 -20L44 -62', K.ink(), 6) +
      G(-4, -40, 1, R(-22, -34, 44, 32, YEL, 3, 4) + P('M-27 -34Q0 -52 27 -34Z', RED, 3) + R(-16, -28, 13, 13, '#DDF4F6', 2.4) + R(3, -28, 13, 13, '#DDF4F6', 2.4) + C(-13, 2, 5, INK) + C(13, -6, 5, INK), -25) +
      R(10, -28, 30, 28, BLUE, 3) + P('M6 -28L25 -44L44 -28Z', RED, 3) + R(19, -18, 12, 12, W, 2.4));
  }
  function penguin(x, y, s) {
    return G(x, y, s, L('M-40 -2H36q8 0 10 -8M-32 -8H42q8 0 8 -7', RED, 5) + E(0, -34, 23, 29, INK, 3) + E(3, -28, 15, 21, W) +
      H.eye(-4, -46, 6) + H.eye(12, -46, 6) + P('M0 -38L10 -38L5 -30Z', '#F6962E', 2.4) +
      P('M-19 -54Q-16 -76 4 -74Q22 -73 23 -54Z', BLUE, 3) + L('M-19 -55H23', W, 5) + C(3, -76, 6, W, 2.4) +
      K.live('wag', L('M19 -34L36 -30', INK, 9)) + P('M24 -28Q36 -46 50 -28Z', '#E9B45A', 3) + L('M27 -29q10 -6 20 0', WOOD, 2.4));
  }
  function pudu() {
    var F = '#B5713F', F2 = '#E9C497';
    var s = L('M-30 22V44M-14 24V46M10 24V46M24 22V44', K.ink(), 11) + L('M-30 22V42M-14 24V44M10 24V44M24 22V42', F, 6);
    s += K.live('wag', E(-42, 2, 8, 6, F2, 3)) + E(-6, 12, 36, 22, F, 3.5) + E(-4, 22, 22, 9, F2);
    s += P('M6 -36Q-10 -52 2 -54Q16 -50 18 -36ZM44 -36Q60 -52 48 -54Q34 -50 34 -36Z', F, 3);
    s += L('M20 -40l-3 -12M32 -40l3 -12', '#6B4A2B', 5);
    s += C(26, -18, 25, F, 3.5) + H.eye(17, -24, 7) + H.eye(36, -24, 7) + E(27, -6, 13, 9, F2, 2.6) + E(27, -10, 5, 3.5, INK);
    s += L('M22 -3q5 4 10 0', K.ink(), 2.4) + E(9, -9, 5, 3.5, '#FF8E9E') + E(45, -9, 5, 3.5, '#FF8E9E');
    return s;
  }

  return {
    id: 'chile', name: 'Chile', sky: '#A9D6F5', line: '#93C7EC', ground: '#EBD3A8', ground2: '#9DBB78', house: '#FFF8EE',
    accent: BLUE, accent2: RED, ink: INK, wallInk: INK, boardA: '#F4F8FE', boardB: '#E4ECFA',
    monument: towers, props: [araucaria, moai, lift, penguin],
    sky2: function () {
      var o = H.sun(1090, 120, 40) + H.cloud(300, 140, 1) + H.cloud(850, 200, 0.8), i, x;
      for (i = 0; i < 6; i++) {
        x = 120 + i * 200;
        o += P('M' + (x - 170) + ' 700L' + x + ' ' + (470 + i % 2 * 60) + 'L' + (x + 170) + ' 700Z', '#9C8FB4', 3) +
          P('M' + (x - 40) + ' ' + (524 + i % 2 * 60) + 'L' + x + ' ' + (470 + i % 2 * 60) + 'L' + (x + 40) + ' ' + (524 + i % 2 * 60) + 'q-20 -10 -40 4q-20 -14 -40 -4Z', W, 3);
      }
      return o;
    },
    pet: { move: 'hop', draw: pudu }
  };
});
