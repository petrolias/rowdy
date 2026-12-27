/* Football: the whole block moved into a stadium, where a hedgehog keeps goal and the cup is a teapot. What a theme file must have is listed in src/README.md. */
RowdyScenes.add(function (K) {
  'use strict';
  var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
  var W = '#FFFFFF', GRASS = '#6CC36A', GRASS2 = '#5FB55E', DARK = '#0B2E1A', SKY = '#CDEFFF', STAND = '#5B6FB5', STAND2 = '#46579A',
    CREAM = '#FFF6DF', YEL = '#FFD83D', GOLD2 = '#E5A51D', ORANGE = '#F6932E', TEAL = '#2FB7B0', PINK = '#F27BA8', PURPLE = '#8E64C8',
    CORAL = '#F2645A', SPIKE = '#7A5236', FUR = '#F1CDA0';
  var FAN = [ORANGE, TEAL, PINK, PURPLE, YEL, CORAL];

  function f(v) { return Math.round(v * 10) / 10; }
  function eye(x, y, r) { return C(x, y, r, W, 2.2) + C(x + r * 0.25, y + r * 0.1, r * 0.52, K.ink()) + C(x + r * 0.45, y - r * 0.22, r * 0.19, W); }
  function cheek(x, y) { return E(x, y, 6, 4, '#FF8E9E'); }
  function smile(x, y, w) { return L('M' + f(x - w) + ' ' + y + 'q' + w + ' ' + w + ' ' + 2 * w + ' 0', K.ink(), 2.6); }
  function pent(x, y, r, rot) {
    var d = '', i, a;
    for (i = 0; i < 5; i++) { a = (rot || 0) - Math.PI / 2 + i * Math.PI * 0.4; d += (i ? 'L' : 'M') + f(x + r * Math.cos(a)) + ' ' + f(y + r * Math.sin(a)); }
    return P(d + 'Z', DARK, 1.5);
  }
  // our own ball: white, a few five-sided patches, a happy face
  function ball(x, y, s) {
    return G(x, y, s, C(0, 0, 34, W, 3) + pent(0, -25, 9) + pent(-27, 8, 8, 0.5) + pent(27, 8, 8, -0.5) + pent(0, 29, 7, Math.PI) + eye(-10, -6, 7) + eye(11, -6, 7) + cheek(-18, 7) + cheek(19, 7) + P('M-9 8q9 14 18 0Z', DARK, 2));
  }
  function fan(x, y, s, col, mood) { // a block-shaped supporter
    var b = mood % 2 ? L('M-18 -20L-30 -46M18 -20L30 -46', K.ink(), 11) + L('M-18 -20L-30 -46M18 -20L30 -46', col, 6) : '';
    b += R(-22, -40, 44, 44, col, 3, 10) + eye(-8, -24, 6) + eye(9, -24, 6) + (mood % 3 ? P('M-7 -12q7 11 14 0Z', DARK, 1.8) : smile(0, -11, 7));
    if (mood % 2 === 0) b += R(-23, -5, 46, 11, FAN[(mood + 2) % 6], 2.4, 4) + L('M-12 -4v9M0 -4v9M12 -4v9', W, 4) + R(10, 2, 11, 20, FAN[(mood + 2) % 6], 2.4, 3);
    return G(x, y, s, b);
  }
  function crowd(x1, x2, y, s, n) {
    var o = '', x, i = n || 0;
    for (x = x1; x < x2; x += 52 * s, i++) o += fan(f(x), y + (i % 2) * 6 * s, s, FAN[i % 6], i);
    return o;
  }
  function net(x, y, w, h) {
    var d = '', i;
    for (i = 24; i < w; i += 24) d += 'M' + (x + i) + ' ' + y + 'v' + h;
    for (i = 24; i < h; i += 24) d += 'M' + x + ' ' + (y + i) + 'h' + w;
    return R(x, y, w, h, '#A9DDA2', 0) + L(d, W, 2.6) + L('M' + x + ' ' + (y + h) + 'V' + y + 'H' + (x + w) + 'V' + (y + h), K.ink(), 15) + L('M' + x + ' ' + (y + h) + 'V' + y + 'H' + (x + w) + 'V' + (y + h), W, 9);
  }
  function glove(x, y, s, flip) {
    var d = 'M-18 16L-22 -8Q-34 -20 -24 -24L-16 -16V-34Q-10 -42 -6 -34V-22V-40Q0 -46 6 -40V-22V-36Q12 -42 16 -34V-20Q18 -30 24 -26Q28 -22 22 -8L18 16Z';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + P(d, ORANGE, 3) + C(0, -6, 7, YEL, 2) + R(-20, 12, 40, 14, TEAL, 3, 5) + '</g>';
  }
  function hedgehog(x, y, s) { // the goalkeeper; stands on y
    var i, a, sp = 'M-54 -20';
    for (i = 0; i <= 8; i++) { a = Math.PI + i * Math.PI / 8; sp += 'L' + f(Math.cos(a - 0.17) * 66) + ' ' + f(-44 + Math.sin(a - 0.17) * 66) + 'L' + f(Math.cos(a + 0.06) * 52) + ' ' + f(-44 + Math.sin(a + 0.06) * 52); }
    var b = P(sp + 'L54 -20Q40 0 0 0Q-40 0 -54 -20Z', SPIKE, 3) + E(0, -40, 36, 38, FUR, 3) + eye(-13, -50, 9) + eye(13, -50, 9) + cheek(-24, -34) + cheek(24, -34);
    b += E(0, -36, 8, 6, DARK) + P('M-10 -24q10 13 20 0Z', DARK, 2) + P('M-24 -74Q0 -92 24 -74Q0 -80 -24 -74Z', TEAL, 2.6) + E(-18, 0, 12, 7, SPIKE, 3) + E(18, 0, 12, 7, SPIKE, 3);
    b += K.live('flap', glove(-62, -46, 1.15)) + K.live('flap', glove(62, -46, 1.15, true));
    return G(x, y, s, b);
  }
  function cone(x, y, s) { return G(x, y, s, P('M-18 0L-5 -48Q0 -54 5 -48L18 0Z', ORANGE, 3) + P('M-11 -26H11L14 -14H-14Z', W) + L('M-18 0L-5 -48Q0 -54 5 -48L18 0', K.ink(), 3) + R(-25, -3, 50, 9, ORANGE, 3, 4)); }
  function whistle(x, y, s, rot) { return G(x, y, s, L('M-20 -8C-46 -30 -52 6 -34 14', CORAL, 5) + P('M-20 -12H26V2H12C12 26 -26 26 -24 2Z', YEL, 3) + C(-6, 4, 8, GOLD2, 2.4) + L('M-8 -18l-5 -10M4 -18v-12M16 -18l6 -10', K.ink(), 3), rot); }
  function teapot(x, y, s) { // the trophy, stands on y
    var b = R(-30, -14, 60, 14, SPIKE, 3, 3) + P('M-12 -14L-8 -28H8L12 -14Z', GOLD2, 3);
    b += L('M36 -66C62 -74 62 -34 32 -38', K.ink(), 14) + L('M36 -66C62 -74 62 -34 32 -38', YEL, 8) + P('M-34 -50C-54 -52 -50 -78 -64 -84L-52 -90C-42 -84 -42 -68 -30 -68Z', YEL, 3);
    b += E(0, -54, 40, 29, YEL, 3) + P('M-24 -80Q0 -96 24 -80Z', GOLD2, 3) + C(0, -93, 6, CORAL, 2.6) + eye(-12, -60, 6.5) + eye(12, -60, 6.5) + cheek(-22, -47) + cheek(22, -47) + smile(0, -48, 8) + L('M-28 -68q4 -7 12 -9', W, 3.5);
    return G(x, y, s, b + K.star(46, -90, 9, W) + K.star(-44, -36, 7, W));
  }
  function bottle(x, y, s, col) { return G(x, y, s, R(-6, -62, 12, 10, W, 2.4, 2) + P('M-7 -52H7Q16 -46 14 -36V0H-14V-36Q-16 -46 -7 -52Z', col, 3) + R(-14, -30, 28, 16, W, 2) + P('M0 -28q8 10 0 12q-8 -2 0 -12Z', TEAL)); }
  function board(x, y, s) { // the score: two faces, no numbers
    var b = L('M-44 30v34M44 30v34', K.ink(), 9) + R(-86, -44, 172, 80, DARK, 3, 10) + R(-76, -34, 68, 60, CREAM, 2, 8) + R(8, -34, 68, 60, CREAM, 2, 8);
    b += C(-42, -4, 23, YEL, 2.6) + eye(-50, -10, 5) + eye(-34, -10, 5) + P('M-52 3q10 16 20 0Z', DARK, 1.8);
    b += C(42, -4, 23, PINK, 2.6) + L('M30 -10q5 -6 10 0M46 -10q5 -6 10 0', K.ink(), 2.8) + P('M32 3q10 16 20 0Z', DARK, 1.8) + C(0, -12, 3, W) + C(0, 4, 3, W);
    return G(x, y, s, b);
  }
  function flag(x, y, s, col) { return G(x, y, s, K.live('wag', P('M2 -92L52 -78L2 -62Z', col, 3) + C(18, -78, 5, W)) + L('M0 0V-94', K.ink(), 8) + L('M0 0V-92', CREAM, 3.5) + C(0, -96, 5, YEL, 2.4)); }
  function scarf(x, y, w, a, b) {
    var s = R(x, y, w, 20, a, 3, 4), i;
    for (i = 14; i < w - 12; i += 30) s += R(x + i, y + 2, 13, 16, b);
    return K.live('wag', s + L('M' + (x - 2) + ' ' + (y + 4) + 'h-8M' + (x - 2) + ' ' + (y + 15) + 'h-8M' + (x + w + 2) + ' ' + (y + 4) + 'h8M' + (x + w + 2) + ' ' + (y + 15) + 'h8', K.ink(), 3));
  }
  function stripes(y1, y2, step) {
    var s = '', y, i = 0;
    for (y = y1; y < y2; y += step, i++) if (i % 2) s += R(-400, y, 2000, step, GRASS2);
    return s;
  }

  return {
    id: 'football', group: 'fun', name: 'Football',
    tokens: { wall: GRASS, wallLine: GRASS2, wallInk: DARK, ink: DARK, boardA: '#F5FBF0', boardB: '#E7F4E0',
      ghost: '#4F7A55', shutterA: STAND, shutterB: CREAM, junk: ORANGE, junkEdge: '#FFC27A', solidA: '#4FA34E',
      solidB: GRASS, fog: '#F6FCF4', button: CREAM, buttonInk: DARK, chosen: YEL, chosenInk: DARK, dark: false },
    look: { frame: CREAM, inside: '#EAF7FF', stripe: '#D6EEFC', sill: CREAM, under: STAND2 },
    awningHeight: 50,
    // the lower edge is bunting
    awningEdge: function (o) {
      var s = '', k, x, d = o.sd - o.m;
      for (k = 0; k < o.count; k++) {
        x = o.m + k * o.sw;
        s += P('M' + f(x) + ' ' + o.bh + 'h' + f(o.sw) + 'L' + f(x + o.sw / 2) + ' ' + f(o.bh + d) + 'Z', k % 2 ? W : o.col, o.ol);
      }
      return s;
    },
    awningTop: function (w, h, ol) {
      var s = L('M' + ol + ' ' + f(h * 0.11) + 'H' + (w - ol), W, Math.max(1.5, h * 0.08)), r;
      if (h >= 30) { r = f(h * 0.15); s += C(w * 0.88, h * 0.34, r, W, 2) + pent(w * 0.88, h * 0.34, r * 0.45); }
      return s;
    },
    sillTop: function (x, sy, w) {
      return cone(x + 9, sy - 2, 0.34) + C(x + w - 9, sy - 7, 8, W, 2) + pent(x + w - 9, sy - 7, 3.5);
    },
    // a locker with a kit shirt, and someone peeping out
    closed: function (x, y, w, h) {
      var cx = x + w / 2, i = Math.round(x / 168) & 3, col = [ORANGE, TEAL, PINK, PURPLE][i], s = R(x, y, w, h, STAND, 3, 10), ty = y + h * 0.42;
      s += L('M' + (x + 12) + ' ' + (y + 14) + 'h' + (w - 24) + 'M' + (x + 12) + ' ' + (y + 24) + 'h' + (w - 24), STAND2, 4);
      s += P('M' + f(cx - 16) + ' ' + f(ty) + 'Q' + f(cx) + ' ' + f(ty + 14) + ' ' + f(cx + 16) + ' ' + f(ty) + 'L' + f(cx + 40) + ' ' + f(ty + 14) + 'L' + f(cx + 31) + ' ' + f(ty + 32) + 'L' + f(cx + 24) + ' ' + f(ty + 27) + 'V' + f(ty + 66) + 'H' + f(cx - 24) + 'V' + f(ty + 27) + 'L' + f(cx - 31) + ' ' + f(ty + 32) + 'L' + f(cx - 40) + ' ' + f(ty + 14) + 'Z', col, 3);
      s += L('M' + f(cx - 22) + ' ' + f(ty + 50) + 'h44', W, 7) + eye(f(cx - 9), f(ty + 30), 7) + eye(f(cx + 9), f(ty + 30), 7) + smile(f(cx), f(ty + 40), 7);
      return s + L('M' + f(cx) + ' ' + f(ty + 7) + 'V' + f(ty - 9), K.ink(), 3) + C(cx, ty - 12, 4, YEL, 2);
    },
    back: function () {
      var s = R(-400, -400, 1520, 1100, GRASS) + stripes(70, 470, 44);
      s += R(-400, -400, 1520, 420, SKY) + R(-400, 20, 1520, 50, STAND) + crowd(-10, 740, 62, 0.62) + R(-400, 66, 1520, 8, CREAM, 3);
      s += flag(16, 96, 0.5, CORAL) + flag(704, 96, 0.5, TEAL) + ball(360, 16, 0.34) + scarf(160, 6, 74, PURPLE, YEL) + scarf(486, 6, 74, ORANGE, W);
      return s;
    },
    front: function () {
      var s = P('M-400 272H1120V700H-400Z', GRASS, 3) + R(-400, 290, 1520, 6, W);
      s += net(14, 214, 144, 80) + hedgehog(86, 292, 0.6) + cone(190, 294, 0.7) + ball(262, 272, 0.66) + teapot(360, 296, 0.66) + whistle(446, 280, 0.8, -12) + bottle(504, 294, 0.7, PINK) + bottle(530, 294, 0.6, TEAL) + board(636, 252, 0.62);
      return s;
    },
    backdrop: function () {
      var s = R(-10, -10, 1220, 820, GRASS) + stripes(120, 810, 76);
      // pitch lines, kept thin and calm
      s += L('M60 260H1140V690H60ZM60 475H1140', W, 5) + L('M510 475a90 90 0 1 0 180 0a90 90 0 1 0 -180 0', W, 5);
      // the stands
      s += R(-10, -10, 1220, 60, SKY) + R(-10, 34, 1220, 98, STAND, 3) + crowd(16, 1200, 82, 0.9) + L('M-10 90H1210', STAND2, 8) + crowd(42, 1200, 126, 0.9, 3) + R(-10, 130, 1220, 14, CREAM, 3);
      s += scarf(96, 24, 130, PURPLE, YEL) + scarf(534, 20, 130, ORANGE, W) + scarf(948, 24, 130, TEAL, CREAM);
      // left goal and keeper
      s += net(24, 250, 270, 200) + hedgehog(160, 450, 1.35) + board(170, 560, 1.25);
      // right: trophy, whistle, the other goal
      s += net(912, 470, 260, 150) + ball(1040, 570, 1.3) + teapot(1035, 380, 1.5) + whistle(930, 214, 1.4, -12);
      // the touchline
      s += flag(40, 770, 1.3, CORAL) + flag(1160, 770, 1.3, TEAL) + cone(150, 772, 1.3) + cone(244, 746, 1) + bottle(318, 770, 1.3, PINK) + bottle(356, 778, 1.2, TEAL);
      s += ball(458, 744, 1.3) + teapot(600, 782, 1.05) + whistle(736, 746, 1.2, 10) + cone(830, 772, 1.2) + hedgehog(964, 770, 0.9) + bottle(1070, 774, 1.3, PURPLE);
      return s;
    },
    pet: { move: 'hop',
      draw: function () {
        // legs with socks and boots, then the round body
        var legs = 'M-12 24L-28 38M14 26L24 40';
        var s = L(legs, K.ink(), 17) + L(legs, TEAL, 11) + L('M-21 29l5 6M17 29l8 -4', W, 4);
        s += P('M-36 30Q-44 40 -40 50H-16Q-12 40 -22 34Z', CORAL, 3) + P('M16 40Q20 34 30 34Q34 42 46 44Q52 54 40 54H18Z', CORAL, 3) + L('M-38 50h20M20 54h20', K.ink(), 5);
        s += K.live('flap', L('M-32 -6Q-52 -10 -54 -30', K.ink(), 12) + L('M-32 -6Q-52 -10 -54 -30', W, 6) + C(-54, -33, 7, W, 2.8));
        s += C(2, -9, 40, W, 3) + pent(-6, -40, 11, 0.2) + pent(-30, -8, 10, 0.5) + pent(-14, 21, 9, 2.8) + pent(37, 7, 7, -0.6);
        s += eye(7, -18, 10.5) + eye(30, -18, 9.5) + L('M-2 -32q8 -6 16 -2M24 -33q8 -3 13 3', K.ink(), 2.8);
        s += cheek(1, -2) + cheek(34, -2) + P('M7 -1Q19 22 32 -1Z', DARK, 2.6) + E(20, 7, 6, 3.5, CORAL);
        s += K.live('flap', L('M36 6Q52 12 58 -2', K.ink(), 12) + L('M36 6Q52 12 58 -2', W, 6) + C(59, -5, 7, W, 2.8));
        return s + L('M-62 22h-6M-60 36h-8', K.ink(), 3);
      }
    },
    picture: function () {
      var s = R(1, 1, 158, 20, SKY) + R(1, 14, 158, 24, STAND) + crowd(14, 150, 33, 0.4) + P('M1 37H159V95H1Z', GRASS, 2.4) + R(1, 62, 158, 12, GRASS2);
      s += net(8, 46, 66, 38) + hedgehog(41, 85, 0.36) + ball(102, 74, 0.45) + teapot(138, 90, 0.42) + cone(72, 93, 0.36);
      return s;
    },
    winnerBack: function () {
      return R(1, 1, 158, 14, SKY) + R(1, 14, 158, 30, STAND) + crowd(14, 150, 38, 0.45) + P('M1 44H159V190H1Z', GRASS, 2.4) + R(1, 76, 158, 30, GRASS2) + R(1, 136, 158, 30, GRASS2) +
        flag(9, 176, 0.8, CORAL) + flag(143, 176, 0.8, TEAL);
    },
    winnerFront: function () {
      return P('M1.5 180H158.5V199H1.5Z', GRASS, 2.4) + teapot(28, 196, 0.38) + ball(134, 184, 0.36) + cone(60, 196, 0.3) + cone(102, 196, 0.3);
    },
    // a kit bag with a stripe in the sender's colour
    junk: function (g, x, y, s, color, symbolPath, u, lw) {
      var p = lw / 2, w = s - lw, thin = Math.max(1, lw * 0.6);
      K.box2(g, x + p, y + p, w, w, s * 0.24, '#F6932E', 0);
      K.rect(g, x + u(0.18), y + u(0.14), u(0.64), Math.max(1, u(0.07)), '#0B2E1A');
      K.rect(g, x + lw, y + u(0.4), s - 2 * lw, u(0.36), color);
      K.rect(g, x + lw, y + u(0.33), s - 2 * lw, Math.max(1, u(0.05)), '#FFFFFF');
      K.rect(g, x + lw, y + u(0.79), s - 2 * lw, Math.max(1, u(0.05)), '#FFFFFF');
      K.box2(g, x + p, y + p, w, w, s * 0.24, null, lw, K.ink());
      K.box2(g, x + u(0.42), y + u(0.1), u(0.16), u(0.16), u(0.05), '#FFD83D', thin, K.ink());
      if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.58), u(0.42));
    },
    // turf with a white line
    solid: function (g, x, y, s, col, u) {
      var a = (col | 0) % 2;
      if (a) K.rect(g, x, y, s, s, '#63B761');
      K.rect(g, x, y + u(0.42), s, u(0.16), '#FFFFFF');
      K.poly(g, [x + u(0.14), y + u(0.34), x + u(0.2), y + u(0.14), x + u(0.26), y + u(0.3), x + u(0.34), y + u(0.18), x + u(0.36), y + u(0.34)], '#2F7D3A');
      K.poly(g, [x + u(0.6), y + u(0.86), x + u(0.66), y + u(0.66), x + u(0.72), y + u(0.82), x + u(0.8), y + u(0.7), x + u(0.82), y + u(0.86)], '#2F7D3A');
    }
  };
});
