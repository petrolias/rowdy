/* The block cells: their colours and how one cell of a joined body is painted. What each block looks like is in blocks/blocks.json.
 * Loads first of the graphics: face.js, junk.js and solid.js use its kit. */
(function () {
  'use strict';

  var INK = globalThis.RowdyInk, WHITE = '#FFFFFF';
  var TURNS = [0, 14, 28, 42, -14, -28]; // Together: the colours turn a little with each level
  var BLOCKS = globalThis.RowdyBlocks;
  var Gfx = globalThis.RowdyGfx = globalThis.RowdyGfx || {};

  // index = block code (position of the key in blocks.json, from 1)
  var LOOKS = [null].concat(Object.keys(BLOCKS).map(function (key) { return BLOCKS[key]; }));
  var PC = [null], PL = [null], PD = [null], EYE = [null], FILLED = [false];
  var shade = 0;

  function mix(hex, other, part) {
    var a = parseInt(hex.slice(1), 16), b = parseInt(other.slice(1), 16), out = 0;
    [16, 8, 0].forEach(function (k) { out |= Math.round((a >> k & 255) * (1 - part) + (b >> k & 255) * part) << k; });
    return '#' + (0x1000000 + out).toString(16).slice(1);
  }
  function turnHue(hex, deg) {
    var v = parseInt(hex.slice(1), 16), r = (v >> 16) / 255, g = (v >> 8 & 255) / 255, b = (v & 255) / 255;
    var hi = Math.max(r, g, b), lo = Math.min(r, g, b), l = (hi + lo) / 2, d = hi - lo;
    if (!d) return hex;
    var sat = d / (1 - Math.abs(2 * l - 1));
    var h = (hi === r ? (g - b) / d : hi === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 + deg;
    function f(n) {
      var k = (n + h / 30 + 24) % 12;
      return Math.round(255 * (l - sat * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
    }
    return '#' + (0x1000000 + (f(0) << 16) + (f(8) << 8) + f(4)).toString(16).slice(1);
  }
  // the arrays are filled in place: art.js holds them
  function paintColors() {
    for (var i = 1; i < LOOKS.length; i++) {
      if (!LOOKS[i]) continue;
      PC[i] = TURNS[shade] ? turnHue(LOOKS[i].color, TURNS[shade]) : LOOKS[i].color;
      PL[i] = mix(PC[i], WHITE, 0.4);
      PD[i] = mix(PC[i], '#000000', 0.28);
    }
  }
  // true when the colours changed, so sprites have to be made again
  function setShade(level) {
    var next = (level | 0) % TURNS.length;
    if (next === shade) return false;
    shade = next;
    paintColors();
    return true;
  }

  // a block that is a full rectangle, at least 2 by 2, has no inner corners to draw
  function filled(shape) {
    var xs = [], ys = [];
    shape.forEach(function (row, y) { for (var x = 0; x < row.length; x++) if (row[x] !== '.') { xs.push(x); ys.push(y); } });
    var w = Math.max.apply(null, xs) - Math.min.apply(null, xs) + 1, h = Math.max.apply(null, ys) - Math.min.apply(null, ys) + 1;
    return w > 1 && h > 1 && xs.length === w * h;
  }

  function dress(i) {
    EYE[i] = LOOKS[i].eyes === 'ink' ? INK : WHITE;
    FILLED[i] = filled(LOOKS[i].shape);
  }
  for (var i = 1; i < LOOKS.length; i++) dress(i);
  paintColors();
  // a block of a player's own set takes its look under its code
  Gfx.define = function (code, look) {
    LOOKS[code] = look;
    dress(code);
    paintColors();
  };

  function canvas(w, h) {
    var c = document.createElement('canvas');
    c.width = Math.max(1, w); c.height = Math.max(1, h);
    return c;
  }

  function roundPath(g, x, y, w, h, tl, tr, br, bl) {
    g.beginPath();
    g.moveTo(x + tl, y);
    g.lineTo(x + w - tr, y);
    if (tr) g.arcTo(x + w, y, x + w, y + tr, tr);
    g.lineTo(x + w, y + h - br);
    if (br) g.arcTo(x + w, y + h, x + w - br, y + h, br);
    g.lineTo(x + bl, y + h);
    if (bl) g.arcTo(x, y + h, x, y + h - bl, bl);
    g.lineTo(x, y + tl);
    if (tl) g.arcTo(x, y, x + tl, y, tl);
    g.closePath();
  }

  function outlineWidth(S, dpr) {
    var css = S / dpr;
    if (css < 17) return Math.max(1, Math.round(dpr));
    return Math.max(Math.round(dpr), Math.round(S * 3 / 32));
  }

  // one cell of a joined body
  function pieceSprite(type, mask, face, S, dpr) {
    var c = canvas(S, S), g = c.getContext('2d');
    var up = mask & 1, rt = mask & 2, dn = mask & 4, lf = mask & 8;
    var o = outlineWidth(S, dpr);
    var r = Math.round(S * 0.22);
    var tl = !up && !lf ? r : 0, tr = !up && !rt ? r : 0, br = !dn && !rt ? r : 0, bl = !dn && !lf ? r : 0;

    g.fillStyle = INK;
    roundPath(g, 0, 0, S, S, tl, tr, br, bl);
    g.fill();

    var x = lf ? 0 : o, y = up ? 0 : o, x2 = rt ? S : S - o, y2 = dn ? S : S - o;
    var ri = function (v) { return v ? Math.max(1, v - o) : 0; };
    roundPath(g, x, y, x2 - x, y2 - y, ri(tl), ri(tr), ri(br), ri(bl));
    g.fillStyle = PC[type] || PC[9];
    g.fill();
    g.save();
    g.clip();
    var css = S / dpr;
    var e = Math.max(1, Math.round(S * 0.085));
    if (css >= 15) {
      g.fillStyle = PD[type] || PD[9];
      if (!dn) g.fillRect(x, y2 - e, x2 - x, e);
      if (!rt) g.fillRect(x2 - e, y, e, y2 - y);
    }
    g.fillStyle = PL[type] || PL[9];
    if (!up) g.fillRect(x, y, x2 - x, e);
    if (!lf) g.fillRect(x, y, e, y2 - y);
    g.restore();

    // inner corners (a full block has its diagonal filled, everything else turns a corner there)
    if (!FILLED[type]) {
      g.fillStyle = INK;
      if (up && lf) g.fillRect(0, 0, o, o);
      if (up && rt) g.fillRect(S - o, 0, o, o);
      if (dn && lf) g.fillRect(0, S - o, o, o);
      if (dn && rt) g.fillRect(S - o, S - o, o, o);
    }
    if (face) Gfx.face(g, type, S, dpr, face);
    return c;
  }

  Gfx.kit = { INK: INK, WHITE: WHITE, canvas: canvas, roundPath: roundPath, outlineWidth: outlineWidth };
  Gfx.looks = LOOKS;
  Gfx.colors = { main: PC, light: PL, dark: PD, eye: EYE };
  Gfx.setShade = setShade;
  Gfx.piece = pieceSprite;
})();
