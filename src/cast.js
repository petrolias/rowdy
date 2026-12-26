/* Rowdy - cast. Twelve noisy neighbours: chunky joined-square bodies, bottle-ink outlines, one costume or prop each.
   Plain SVG markup, no ids, no gradients. See V2.md section 2. */
(function () {
  'use strict';

  var INK = '#0E3B32', WHITE = '#FFFFFF';

  // ink = text colour on color; light = the second colour of the awning pattern
  var LIST = [
    { id: 'moon', name: 'Moon', color: '#1D4FB8', ink: WHITE, light: '#4F7ED6', pattern: 'stripes' },
    { id: 'bolt', name: 'Bolt', color: '#FFC928', ink: INK, light: '#FFE27F', pattern: 'chevrons' },
    { id: 'clover', name: 'Clover', color: '#7FE0C0', ink: INK, light: '#C2F3E2', pattern: 'dots' },
    { id: 'fish', name: 'Fish', color: '#D93A2B', ink: WHITE, light: '#EA6E5F', pattern: 'scallops' },
    { id: 'yiayia', name: 'Yiayia', color: '#7A3E8E', ink: WHITE, light: '#9E62B3', pattern: 'checks' },
    { id: 'robo', name: 'Robo', color: '#8FA3AD', ink: INK, light: '#B9C8CF', pattern: 'bricks' },
    { id: 'yeti', name: 'Yeti', color: '#DDF1FA', ink: INK, light: '#A9D6EA', pattern: 'zigzag' },
    { id: 'spike', name: 'Spike', color: '#3F8F3A', ink: WHITE, light: '#67B05F', pattern: 'diagonal' },
    { id: 'inky', name: 'Inky', color: '#F27A2A', ink: INK, light: '#FFA766', pattern: 'waves' },
    { id: 'donut', name: 'Donut', color: '#F28BB8', ink: INK, light: '#FFC0DA', pattern: 'hearts' },
    { id: 'kiki', name: 'Kiki', color: '#FFF1D6', ink: INK, light: '#F2C879', pattern: 'stars' },
    { id: 'zog', name: 'Zog', color: '#B6E03A', ink: INK, light: '#D8F288', pattern: 'rings' }
  ];
  var DEFAULT = ['moon', 'bolt', 'clover', 'fish'];
  var BY_ID = {};
  LIST.forEach(function (c) { BY_ID[c.id] = c; });

  function get(id) { return Object.prototype.hasOwnProperty.call(BY_ID, id) ? BY_ID[id] : LIST[0]; }

  /* ------------------------------------------------------------------ symbols: one evenodd path, 24 grid */

  var SYMBOLS = {
    moon: 'M15.5 2.2A10.2 10.2 0 1 0 21.8 17.6A8.6 8.6 0 0 1 15.5 2.2Z',
    bolt: 'M13.5 1.5L4 13.8H10.2L8.5 22.5L20 9.6H13.2L17 1.5Z',
    clover: 'M12 2C14.6 2 16.6 4 16.6 6.6C16.6 7.9 16.1 9 15.3 9.8C15.9 9.3 16.5 9 17.2 9C19.7 9 21.8 11.1 21.8 13.6S19.7 18.2 17.2 18.2C15.5 18.2 14.1 17.3 13.3 16C13.6 19 15 21 16.5 22H9.5C11 21 10.4 19 10.7 16C9.9 17.3 8.5 18.2 6.8 18.2C4.3 18.2 2.2 16.1 2.2 13.6S4.3 9 6.8 9C7.5 9 8.1 9.3 8.7 9.8C7.9 9 7.4 7.9 7.4 6.6C7.4 4 9.4 2 12 2Z',
    fish: 'M1.8 12C5 5.5 11 4.2 15.6 9.4L22.4 4.8V19.2L15.6 14.6C11 19.8 5 18.5 1.8 12ZM5.6 10.8a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0Z',
    // slipper
    yiayia: 'M1.5 15.5C1.5 11.5 5 10.2 8.5 10C11 6 16 4 19.5 7C23 10 23 14 22.5 16.5H1.5ZM11.5 10.6C13.5 8.4 16.5 7.8 18.6 9.4C16.5 11.4 13.6 11.8 11.5 10.6ZM1.5 18.5H22.5V21.5H1.5Z',
    // robot head
    robo: 'M10.5 6.2V4.6A2.4 2.4 0 1 1 13.5 4.6V6.2H20V10H22.5V17H20V22H4V17H1.5V10H4V6.2ZM7 10V14H10.5V10ZM13.5 10V14H17V10ZM7.5 17V19.5H16.5V17Z',
    // big foot
    yeti: 'M12 9C17 9 19.5 12 18.5 15.5C17.5 18 18 22.5 12.5 22.5C7 22.5 7.5 18.5 6 16C4 12.5 7 9 12 9ZM2 7a2.3 2.6 0 1 0 4.6 0a2.3 2.6 0 1 0 -4.6 0ZM7.2 4a2.3 2.6 0 1 0 4.6 0a2.3 2.6 0 1 0 -4.6 0ZM12.8 4a2.3 2.6 0 1 0 4.6 0a2.3 2.6 0 1 0 -4.6 0ZM18 7a2.1 2.4 0 1 0 4.2 0a2.1 2.4 0 1 0 -4.2 0Z',
    // cactus
    spike: 'M8.5 22.5V16H6C3.5 16 2 14.5 2 12V8.5C2 6 6 6 6 8.5V12H8.5V5C8.5 .5 15.5 .5 15.5 5V9.5H18V6C18 3.5 22 3.5 22 6V9.5C22 12 20.5 13.5 18 13.5H15.5V22.5Z',
    // octopus
    inky: 'M12 1.8C17.5 1.8 20.5 5.5 20.5 10.5C20.5 13 19.5 14.5 20 16.5C20.5 18 22 18 23 16.5C23.5 21 18.5 23 16.5 19.5C16 22.8 12.8 22.8 12 19.8C11.2 22.8 8 22.8 7.5 19.5C5.5 23 .5 21 1 16.5C2 18 3.5 18 4 16.5C4.5 14.5 3.5 13 3.5 10.5C3.5 5.5 6.5 1.8 12 1.8ZM6.8 10a2 2.4 0 1 0 4 0a2 2.4 0 1 0 -4 0ZM13.2 10a2 2.4 0 1 0 4 0a2 2.4 0 1 0 -4 0Z',
    // bitten donut
    donut: 'M12 2Q13.6 2 14.9 2.4Q14.6 6 17.6 6.4Q18 9.8 21.7 9.1Q22 10.5 22 12A10 10 0 1 1 12 2ZM8.3 12a3.7 3.7 0 1 0 7.4 0a3.7 3.7 0 1 0 -7.4 0Z',
    // cracked egg
    kiki: 'M12 1.5C16 1.5 19 6 20.2 10.5L16.5 9L14 12L11 9L8 12.2L3.8 10.5C5 6 8 1.5 12 1.5ZM3.4 13.5L8 15.3L11 12.2L14 15.2L16.6 12.2L20.7 13.8C21 19 17 22.5 12 22.5S3 19 3.4 13.5Z',
    // flying saucer
    zog: 'M7 10C7 5.5 9 3 12 3S17 5.5 17 10C20.5 11 23 12.5 23 14.5C23 17 18 18.6 12 18.6S1 17 1 14.5C1 12.5 3.5 11 7 10ZM4.6 14.3a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM10.5 15.4a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM16.4 14.3a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0ZM5.5 19.5L8 19.8L6.5 22.5H3.8ZM16 19.8L18.5 19.5L20.2 22.5H17.5Z'
  };

  function symbol(id) { return { d: SYMBOLS[get(id).id] }; }

  /* ------------------------------------------------------------------ awning patterns */

  function n1(v) { return Math.round(v * 10) / 10; }

  function at(o) {
    var s = '';
    for (var k in o) if (o[k] !== undefined && o[k] !== 0 || k === 'x' || k === 'y' || k === 'cx' || k === 'cy') s += ' ' + k + '="' + o[k] + '"';
    return s;
  }
  function stroke(sw) {
    return sw ? ' stroke="' + INK + '" stroke-width="' + n1(sw) + '" stroke-linejoin="round" stroke-linecap="round"' : '';
  }
  function P(d, fill, sw) { return '<path d="' + d + '" fill="' + fill + '"' + stroke(sw) + '/>'; }
  function L(d, color, sw) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + n1(sw) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function R(x, y, w, h, fill, sw, rx) {
    return '<rect' + at({ x: n1(x), y: n1(y), width: n1(w), height: n1(h), rx: rx }) + ' fill="' + fill + '"' + stroke(sw) + '/>';
  }
  function C(x, y, r, fill, sw) { return '<circle' + at({ cx: n1(x), cy: n1(y), r: n1(r) }) + ' fill="' + fill + '"' + stroke(sw) + '/>'; }
  function E(x, y, rx, ry, fill, sw) {
    return '<ellipse' + at({ cx: n1(x), cy: n1(y), rx: n1(rx), ry: n1(ry) }) + ' fill="' + fill + '"' + stroke(sw) + '/>';
  }
  function G(x, y, inner, rot, scale) {
    return '<g transform="translate(' + n1(x) + ' ' + n1(y) + ')' + (rot ? ' rotate(' + rot + ')' : '') +
      (scale && scale !== 1 ? ' scale(' + scale + ')' : '') + '">' + inner + '</g>';
  }

  // the pattern (background included) for a w x h area with its top left at 0,0, cut at the edges
  function paintPattern(id, w, h) {
    var c = get(id), col = c.light;
    w = Math.max(1, +w || 100);
    h = Math.max(1, +h || 30);
    var s = '<svg x="0" y="0" width="' + n1(w) + '" height="' + n1(h) + '" viewBox="0 0 ' + n1(w) + ' ' + n1(h) + '" overflow="hidden">' + R(0, 0, w, h, c.color);
    var x, y, k, a, row;
    if (c.pattern === 'stripes') {
      var n = Math.max(3, Math.round(w / Math.max(11, h)));
      for (k = 1; k < n; k += 2) s += R(k * w / n, 0, w / n, h, col);
    } else if (c.pattern === 'chevrons') {
      a = Math.max(14, Math.min(h * 1.25, 30));
      for (x = -a * 0.4; x < w + a; x += a) s += L('M' + n1(x) + ' -2L' + n1(x + h * 0.42) + ' ' + n1(h / 2) + 'L' + n1(x) + ' ' + n1(h + 2), col, Math.max(3.5, a * 0.27));
    } else if (c.pattern === 'dots') {
      a = Math.max(11, Math.min(h * 0.66, 22));
      for (y = h * 0.24, row = 0; y < h + a; y += a * 0.78, row++) for (x = (row % 2) * a / 2 + 4; x < w + a; x += a) s += C(x, y, a * 0.24, col);
    } else if (c.pattern === 'scallops') {
      a = Math.max(12, Math.min(h * 0.9, 26));
      for (y = a * 0.05, row = 0; y < h + a; y += a * 0.46, row++) for (x = (row % 2) * a / 2 - a; x < w + a; x += a) {
        s += L('M' + n1(x) + ' ' + n1(y) + 'a' + n1(a / 2) + ' ' + n1(a * 0.45) + ' 0 0 0 ' + n1(a) + ' 0', col, Math.max(2, a * 0.13));
      }
    } else if (c.pattern === 'checks') {
      a = Math.max(6, Math.min(h / 3, 12));
      for (y = 0, row = 0; y < h; y += a, row++) for (x = (row % 2) * a; x < w; x += a * 2) s += R(x, y, a, a, col);
    } else if (c.pattern === 'bricks') {
      a = Math.max(6, Math.min(h / 3, 12));
      for (y = a, row = 0; y < h + a; y += a, row++) {
        s += L('M0 ' + n1(y) + 'H' + n1(w), col, a * 0.18);
        for (x = (row % 2) * a; x < w; x += a * 2) s += L('M' + n1(x) + ' ' + n1(y - a) + 'v' + n1(a), col, a * 0.18);
      }
    } else if (c.pattern === 'zigzag') {
      a = Math.max(8, Math.min(h / 2.2, 16));
      for (y = a * 0.3; y < h + a; y += a) {
        var d = 'M' + n1(-a) + ' ' + n1(y);
        for (x = -a, k = 0; x < w + a; x += a / 2, k++) d += 'L' + n1(x + a / 2) + ' ' + n1(y + (k % 2 ? 0 : a / 2));
        s += L(d, col, a * 0.28);
      }
    } else if (c.pattern === 'diagonal') {
      a = Math.max(10, Math.min(h * 0.6, 18));
      for (x = -h; x < w + a; x += a) s += L('M' + n1(x) + ' ' + n1(h + 2) + 'L' + n1(x + h + 4) + ' -2', col, a * 0.36);
    } else if (c.pattern === 'waves') {
      a = Math.max(8, Math.min(h / 2.2, 16));
      for (y = a * 0.55; y < h + a; y += a) {
        var q = 'M' + n1(-a) + ' ' + n1(y) + 'q' + n1(a / 2) + ' ' + n1(-a * 0.55) + ' ' + n1(a) + ' 0';
        for (x = 0; x < w + a; x += a) q += 't' + n1(a) + ' 0';
        s += L(q, col, a * 0.26);
      }
    } else if (c.pattern === 'rings') {
      a = Math.max(11, Math.min(h * 0.66, 22));
      for (y = a * 0.4, row = 0; y < h + a; y += a * 0.8, row++) for (x = (row % 2) * a / 2 + 4; x < w + a; x += a) {
        s += '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(a * 0.27) + '" fill="none" stroke="' + col + '" stroke-width="' + n1(a * 0.15) + '"/>';
      }
    } else {
      var shape = c.pattern === 'hearts'
        ? 'M0 5C-6 1 -6 -4.5 -2.8 -4.8Q-.8 -4.8 0 -2.6Q.8 -4.8 2.8 -4.8C6 -4.5 6 1 0 5Z'
        : 'M0 -6L1.7 -2L6 -1.8L2.7 1L3.8 5.2L0 2.8L-3.8 5.2L-2.7 1L-6 -1.8L-1.7 -2Z';
      a = Math.max(11, Math.min(h * 0.7, 20));
      for (y = a * 0.45, row = 0; y < h + a; y += a * 0.82, row++) for (x = (row % 2) * a / 2 + 4; x < w + a; x += a) s += G(x, y, P(shape, col), 0, n1(a / 16));
    }
    return s + '</svg>';
  }

  /* ------------------------------------------------------------------ figure parts */

  // joined squares. cells are [col,row]; x,y top left, s square size
  function body(cells, x, y, s, fill, light, dark) {
    var k, c, out = '', has = {}, ol = 3.8, t = Math.max(2.5, s * 0.1);
    for (k = 0; k < cells.length; k++) has[cells[k][0] + ',' + cells[k][1]] = 1;
    for (k = 0; k < cells.length; k++) out += R(x + cells[k][0] * s, y + cells[k][1] * s, s, s, INK, ol * 2);
    for (k = 0; k < cells.length; k++) out += R(x + cells[k][0] * s - 0.4, y + cells[k][1] * s - 0.4, s + 0.8, s + 0.8, fill);
    for (k = 0; k < cells.length; k++) {
      c = cells[k];
      var cx = x + c[0] * s, cy = y + c[1] * s;
      var up = has[c[0] + ',' + (c[1] - 1)], lf = has[(c[0] - 1) + ',' + c[1]], rt = has[(c[0] + 1) + ',' + c[1]], dn = has[c[0] + ',' + (c[1] + 1)];
      if (!up) out += R(cx + (lf ? 0 : 1.5), cy + 1.5, s - (lf ? 0 : 1.5) - (rt ? 0 : 1.5), t, light);
      if (!lf) out += R(cx + 1.5, cy + (up ? 0 : 1.5), t, s - (up ? 0 : 1.5) - (dn ? 0 : 1.5), light);
      if (!rt) out += R(cx + s - t - 1, cy + (up ? 0 : t + 1.5), t, s - (up ? 0 : t + 1.5), dark);
    }
    return out;
  }

  // thick outlined limb with a round mitten at the end
  function arm(d, hx, hy, fill) { return L(d, INK, 13.5) + L(d, fill, 7.5) + C(hx, hy, 6.8, fill, 3.2); }

  /* Eyes and mouth. o: {x,y (between the eyes), dx, rx, ry, line, lid, mouth (y), mw, lx, ly, one (single eye)} */
  function eyes(o, kind) {
    var s = '', side, x, rx = o.rx || 7, ry = o.ry || 8.4, line = o.line || INK;
    var sides = o.one ? [0] : [-1, 1];
    for (var i = 0; i < sides.length; i++) {
      side = sides[i];
      x = o.x + side * (o.dx || 9);
      if (kind === 'joy') {
        s += L('M' + n1(x - rx * 0.85) + ' ' + n1(o.y + ry * 0.3) + 'q' + n1(rx * 0.85) + ' ' + n1(-ry * 1.15) + ' ' + n1(rx * 1.7) + ' 0', line, Math.max(3.4, rx * 0.36));
      } else if (kind === 'sleep') {
        s += L('M' + n1(x - rx * 0.8) + ' ' + n1(o.y - 1) + 'q' + n1(rx * 0.8) + ' ' + n1(ry * 0.7) + ' ' + n1(rx * 1.6) + ' 0', line, 3);
      } else {
        var small = kind === 'panic' ? 0.55 : 1;
        var lx = o.lx === undefined ? 0 : o.lx, ly = o.ly === undefined ? ry * 0.2 : o.ly;
        if (kind === 'sad') ly = ry * 0.34;
        s += E(x, o.y, rx, ry, WHITE, 2.6);
        s += C(x + lx, o.y + ly, rx * 0.5 * small, INK);
        if (rx > 4) s += C(x + lx - rx * 0.16 * small, o.y + ly - rx * 0.2 * small, Math.max(1, rx * 0.17 * small), WHITE);
        if (kind === 'smug') {
          s += P('M' + n1(x - rx) + ' ' + n1(o.y - 1) + 'A' + n1(rx) + ' ' + n1(ry) + ' 0 0 1 ' + n1(x + rx) + ' ' + n1(o.y - 1) + 'Z', o.lid || '#F2882E', 2.6);
        }
      }
      // brows: worried for sad and panic, raised for gasp
      var by = o.y - ry - 3.5;
      if (kind === 'sad') s += L('M' + n1(x - rx * 0.8) + ' ' + n1(by + (side < 0 ? 3.5 : -1.5)) + 'L' + n1(x + rx * 0.8) + ' ' + n1(by + (side > 0 ? 3.5 : -1.5)), line, 3);
      else if (kind === 'gasp' || kind === 'panic') s += L('M' + n1(x - rx * 0.8) + ' ' + n1(by) + 'q' + n1(rx * 0.8) + ' -4 ' + n1(rx * 1.6) + ' 0', line, 2.6);
    }
    return s;
  }

  function mouth(x, y, w, kind, line) {
    line = line || INK;
    var h = w / 2;
    if (kind === 'grin') {
      return P('M' + n1(x - h) + ' ' + n1(y - 2) + 'Q' + n1(x) + ' ' + n1(y - 0.5) + ' ' + n1(x + h) + ' ' + n1(y - 3) +
        'Q' + n1(x + h * 0.6) + ' ' + n1(y + h) + ' ' + n1(x - 1) + ' ' + n1(y + h * 0.8) + 'Q' + n1(x - h * 0.75) + ' ' + n1(y + h * 0.6) + ' ' + n1(x - h) + ' ' + n1(y - 2) + 'Z', INK, 2.2) +
        R(x - h * 0.4, y - 1.3, h * 0.65, Math.max(2.6, w * 0.19), WHITE, 0, 1);
    }
    if (kind === 'joy') {
      return P('M' + n1(x - h * 1.15) + ' ' + n1(y - 2) + 'H' + n1(x + h * 1.15) + 'C' + n1(x + h) + ' ' + n1(y + w * 0.85) + ' ' + n1(x - h) + ' ' + n1(y + w * 0.85) + ' ' + n1(x - h * 1.15) + ' ' + n1(y - 2) + 'Z', INK, 2.4) +
        E(x, y + w * 0.43, h * 0.5, w * 0.14, '#F0758F');
    }
    if (kind === 'sad') return L('M' + n1(x - h * 0.75) + ' ' + n1(y + 5) + 'Q' + n1(x) + ' ' + n1(y - 4) + ' ' + n1(x + h * 0.75) + ' ' + n1(y + 5), line, 3);
    if (kind === 'gasp') return E(x, y + 2, w * 0.22, w * 0.27, INK, 1.6);
    if (kind === 'yawn') return E(x + 1, y + 2, w * 0.28, w * 0.36, INK) + E(x + 1, y + 2 + w * 0.17, w * 0.17, w * 0.12, '#F78FC4');
    if (kind === 'smug') return L('M' + n1(x - h * 0.6) + ' ' + n1(y + 2) + 'q' + n1(h * 0.7) + ' ' + n1(h * 0.55) + ' ' + n1(h * 1.35) + ' ' + n1(-h * 0.25), line, 2.8);
    return L('M' + n1(x - h * 0.6) + ' ' + n1(y) + 'Q' + n1(x) + ' ' + n1(y + h * 0.7) + ' ' + n1(x + h * 0.6) + ' ' + n1(y), line, 2.8);
  }

  function cheeks(x, y, dx) { return E(x - dx, y, 4.8, 3.2, '#F0758F') + E(x + dx, y, 4.8, 3.2, '#F0758F'); }
  function tear(x, y) { return P('M' + x + ' ' + y + 'q6 8 3.4 11q-3.4 3 -6.8 0q-2.600 -3 3.400 -11Z', '#7FCBF2', 2); }

  /* ------------------------------------------------------------------ the twelve. Box 120 x 110, feet on y = 110 */

  var FIGURES = {
    // the yellow T, the box lobber
    moon: function (mood) {
      var f = '#FFDD55', s = '';
      if (mood === 'happy') s += arm('M22 90Q2 74 13 38', 13, 35, f) + arm('M98 90Q118 74 107 38', 107, 35, f);
      else if (mood === 'idle') s += arm('M96 92Q118 76 108 38', 108, 34, f);
      s += body([[1, 0], [0, 1], [1, 1], [2, 1]], 9, 42, 34, f, '#FFF1A6', '#E3B62B');
      if (mood === 'idle') s += eyes({ x: 60, y: 62, lx: 2, ly: -0.5 }, 'open') + mouth(60, 77, 18, 'grin') + cheeks(60, 73, 21);
      else if (mood === 'happy') s += eyes({ x: 60, y: 61, ly: -0.5 }, 'open') + mouth(60, 76, 20, 'joy') + cheeks(60, 73, 21);
      else s += eyes({ x: 60, y: 62 }, 'sad') + mouth(60, 80, 18, 'sad') + tear(79, 70) + arm('M22 92Q8 98 10 104', 10, 103, f) + arm('M98 92Q112 98 110 104', 110, 103, f);
      return s;
    },
    // the purple L who sees it coming
    bolt: function (mood) {
      var f = '#6B2E7E', s = '';
      if (mood === 'happy') s += arm('M40 46Q14 38 18 14', 18, 13, f) + arm('M60 40Q104 40 102 12', 102, 12, f);
      s += body([[0, 0], [0, 1], [0, 2], [1, 2]], 30, 8, 34, f, '#9551AB', '#4C1D5C');
      var o = { x: 47, y: 26, line: WHITE, ly: -0.5 };
      if (mood === 'idle') {
        o.lx = -2; o.ly = -2;
        s += eyes(o, 'gasp') + mouth(47, 41, 18, 'gasp') + arm('M34 62Q10 66 16 88', 16, 89, f) + arm('M62 80Q92 66 100 82', 100, 83, f);
      } else if (mood === 'happy') s += eyes(o, 'open') + mouth(47, 40, 20, 'joy');
      else s += eyes(o, 'sad') + mouth(47, 43, 18, 'sad', WHITE) + tear(65, 34) + arm('M36 58Q18 72 20 96', 20, 97, f) + arm('M62 60Q80 70 78 88', 78, 89, f);
      return s;
    },
    // the pink S in a nightcap
    clover: function (mood) {
      var f = '#F78FC4', cap = '#7FE0C0', s = '', face = { x: 63, y: 60, line: INK };
      if (mood === 'happy') s += arm('M20 92Q2 80 11 46', 11, 44, f) + arm('M96 56Q116 48 108 20', 108, 18, f);
      s += body([[1, 0], [2, 0], [0, 1], [1, 1]], 9, 42, 34, f, '#FFBFDF', '#D7639F');
      var hat = P('M-22 6C-16 -14 10 -22 26 -6C18 -8 12 -2 12 6Z', cap, 3.4) + C(27, -5, 6.5, WHITE, 3.2) + R(-25, 4, 42, 9, WHITE, 3.2, 4);
      if (mood === 'happy') {
        s += eyes(face, 'joy') + mouth(63, 74, 20, 'joy') + cheeks(63, 70, 21) + G(34, 17, hat, -18) + L('M30 36l-3 6M46 34v7M60 34l3 6', INK, 2.6);
      } else if (mood === 'idle') {
        s += eyes(face, 'sleep') + mouth(63, 71, 18, 'yawn') + G(64, 34, hat, 0) + arm('M80 96Q90 108 98 92', 98, 91, f);
        s += R(92, 82, 19, 19, WHITE, 3, 3) + L('M111 86q8 0 7 6q-1 6 -7 5', INK, 3.2) + R(94.5, 89, 14, 5, cap);
      } else {
        s += eyes(face, 'sad') + mouth(63, 77, 18, 'sad') + tear(82, 66) + G(64, 36, hat, 14);
      }
      return s;
    },
    // the smug orange corner piece
    fish: function (mood) {
      var f = '#F2882E', s = '', face = { x: 45, y: 40, dx: 10, lid: f };
      if (mood === 'happy') s += arm('M32 80Q4 60 13 20', 13, 18, f) + arm('M92 82Q122 68 110 32', 110, 30, f);
      s += body([[0, 0], [0, 1], [1, 1]], 24, 22, 44, f, '#FFB26B', '#C56412');
      if (mood === 'idle') {
        face.lx = 2.4; face.ly = 3;
        s += eyes(face, 'smug') + mouth(46, 56, 20, 'smug') + arm('M94 82Q116 84 104 104', 104, 103, f) + L('M88 36h12l-12 13h12M101 12h9l-9 10h9', INK, 3.4);
      } else if (mood === 'happy') {
        face.ly = -0.5;
        s += eyes(face, 'open') + mouth(45, 55, 22, 'grin') + cheeks(45, 52, 18);
      } else {
        s += eyes(face, 'sad') + mouth(45, 58, 20, 'sad') + tear(62, 47) + arm('M30 80Q14 90 15 102', 15, 102, f) + arm('M94 82Q108 90 106 102', 106, 102, f);
      }
      return s;
    },
    // grandmother: bun, round glasses, apron, slipper at the ready
    yiayia: function (mood) {
      var f = '#7A3E8E', skin = '#FFD2A8', hair = '#C9D2D6', s = '';
      function slipper(x, y, rot) {
        return G(x, y, P('M-9 12C-13 0 -13 -18 0 -19C13 -18 13 0 9 12C6 19 -6 19 -9 12Z', '#E8655A', 3.4) +
          P('M-10.5 -2C-9 -14 9 -14 10.5 -2Q0 -7 -10.5 -2Z', '#FFDD55', 2.8) + C(0, -8, 3, WHITE, 2), rot);
      }
      s += body([[0, 0], [1, 0], [0, 1], [1, 1]], 22, 36, 37, f, '#9E62B3', '#5A2B6A');
      // face, hair and bun
      s += C(59, 12, 11, hair, 3.4) + L('M46 6L72 17', '#D9713F', 3) + L('M52 10q5 -5 11 -2', INK, 2);
      s += R(30, 27, 58, 45, skin, 3.4, 18);
      s += P('M29 44C24 20 44 17 59 19C76 17 94 22 89 44C86 33 76 29 66 33C62 27 54 27 50 33C42 29 32 33 29 44Z', hair, 3.4);
      var eo = { x: 59, y: 47, dx: 12, rx: 6, ry: 6.6 };
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      s += '<g fill="none" stroke="' + INK + '" stroke-width="2.6"><circle cx="47" cy="47" r="10"/><circle cx="71" cy="47" r="10"/><path d="M57 46q2 -3 4 0M37 45l-7 -3M81 45l7 -3"/></g>';
      s += cheeks(59, 60, 22) + mouth(59, 62, 16, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'smug');
      // apron with flowers
      s += P('M42 76H76L84 108H34Z', WHITE, 3) + L('M42 76L34 72M76 76L84 72', WHITE, 3.5);
      s += C(48, 87, 3, '#F78FC4') + C(66, 83, 3, '#F78FC4') + C(58, 98, 3, '#F78FC4') + C(73, 99, 3, '#F78FC4') + C(43, 101, 3, '#F78FC4');
      if (mood === 'idle') s += arm('M92 82Q112 76 107 50', 107, 50, skin) + slipper(105, 30, 24) + arm('M24 82Q8 90 14 102', 14, 101, skin) + L('M84 10l8 -5M88 20l10 -2', INK, 2.8);
      else if (mood === 'happy') s += arm('M92 82Q116 68 108 40', 108, 40, skin) + slipper(108, 21, 8) + arm('M26 82Q4 68 12 40', 12, 38, skin);
      else s += arm('M24 84Q10 94 14 104', 14, 103, skin) + arm('M94 84Q110 90 104 100', 104, 99, skin) + slipper(105, 95, 165) + tear(80, 55);
      return s;
    },
    // a boxy robot with screen eyes and a spanner
    robo: function (mood) {
      var f = '#8FA3AD', lt = '#C3D1D7', dk = '#66808C', s = '';
      function spanner(x, y, rot) {
        return G(x, y, R(-4, -6, 8, 30, lt, 3, 3) + P('M-10 -18Q-14 -6 -4 -3H4Q14 -6 10 -18L5 -15V-9H-5V-15Z', lt, 3), rot);
      }
      // antenna
      var tip = mood === 'sad' ? 'M60 18Q62 6 74 10' : 'M60 18V6';
      s += L(tip, INK, 4) + C(mood === 'sad' ? 76 : 60, mood === 'sad' ? 12 : 7, 6, mood === 'happy' ? '#FFDD55' : '#E8473A', 3);
      s += R(11, 36, 12, 18, dk, 3.4, 3) + R(97, 36, 12, 18, dk, 3.4, 3);
      s += body([[0, 0], [1, 0], [2, 0]], 18, 18, 28, f, lt, dk);
      s += body([[0, 0], [1, 0]], 32, 52, 28, f, lt, dk);
      s += body([[0, 0]], 30, 86, 24, dk, f, '#4A616C') + body([[0, 0]], 66, 86, 24, dk, f, '#4A616C');
      // screen face
      s += R(25, 23, 70, 36, '#D6FBF4', 3.2, 6);
      var eo = { x: 60, y: 35, dx: 16, rx: 7, ry: 7.5, line: INK };
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      if (mood === 'idle') s += R(46, 47, 28, 8, WHITE, 2.4, 2) + L('M53 47v8M60 47v8M67 47v8', INK, 2);
      else s += mouth(60, mood === 'happy' ? 48 : 49, 18, mood === 'happy' ? 'joy' : 'sad');
      // chest panel
      s += R(42, 64, 36, 20, WHITE, 2.8, 3) + C(52, 74, 5.5, lt, 2.4) + L(mood === 'sad' ? 'M52 74l-4 3' : 'M52 74l4 -3', '#D93A2B', 2.4) +
        C(65, 70, 3, '#E8473A', 1.8) + C(72, 70, 3, '#FFDD55', 1.8) + R(62, 76, 13, 4, '#2F8F74', 1.6);
      if (mood === 'idle') s += arm('M34 68Q14 72 14 94', 14, 95, lt) + arm('M86 68Q106 74 106 56', 106, 56, lt) + spanner(107, 40, 18);
      else if (mood === 'happy') s += arm('M34 68Q4 62 10 26', 10, 25, lt) + arm('M86 68Q114 66 108 42', 108, 42, lt) + spanner(108, 25, 30) + L('M38 8l-6 -5M84 8l6 -5', INK, 3);
      else s += arm('M34 68Q18 80 18 100', 18, 100, lt) + arm('M86 68Q102 80 101 100', 101, 100, lt) + spanner(110, 100, 112) + P('M98 70q8 10 4 14q-4 4 -8 0q-3 -4 4 -14Z', '#33393C', 2);
      return s;
    },
    // a shaggy snow lump with horns and an ice lolly
    yeti: function (mood) {
      var f = '#DDF1FA', lt = WHITE, dk = '#A9D6EA', blue = '#8CC3E6', s = '';
      function lolly(x, y, rot, melt) {
        return G(x, y, R(-3, 10, 6, 17, '#D9B182', 2.8, 2) + P('M-11 12V-7Q-11 -18 0 -18Q11 -18 11 -7V12Z', '#F2557A', 3.2) +
          P('M-11 1H11V12H-11Z', '#FFDD55', 2.8) + (melt ? P('M-11 10q3 12 7 4q4 8 8 1q4 9 7 -3Z', '#FFDD55', 2.4) : L('M-5 -12v8', '#FFB3C4', 3)), rot);
      }
      // horns
      s += P('M36 30C20 28 16 14 20 4C24 14 32 18 44 20Z', '#D9B182', 3.4) + P('M84 30C100 28 104 14 100 4C96 14 88 18 76 20Z', '#D9B182', 3.4);
      s += body([[0, 0], [1, 0], [0, 1], [1, 1]], 24, 26, 36, f, lt, dk);
      // fur tufts
      s += P('M38 29L42 14L50 24L58 9L65 23L75 13L81 29Z', f, 3.4) + R(36, 27, 47, 7, f);
      s += P('M25 62l-10 4l9 3l-8 7l9 0zM95 62l10 4l-9 3l8 7l-9 0z', f, 3);
      // feet
      s += E(37, 103, 19, 8.5, blue, 3.4) + E(83, 103, 19, 8.5, blue, 3.4) + L('M29 105v5M38 106v5M82 106v5M91 105v5', INK, 2.6);
      s += R(34, 37, 52, 42, blue, 3, 19);
      var eo = { x: 60, y: 49, dx: 11, rx: 7, ry: 8 };
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      s += E(60, 60, 7, 5, '#3D7FB8', 2.4);
      if (mood === 'sad') s += mouth(60, 70, 22, 'sad');
      else {
        s += mouth(60, 68, mood === 'happy' ? 24 : 22, mood === 'happy' ? 'joy' : 'grin');
        if (mood === 'idle') s += P('M52 67l3 7l3 -6ZM63 67l3 6l3 -7Z', WHITE, 1.6);
      }
      if (mood === 'idle') s += arm('M28 76Q10 80 14 96', 14, 96, f) + lolly(104, 46, 16) + arm('M92 80Q112 82 104 66', 103, 66, f);
      else if (mood === 'happy') s += lolly(106, 22, 18) + arm('M28 72Q2 62 12 30', 12, 28, f) + arm('M92 72Q116 66 108 42', 107, 42, f);
      else s += arm('M28 76Q12 86 14 100', 14, 100, f) + arm('M92 76Q108 84 104 92', 104, 92, f) + lolly(106, 92, 150, true) + tear(78, 56);
      return s;
    },
    // a cactus with a flower and, unwisely, a balloon
    spike: function (mood) {
      var f = '#3F8F3A', lt = '#67B05F', dk = '#2C6B2A', s = '';
      function balloon(x, y) { return E(x, y, 13, 16, '#E8473A', 3.2) + P('M' + (x - 4) + ' ' + (y + 20) + 'h8l-4 -5Z', '#E8473A', 2.4) + L('M' + (x - 6) + ' ' + (y - 8) + 'q3 -4 7 -4', '#FF9C92', 3.4); }
      if (mood === 'idle') s += L('M103 37Q112 52 101 66', INK, 2) + balloon(103, 18);
      else if (mood === 'happy') s += L('M104 34Q98 42 104 48', INK, 2) + balloon(104, 15);
      // arms: elbows of joined squares
      var lUp = mood === 'sad' ? 82 : mood === 'happy' ? 34 : 46;
      var rUp = mood === 'sad' ? 82 : mood === 'happy' ? 46 : 62;
      function limb(d) { return L(d, INK, 24) + L(d, f, 17); }
      s += limb('M40 70H18V' + lUp) + limb('M80 80H101V' + rUp);
      s += body([[0, 0], [0, 1]], 36, 16, 47, f, lt, dk);
      s += L('M45 24l-4 -3M76 30l5 -3M42 84l-5 2M76 90l5 2M48 102l-3 3M68 100l3 4M14 68l-6 2M104 82l6 2M60 90v5', INK, 2.4);
      var eo = { x: 60, y: 43, dx: 10.5, rx: 7.5, ry: 8.5 };
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      s += cheeks(60, 56, 17) + mouth(60, mood === 'sad' ? 63 : 59, 22, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'grin');
      // flower
      var petals = '', k;
      for (k = 0; k < 5; k++) petals += C(n1(Math.sin(k * 1.2566) * 7.5), n1(-Math.cos(k * 1.2566) * 7.5), 6.4, '#F78FC4', 2.8);
      petals += C(0, 0, 4.6, '#FFDD55', 2.4);
      if (mood === 'sad') s += G(83, 30, petals, 40) + P('M48 6q9 -4 10 5q-8 3 -10 -5Z', '#F78FC4', 2.4) + tear(77, 52);
      else s += G(46, 15, petals, mood === 'happy' ? 20 : -8);
      if (mood === 'sad') s += L('M101 99Q96 108 110 106', INK, 2) + P('M90 107q4 -9 12 -5q2 6 -4 7q-5 1 -8 -2Z', '#E8473A', 2.8);
      return s;
    },
    // an octopus with a diving mask and snorkel
    inky: function (mood) {
      var f = '#F27A2A', lt = '#FFA766', dk = '#C25712', s = '';
      function tentacle(d) { return L(d, INK, 19) + L(d, f, 12); }
      // the outer pair lifts when happy
      if (mood === 'happy') s += tentacle('M34 70C6 76 4 52 15 34') + tentacle('M86 70C114 76 116 52 105 34');
      else if (mood === 'sad') s += tentacle('M34 76C20 82 24 102 8 103') + tentacle('M86 76C100 82 96 102 112 103');
      else s += tentacle('M34 72C14 80 22 106 8 94') + tentacle('M86 72C108 80 100 60 110 54');
      s += tentacle('M46 76C46 92 30 90 30 102') + tentacle('M74 76C74 92 90 90 90 102') + tentacle('M60 78C60 94 52 96 57 103');
      s += body([[0, 0], [1, 0], [0, 1], [1, 1]], 24, 14, 36, f, lt, dk);
      s += C(34, 24, 3.4, lt) + C(43, 19, 2.2, lt) + C(33, 76, 2.6, WHITE) + C(86, 77, 2.6, WHITE);
      // snorkel
      var tube = 'M94 52Q104 50 102 34V9';
      s += L(tube, INK, 11.5) + L(tube, '#FFDD55', 5.5) + R(96, 5, 12, 8, '#D93A2B', 2.8, 2);
      // mask
      s += R(28, 30, 64, 32, '#BDEBFA', 4, 13) + R(20, 40, 8, 10, '#2F8F74', 3, 2) + R(92, 40, 8, 10, '#2F8F74', 3, 2);
      var eo = { x: 60, y: 46, dx: 14, rx: 8, ry: 9.5 };
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      s += L('M33 36q4 -3 9 -2', WHITE, 3);
      s += mouth(60, mood === 'sad' ? 70 : 69, 18, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'gasp');
      if (mood === 'idle') s += C(84, 14, 4.5, '#BDEBFA', 2.4) + C(77, 6, 3, '#BDEBFA', 2);
      if (mood === 'sad') s += tear(80, 62);
      return s;
    },
    // a frosted donut whose hole is its mouth, one bite already gone
    donut: function (mood) {
      var dough = '#E8B06A', pink = '#F28BB8', s = '';
      if (mood === 'happy') s += arm('M22 66Q2 56 10 24', 10, 23, dough) + arm('M98 72Q120 64 112 34', 112, 33, dough);
      // feet
      s += E(42, 105, 13, 6.5, '#C9874A', 3.4) + E(78, 105, 13, 6.5, '#C9874A', 3.4);
      var ring = 'M36 12H76Q74 24 87 25Q87 38 104 38V80Q104 102 82 102H38Q16 102 16 80V34Q16 12 36 12Z';
      s += P(ring, dough, 4);
      s += P('M36 16H71Q71 27 83 29Q85 41 100 42V70Q94 80 88 71Q83 66 79 76Q73 88 66 78Q60 72 54 80Q47 92 40 80Q37 72 30 75Q20 80 20 66V34Q20 16 36 16Z', pink);
      s += L('M23 34Q23 19 37 18', '#FFC0DA', 4);
      // sprinkles
      var spr = [[31, 29, 30, '#3E7BF0'], [52, 21, -20, '#FFDD55'], [66, 24, 50, WHITE], [27, 49, -60, '#FFDD55'], [93, 50, 20, '#2F8F74'], [91, 66, -40, WHITE], [28, 66, 40, WHITE]];
      for (var i = 0; i < spr.length; i++) s += G(spr[i][0], spr[i][1], R(-5, -2.2, 10, 4.4, spr[i][3], 1.6, 2), spr[i][2]);
      var eo = { x: 57, y: 39, dx: 12, rx: 7.5, ry: 8.5 };
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'open');
      // the hole
      if (mood === 'sad') s += P('M42 74Q44 56 60 56T78 74Q60 66 42 74Z', INK, 3.4) + tear(82, 45);
      else if (mood === 'happy') s += P('M36 54H84Q82 82 60 82T36 54Z', INK, 3.4) + R(47, 55.5, 11, 8, WHITE, 0, 2) + R(62, 55.5, 11, 8, WHITE, 0, 2) + E(60, 75, 11, 5, '#F0758F');
      else s += E(60, 65, 17, 12.5, INK, 3.4) + R(50, 53.5, 9, 7, WHITE, 0, 2) + E(64, 72, 9, 4, '#F0758F');
      s += cheeks(60, 55, 33);
      // crumbs from the bite
      s += C(91, 15, 3.6, dough, 2.2) + C(102, 24, 2.6, dough, 2) + C(83, 6, 2, dough, 1.8);
      if (mood === 'idle') s += arm('M20 72Q6 80 12 92', 12, 92, dough) + arm('M100 72Q116 76 110 90', 110, 90, dough);
      if (mood === 'sad') s += arm('M20 74Q8 86 10 100', 10, 100, dough) + arm('M100 74Q112 86 110 100', 110, 100, dough);
      return s;
    },
    // a hen in a panic, wearing a colander
    kiki: function (mood) {
      var f = '#FFF1D6', lt = WHITE, dk = '#E9D2A4', orange = '#F2882E', s = '';
      function wing(x, y, rot, flip) {
        return G(x, y, P(flip ? 'M0 -9C-14 -18 -28 -10 -30 -2L-21 -1L-27 7L-16 7L-19 15C-8 16 2 10 0 -9Z' : 'M0 -9C14 -18 28 -10 30 -2L21 -1L27 7L16 7L19 15C8 16 -2 10 0 -9Z', f, 3.4), rot);
      }
      // legs
      s += L('M46 94V106M74 94V106', INK, 8) + L('M46 94V106M74 94V106', orange, 3.6) + L('M36 108H54M64 108H82', INK, 6.5) + L('M37 108H53M65 108H81', orange, 3);
      // tail
      s += P('M84 66C96 56 98 44 110 42C106 52 114 52 116 56C108 60 114 66 112 72C104 70 100 80 86 82Z', dk, 3.4);
      if (mood === 'happy') s += wing(30, 66, 42, true) + wing(90, 66, -42, false);
      s += body([[0, 0], [1, 0], [0, 1], [1, 1]], 26, 28, 34, f, lt, dk);
      var eo = { x: 60, y: 48, dx: 12.5, rx: 10, ry: 11 };
      if (mood === 'sad') eo.y = 50;
      s += eyes(eo, mood === 'happy' ? 'joy' : mood === 'sad' ? 'sad' : 'panic');
      // beak and wattle
      if (mood === 'sad') s += P('M48 66Q60 58 72 66L60 76Z', orange, 3);
      else s += E(60, 80, 5, 7, '#E8473A', 2.8) + P('M49 62Q60 58 71 62L60 69Z', orange, 3) + P('M52 70Q60 72 68 70L60 79Z', '#D9661A', 3);
      // comb and colander
      var hat = P('M-6 -18C-12 -30 0 -32 1 -25C4 -34 16 -30 9 -18Z', '#E8473A', 3) +
        P('M-31 8C-30 -28 30 -28 31 8Z', '#A9BBC3', 3.4) + R(-36, 5, 72, 8, '#C9D6DC', 3, 4) +
        C(-18, -3, 2.6, INK) + C(-6, -10, 2.6, INK) + C(7, -10, 2.6, INK) + C(19, -3, 2.6, INK) + C(0, -1, 2.6, INK) + L('M-23 -7q4 -8 11 -10', WHITE, 3);
      s += G(mood === 'sad' ? 62 : 60, mood === 'sad' ? 30 : 26, hat, mood === 'sad' ? 13 : mood === 'happy' ? -12 : -5);
      if (mood === 'idle') {
        s += wing(29, 70, 18, true) + wing(91, 70, -18, false) + L('M10 28l8 6M6 44h9M110 24l-8 6', INK, 3);
        s += P('M8 92q10 -12 18 -6q-6 12 -18 6Z', WHITE, 2.4) + P('M98 6q12 -4 14 6q-10 6 -14 -6Z', WHITE, 2.4);
      } else if (mood === 'sad') s += wing(32, 76, -48, true) + wing(88, 76, 48, false) + tear(84, 58);
      return s;
    },
    // a one-eyed visitor who has borrowed a rubber duck
    zog: function (mood) {
      var f = '#B6E03A', lt = '#D8F288', dk = '#87AD1E', s = '';
      function duck(x, y, rot) {
        return G(x, y, E(0, 5, 14, 9.5, '#FFDD55', 3) + C(-5, -7, 8.5, '#FFDD55', 3) + R(-8, -2, 9, 5, '#FFDD55') +
          P('M-12 -8L-21 -5L-12 -2Z', '#F2882E', 2.4) + C(-6, -9, 2, INK) + L('M0 5q5 5 10 0', '#E3B62B', 3), rot);
      }
      var droop = mood === 'sad';
      var a1 = droop ? 'M38 24Q18 6 12 30' : 'M40 22Q28 18 26 6', a2 = droop ? 'M82 24Q102 6 108 30' : 'M80 22Q92 18 94 6';
      s += L(a1, INK, 9) + L(a1, f, 4) + L(a2, INK, 9) + L(a2, f, 4);
      s += C(droop ? 12 : 26, droop ? 31 : 8, 6.5, '#F78FC4', 3) + C(droop ? 108 : 94, droop ? 31 : 8, 6.5, '#F78FC4', 3);
      s += body([[0, 0]], 32, 82, 26, f, lt, dk) + body([[0, 0]], 62, 82, 26, f, lt, dk);
      s += body([[0, 0], [1, 0], [2, 0]], 15, 22, 30, f, lt, dk) + body([[0, 0], [1, 0]], 30, 52, 30, f, lt, dk);
      var eo = { x: 60, y: 45, one: true, dx: 0, rx: 18, ry: 19 };
      s += eyes(eo, mood === 'happy' ? 'joy' : droop ? 'sad' : 'open');
      s += C(24, 66, 0.1, f) + cheeks(60, 58, 34);
      s += mouth(60, droop ? 72 : 71, 24, mood === 'happy' ? 'joy' : droop ? 'sad' : 'grin');
      if (mood === 'idle') s += arm('M32 70Q14 72 16 90', 16, 90, f) + arm('M88 74Q108 84 112 72', 111, 72, f) + duck(103, 62, -6);
      else if (mood === 'happy') s += arm('M30 62Q4 58 12 34', 12, 33, f) + arm('M90 62Q112 64 106 44', 106, 44, f) + duck(103, 27, 12);
      else s += arm('M32 70Q18 82 20 100', 20, 100, f) + arm('M88 70Q98 82 92 96', 92, 96, f) + duck(105, 99, 0) + tear(84, 52);
      return s;
    }
  };

  function figure(id, mood) {
    var m = mood === 'happy' || mood === 'sad' ? mood : 'idle';
    return '<g>' + FIGURES[get(id).id](m) + '</g>';
  }

  function portrait(id, mood) {
    var c = get(id);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true" focusable="false">' +
      R(1.5, 1.5, 117, 117, c.color, 3, 18) +
      C(60, 62, 52, c.light) +
      R(6, 112, 108, 3, INK, 0, 1.5) +
      G(3.6, 9, figure(id, mood), 0, 0.94) + '</svg>';
  }

  var RowdyCast = {
    LIST: LIST,
    DEFAULT: DEFAULT,
    get: get,
    symbol: symbol,
    figure: figure,
    portrait: portrait,
    paintPattern: paintPattern
  };

  if (typeof globalThis !== 'undefined') globalThis.RowdyCast = RowdyCast;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyCast;
})();
