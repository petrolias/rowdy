/* The frame shared by the country themes: a country file gives its colours, monument, four props and pet,
   and this draws every picture from them. make(K, H) returns:
   { id, name, sky, line, ground, ground2, house, accent, accent2, ink, wallInk, boardA, boardB,
     monument(x, y, s)  stands on y, about 260 x 260 at s = 1,
     props: four fn(x, y, s), stand on y, about 60 to 90 tall,
     sky2()             optional, in the 1200 x 800 backdrop,
     pet }
   H has the pencils every country uses: eye, face, cloud, sun, hill, palm. */
(function () {
  'use strict';
  var W = '#FFFFFF', CHEEK = '#FF8E9E';

  RowdyScenes.addCountry = function (make) {
    RowdyScenes.add(function (K) {
      var P = K.P, L = K.L, R = K.R, C = K.C, E = K.E, G = K.G;
      function f(v) { return Math.round(v * 10) / 10; }
      var H = {
        eye: function (x, y, r) { return C(x, y, r, W, 2.2) + C(x + r * 0.2, y + r * 0.1, r * 0.55, K.ink()) + C(x + r * 0.4, y - r * 0.2, r * 0.2, W); },
        // two eyes, a smile and pink cheeks, centred on x,y; about 36 wide at s = 1
        face: function (x, y, s) {
          return G(x, y, s, H.eye(-8, -3, 6) + H.eye(8, -3, 6) + L('M-6 7q6 7 12 0', K.ink(), 2.6) + E(-15, 6, 4.5, 3, CHEEK) + E(15, 6, 4.5, 3, CHEEK));
        },
        cloud: function (x, y, s) {
          return G(x, y, s, P('M-50 14C-72 12 -68 -16 -44 -14C-42 -38 -8 -40 0 -20C14 -36 44 -28 40 -8C66 -10 66 16 46 14Z', W, 3));
        },
        sun: function (x, y, r) {
          var o = '', i, a;
          for (i = 0; i < 8; i++) { a = i * Math.PI / 4; o += L('M' + f(x + Math.cos(a) * r * 1.3) + ' ' + f(y + Math.sin(a) * r * 1.3) + 'L' + f(x + Math.cos(a) * r * 1.65) + ' ' + f(y + Math.sin(a) * r * 1.65), '#F6A823', 6); }
          return o + C(x, y, r, '#FFD83D', 3) + H.face(x, y + 2, r / 28);
        },
        // a round hill whose foot is on y
        hill: function (x, y, w, h, col) { return P('M' + (x - w / 2) + ' ' + y + 'C' + (x - w / 4) + ' ' + (y - h * 1.33) + ' ' + (x + w / 4) + ' ' + (y - h * 1.33) + ' ' + (x + w / 2) + ' ' + y + 'Z', col, 3); },
        palm: function (x, y, s) {
          var leaf = 'M0 -74Q-24 -100 -50 -74Q-24 -82 0 -74Q-32 -66 -36 -44Q-14 -64 0 -74Q24 -100 50 -74Q24 -82 0 -74Q32 -66 36 -44Q14 -64 0 -74Q-12 -100 6 -108Q10 -92 0 -74Z';
          return G(x, y, s, P('M-9 0Q-2 -40 -5 -74H5Q10 -40 9 0Z', '#B97F45', 3) + L('M-7 -18h13M-5 -36h11M-4 -54h9', K.ink(), 2) + K.live('wag', P(leaf, '#4FA94D', 3)) + C(-7, -68, 6, '#8A5A33', 2.4) + C(7, -68, 6, '#8A5A33', 2.4));
        }
      };
      var c = make(K, H), m = c.monument, p = c.props;

      function sky2() { return c.sky2 ? c.sky2() : ''; }
      // a string of little pennants, in the colours of the place
      function pennants(x1, x2, y, n) {
        var w = (x2 - x1) / n, o = L('M' + x1 + ' ' + y + 'Q' + f((x1 + x2) / 2) + ' ' + (y + 26) + ' ' + x2 + ' ' + y, K.ink(), 2.5), i, t, px, py, cols = [c.accent, c.accent2, W];
        for (i = 0; i < n; i++) {
          t = (i + 0.5) / n; px = x1 + (x2 - x1) * t; py = y + 52 * t * (1 - t);
          o += P('M' + f(px - w * 0.3) + ' ' + f(py) + 'h' + f(w * 0.6) + 'L' + f(px) + ' ' + f(py + w * 0.6) + 'Z', cols[i % 3], 2.4);
        }
        return o;
      }
      function ground(x1, x2, y, foot, step) {
        var d = 'M' + x1 + ' ' + y, x;
        for (x = x1; x < x2; x += step) d += 'q' + step / 4 + ' -10 ' + step / 2 + ' 0t' + step / 2 + ' 0';
        return P(d + 'V' + foot + 'H' + x1 + 'Z', c.ground, 3.5);
      }
      function tufts(list) {
        return list.map(function (t) { return E(t[0], t[1], 14, 5, c.ground2); }).join('');
      }

      return {
        id: c.id, name: c.name, group: 'countries',
        tokens: { wall: c.sky, wallLine: c.line, wallInk: c.wallInk, ink: c.ink, boardA: c.boardA, boardB: c.boardB,
          ghost: c.wallInk, shutterA: c.accent, shutterB: c.accent2, junk: '#B9824F', junkEdge: '#E2B27C', solidA: '#9AA4AE',
          solidB: '#C9D0D6', fog: '#F8FBFC', button: '#FFF8E8', buttonInk: c.ink, chosen: '#FFD83D', chosenInk: c.ink, dark: false },
        look: { frame: c.accent, inside: c.boardA, stripe: c.boardB, sill: c.accent2, under: c.ground2 },
        awningHeight: 50,
        awningTop: function (w, h, ol) {
          var s = L('M' + ol + ' ' + f(h * 0.14) + 'H' + (w - ol), W, Math.max(1.5, h * 0.07));
          if (h >= 30) s += K.star(w * 0.1, h * 0.38, f(h * 0.14), W) + K.star(w * 0.9, h * 0.38, f(h * 0.14), W);
          return s;
        },
        // two shutters with a sleeping face
        closed: function (x, y, w, h) {
          var cx = x + w / 2, cy = y + h * 0.55, s = R(x, y, w, h, c.accent, 3, 4), i;
          for (i = 1; i < 7; i++) s += L('M' + (x + 8) + ' ' + f(y + i * h / 7) + 'H' + (x + w - 8), c.accent2, 5);
          s += L('M' + cx + ' ' + y + 'v' + h, K.ink(), 3) + C(cx, cy, 30, c.boardA, 3);
          s += L('M' + (cx - 17) + ' ' + (cy - 6) + 'q7 7 14 0M' + (cx + 3) + ' ' + (cy - 6) + 'q7 7 14 0M' + (cx - 6) + ' ' + (cy + 11) + 'q6 5 12 0', K.ink(), 2.8);
          return s + E(cx - 19, cy + 7, 5, 3.5, CHEEK) + E(cx + 19, cy + 7, 5, 3.5, CHEEK);
        },
        back: function () {
          var s = R(-400, -400, 1520, 1100, c.sky) + G(0, 0, 0.6, sky2()), x;
          s += m(360, 58, 0.21);
          s += R(18, 48, 684, 230, c.house, 3) + R(10, 44, 700, 12, c.accent2, 3, 4);
          for (x = 48; x < 700; x += 78) s += L('M' + x + ' 70h18M' + (x + 30) + ' 260h18', c.boardB, 4);
          return s + pennants(18, 196, 8, 6) + pennants(524, 702, 8, 6);
        },
        front: function () {
          var s = P('M-400 268H1120V700H-400Z', c.ground, 3);
          s += tufts([[70, 284], [150, 292], [240, 280], [320, 290], [410, 282], [480, 294], [580, 284], [660, 292]]);
          return s + p[0](26, 298, 0.62) + p[1](192, 298, 0.62) + p[2](528, 298, 0.62) + p[3](692, 298, 0.62) + m(360, 296, 0.17);
        },
        picture: function () {
          return G(0, 0, 0.1334, sky2()) + P('M1 82Q40 76 80 82T159 82V95H1Z', c.ground, 2.4) + m(80, 87, 0.32) + p[0](18, 93, 0.34) + p[2](143, 93, 0.34);
        },
        winnerBack: function () {
          return H.cloud(34, 32, 0.34) + H.cloud(128, 22, 0.28) + pennants(2, 158, 4, 7) + P('M1 172Q40 162 80 172T159 172V199H1Z', c.ground, 2.4) + m(80, 176, 0.52);
        },
        winnerFront: function () {
          return P('M1.5 186Q40 180 80 186T158.5 186V199H1.5Z', c.ground, 2.4) + p[0](24, 197, 0.44) + p[1](136, 197, 0.44);
        },
        confetti: function (k, x, y, rot, col) {
          var cols = [c.accent, c.accent2, '#FFD83D', W];
          return G(x, y, 1, k % 3 ? R(-5, -3, 10, 6, cols[k % 4], 1.8, 1) : K.star(0, 0, 8, cols[k % 4]), rot);
        },
        backdrop: function () {
          var s = R(-10, -10, 1220, 820, c.sky) + sky2();
          s += H.hill(1060, 710, 420, 170, c.ground2) + m(1045, 615, 0.6);
          s += ground(-20, 1220, 694, 810, 124);
          s += m(172, 712, 1.2);
          s += pennants(-10, 410, 8, 11) + pennants(392, 808, 8, 11) + pennants(790, 1210, 8, 11);
          s += tufts([[60, 762], [250, 778], [380, 730], [520, 786], [700, 776], [860, 734], [990, 784], [1150, 760]]);
          s += p[0](935, 752, 1.6) + p[1](1110, 742, 1.6) + p[2](278, 776, 1.3) + p[3](58, 772, 1.3);
          s += m(600, 757, 0.42) + p[3](433, 775, 0.9) + p[0](504, 788, 0.85) + p[1](700, 786, 0.85) + p[2](777, 775, 0.9);
          return s;
        },
        pet: c.pet,
        // a suitcase with a stripe and a sticker in the sender's colour
        junk: function (g, x, y, s, color, symbolPath, u, lw) {
          var thin = Math.max(1, lw * 0.6), p2 = lw / 2;
          K.box2(g, x + u(0.32), y + p2, u(0.36), u(0.24), u(0.08), null, Math.max(1.5, u(0.08)), K.ink());
          K.box2(g, x + p2, y + u(0.18), s - lw, s - u(0.18) - p2, s * 0.14, '#B9824F', 0);
          K.rect(g, x + lw, y + u(0.3), s - 2 * lw, u(0.14), color);
          K.box2(g, x + u(0.24), y + u(0.46), u(0.52), u(0.44), u(0.2), color, thin, K.ink());
          K.box2(g, x + p2, y + u(0.18), s - lw, s - u(0.18) - p2, s * 0.14, null, lw, K.ink());
          if (s >= 20) K.mark(g, symbolPath, color, x + s / 2, y + u(0.68), u(0.34));
        },
        // paving stones
        solid: function (g, x, y, s, col, u) {
          var a = (col | 0) % 2;
          K.box2(g, x + u(0.06), y + u(0.1), u(a ? 0.5 : 0.36), u(0.36), u(0.1), '#C9D0D6', 0);
          K.box2(g, x + u(a ? 0.62 : 0.48), y + u(0.1), u(a ? 0.32 : 0.46), u(0.36), u(0.1), '#DDE2E6', 0);
          K.box2(g, x + u(0.06), y + u(0.54), u(a ? 0.34 : 0.56), u(0.36), u(0.1), '#DDE2E6', 0);
          K.box2(g, x + u(a ? 0.46 : 0.68), y + u(0.54), u(a ? 0.48 : 0.26), u(0.36), u(0.1), '#C9D0D6', 0);
        }
      };
    });
  };
})();
