/* Rowdy characters: the shared pencils. Everybody has a file of their own in this folder, and add() puts them in the list.
   Plain SVG markup, no ids, no gradients. The look is described in docs/game/AESTHETICS.md. */
(function () {
  'use strict';

  var INK = globalThis.RowdyInk, WHITE = '#FFFFFF';

  // ink = text colour on color; light = the second colour of the awning pattern
  var LIST = [];
  var DEFAULT = []; // the first four, by folder number: what the seats start with
  var BY_ID = {};

  function get(id) { return Object.prototype.hasOwnProperty.call(BY_ID, id) ? BY_ID[id] : LIST[0]; }

  /* ------------------------------------------------------------------ symbols: one evenodd path, 24 grid */

  var SYMBOLS = {};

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
  // an arm turns around its shoulder, the first point of d
  function arm(d, hx, hy, fill) {
    var from = /^M([\d.]+) ([\d.]+)/.exec(d);
    return limb(from[1], from[2], hx < 60 ? 'l' : 'r', L(d, INK, 13.5) + L(d, fill, 7.5) + C(hx, hy, 6.8, fill, 3.2));
  }
  // what a hand holds goes in a limb with the same shoulder, so it moves with the arm
  function limb(x, y, side, inner) { return '<g class="arm ' + side + '" style="transform-origin:' + x + 'px ' + y + 'px">' + inner + '</g>'; }

  /* Eyes and mouth. o: {x,y (between the eyes), dx, rx, ry, line, lid, mouth (y), mw, lx, ly, one (single eye)} */
  // eyes in a group of their own, so they can blink
  function eyes(o, kind) {
    return '<g class="eyes" style="transform-origin:' + n1(o.x) + 'px ' + n1(o.y) + 'px">' + drawEyes(o, kind) + '</g>';
  }

  function drawEyes(o, kind) {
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
  function tear(x, y) { return P('M' + x + ' ' + y + 'q6 8 3.4 11q-3.4 3 -6.8 0q-2.6 -3 3.4 -11Z', '#7FCBF2', 2); }

  /* ------------------------------------------------------------------ the twelve. Box 120 x 110, feet on y = 110 */

  var FIGURES = {};

  function figure(id, mood) {
    var m = mood === 'happy' || mood === 'sad' ? mood : 'idle';
    return '<g class="fig">' + FIGURES[get(id).id](m) + '</g>';
  }

  function portrait(id, mood) {
    var c = get(id);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true" focusable="false">' +
      R(1.5, 1.5, 117, 117, c.color, 3, 18) +
      C(60, 62, 52, c.light) +
      R(6, 112, 108, 3, INK, 0, 1.5) +
      G(3.6, 9, figure(id, mood), 0, 0.94) + '</svg>';
  }

  // the whole neighbour in a box of its own; attrs: what the screen puts on the <svg> (class, place, size)
  function whole(id, mood, attrs) {
    return '<svg xmlns="http://www.w3.org/2000/svg" ' + (attrs ? attrs + ' ' : '') + 'viewBox="-6 -6 132 132">' + figure(id, mood) + '</svg>';
  }

  // what a character file draws with
  var KIT = { P: P, L: L, R: R, C: C, E: E, G: G, body: body, arm: arm, limb: limb, eyes: eyes, mouth: mouth, cheeks: cheeks, tear: tear,
    INK: INK, WHITE: WHITE, n1: n1, stroke: stroke, at: at };

  function add(make) {
    var c = make(KIT);
    SYMBOLS[c.id] = c.symbol;
    FIGURES[c.id] = c.figure;
    BY_ID[c.id] = { id: c.id, name: c.name, group: c.group, color: c.color, ink: c.ink, light: c.light, pattern: c.pattern };
    LIST.push(BY_ID[c.id]);
    if (DEFAULT.length < 4) DEFAULT.push(c.id);
  }

  // the mascot of every world that is not a country is a character too, drawn with the pet its theme already has
  var PAW = 'M12 11c4 0 8 5 6 8s-4 1-6 1-4 2-6-1 2-8 6-8zM4 8a2.5 3 0 1 0 .1 0zM9 3a2.5 3 0 1 0 .1 0zM15 3a2.5 3 0 1 0 .1 0zM20 8a2.5 3 0 1 0 .1 0z';
  function addMascots(scenes) {
    var byLetter = scenes.GROUPS.filter(function (g) { return g.abc; }).map(function (g) { return g.id; });
    scenes.LIST.forEach(function (place) {
      if (byLetter.indexOf(place.group) >= 0 || !scenes.pet(place.id)) return;
      add(function () {
        var t = scenes.tokens(place.id);
        return {
          id: 'pet-' + place.id, name: place.name, group: 'mascot',
          color: t.wall, light: '#FFF4D6', ink: t.wallInk, pattern: 'dots', symbol: PAW,
          // every mood is the same pet: the theme draws it once
          figure: function () {
            return scenes.pet(place.id).replace(/width="[^"]*"/, 'width="120"').replace(/height="[^"]*"/, 'height="104" x="0" y="8"');
          }
        };
      });
    });
  }

  var RowdyCast = {
    add: add,
    addMascots: addMascots,
    LIST: LIST,
    DEFAULT: DEFAULT,
    get: get,
    symbol: symbol,
    figure: figure,
    portrait: portrait,
    whole: whole,
    paintPattern: paintPattern
  };

  if (typeof globalThis !== 'undefined') globalThis.RowdyCast = RowdyCast;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyCast;
})();
