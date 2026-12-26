/* Rowdy - art. Noisy neighbours: flat poster shapes, bottle-ink outlines, light from the top left.
   No gradients, no blur, no glow. See ART.md and CONTRACT.md section 4. */
(function () {
  'use strict';

  var INK = '#0E3B32', DAY = '#E4F3EC', SHADE = '#CFE6DB', WALL = '#F4A9B8', CARD = '#BF8F5E',
      SHUTTER = '#2F8F74', WHITE = '#FFFFFF', GHOST = '#2F6B5A', BRICK = '#2A5B4F';

  var Cast = (typeof globalThis !== 'undefined' && globalThis.RowdyCast) ||
    (typeof require === 'function' ? require('./cast.js') : null);

  // index = player id. The same array and objects for the whole life of the page; setCast refills them.
  var PLAYERS = [{}, {}, {}, {}];
  var castKey = '';
  function fillPlayers(ids) {
    for (var i = 0; i < 4; i++) {
      var c = Cast.get((ids && ids[i]) || Cast.DEFAULT[i]);
      var p = PLAYERS[i];
      p.id = c.id; p.name = c.name; p.color = c.color; p.ink = c.ink; p.light = c.light; p.pattern = c.pattern;
    }
    return PLAYERS.map(function (q) { return q.id; }).join(',');
  }
  castKey = fillPlayers();

  // index = piece type id
  var PC = [null, '#C92F2F', '#3E7BF0', '#FFDD55', '#F78FC4', '#0F7F63', '#B8ECF7', '#6B2E7E', '#F2882E', '#5D6B73', '#2C3338'];   // 10 = a piece turned into dynamite
  var PL = [null, '#E8655A', '#80A9FF', '#FFF1A6', '#FFBFDF', '#35A88B', '#E6FAFF', '#9551AB', '#FFB26B', '#85949C', '#56636B'];
  var PD = [null, '#9C1F25', '#2A5AC0', '#E3B62B', '#D7639F', '#095B47', '#85C7D9', '#4C1D5C', '#C56412', '#424E55', '#171C1F'];
  var EYE = [null, WHITE, WHITE, INK, INK, WHITE, INK, WHITE, INK, WHITE, WHITE];

  var PALETTE = {
    wall: WALL, ink: INK, day: DAY, shade: SHADE, cardboard: CARD, shutter: SHUTTER, white: WHITE,
    ghost: GHOST, brick: BRICK, pieces: PC
  };

  var reduced = false;

  function setReducedMotion(v) { reduced = !!v; }

  /* ------------------------------------------------------------------ theme and cast */

  // today's look, used when there is no scenes.js
  var BASE = {
    wall: WALL, wallLine: '#E3899C', wallInk: INK, ink: INK, boardA: DAY, boardB: SHADE, ghost: GHOST,
    shutterA: SHUTTER, shutterB: '#48A78B', junk: CARD, junkEdge: '#9D7044', solidA: INK, solidB: BRICK,
    fog: '#F7FBF9', button: WHITE, buttonInk: INK, chosen: INK, chosenInk: WHITE, dark: false
  };
  var themeId = 'city';
  var generation = 1;               // goes up when theme or cast change: sprite caches follow it
  var tokenCache = null, tokenFrom = null, tokenGen = 0;

  function scenes(fn) {
    var S0 = typeof globalThis !== 'undefined' ? globalThis.RowdyScenes : null;
    return S0 && (!fn || typeof S0[fn] === 'function') ? S0 : null;
  }

  function T() {
    var S0 = scenes('tokens');
    if (tokenCache && tokenFrom === S0 && tokenGen === generation) return tokenCache;
    var out = {}, k, t = S0 ? S0.tokens(themeId) : null;
    for (k in BASE) out[k] = t && t[k] !== undefined ? t[k] : BASE[k];
    tokenCache = out; tokenFrom = S0; tokenGen = generation;
    PALETTE.wall = out.wall; PALETTE.day = out.boardA; PALETTE.shade = out.boardB; PALETTE.ghost = out.ghost;
    return out;
  }

  function setTheme(id) {
    id = id || 'city';
    if (id !== themeId) { themeId = id; generation++; }
    T();
  }

  function setCast(ids) {
    var before = castKey;
    castKey = fillPlayers(ids);
    if (castKey !== before) generation++;
  }

  /* ------------------------------------------------------------------ icons and symbols */

  // Icons are lists of paths on a 24 grid, filled with the even-odd rule.
  function symbolD(i) { return Cast.symbol((PLAYERS[i] || PLAYERS[0]).id).d; }

  function circ(x, y, r) {
    return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0Z';
  }
  function box(x, y, w, h) { return 'M' + x + ' ' + y + 'H' + (x + w) + 'V' + (y + h) + 'H' + x + 'Z'; }

  var SPEAKER = 'M2 8H6.5L13 2.5V21.5L6.5 16H2Z';

  var ICONS = {
    globe: ['M12 1.5A10.5 10.5 0 1 0 12 22.5A10.5 10.5 0 1 0 12 1.5ZM12 4C13.6 4 15.4 7 15.6 10.8H8.4C8.6 7 10.4 4 12 4ZM7.6 5.2C6.8 6.8 6.2 8.7 6 10.8H4.1C4.4 8.4 5.700 6.400 7.600 5.200ZM16.400 5.200C18.300 6.400 19.600 8.400 19.900 10.800H18C17.800 8.700 17.200 6.800 16.400 5.200ZM4.100 13.200H6C6.200 15.300 6.800 17.200 7.600 18.800C5.700 17.600 4.400 15.600 4.100 13.200ZM8.400 13.200H15.600C15.400 17 13.600 20 12 20C10.400 20 8.600 17 8.400 13.200ZM18 13.200H19.900C19.600 15.600 18.300 17.600 16.400 18.800C17.200 17.200 17.800 15.300 18 13.200Z'],
    home: ['M12 2.5L22 11.5H19V21H14V14.5H10V21H5V11.5H2Z'],
    left: ['M11.5 3L2.5 12L11.5 21V15.5H21.5V8.5H11.5Z'],
    right: ['M12.5 3L21.5 12L12.5 21V15.5H2.5V8.5H12.5Z'],
    down: ['M8.5 2.5H15.5V12.5H21L12 21.5L3 12.5H8.5Z'],
    slam: ['M8.8 1.5H15.2V7.5H20.5L12 16L3.5 7.5H8.8Z', box(2.5, 18.2, 19, 4.3)],
    turnl: ['M2.5 13.2A9.5 9.5 0 1 0 12 3.7V.8L4.2 6.2L12 11.6V8.7A4.5 4.5 0 1 1 7.5 13.2Z'],
    turn: ['M21.5 13.2A9.5 9.5 0 1 1 12 3.7V.8L19.8 6.2L12 11.6V8.7A4.5 4.5 0 1 0 16.5 13.2Z'],
    pause: [box(5, 3.5, 5, 17), box(14, 3.5, 5, 17)],
    play: ['M6 2.8L21 12L6 21.2Z'],
    sound: [SPEAKER, 'M15.2 7.6Q19.6 12 15.2 16.4L17.2 18.4Q23.6 12 17.2 5.6Z'],
    mute: [SPEAKER, 'M14.6 9.6L16.6 7.6L18.8 9.8L21 7.6L23 9.6L20.8 11.8L23 14L21 16L18.8 13.8L16.6 16L14.6 14L16.8 11.8Z'],
    full: ['M3 3H10V7H7V10H3Z', 'M14 3H21V10H17V7H14Z', 'M3 14H7V17H10V21H3Z', 'M17 14H21V21H14V17H17Z'],
    exitfull: ['M6 3H10V10H3V6H6Z', 'M14 3H18V6H21V10H14Z', 'M3 14H10V21H6V18H3Z', 'M14 14H21V18H18V21H14Z'],
    keyboard: ['M1.5 5.5H22.5V18.5H1.5Z' + box(4, 8, 3, 3) + box(8.5, 8, 3, 3) + box(13, 8, 3, 3) + box(17.5, 8, 2.5, 3) + box(6.5, 13.5, 11, 2.5)],
    touch: ['M8.5 10.5a2 2 0 0 1 4 0V14L18.5 15.2Q20.6 15.8 20.2 18L19.4 23H10.6L5 16.4Q4.8 14.4 6.8 14.4L8.5 15.8Z',
      'M4.2 10.6A6.4 6.4 0 1 1 16.8 10.6L14.4 10.6A4 4 0 0 0 6.6 10.6Z'],
    box: ['M2.5 5H9.8V12L12 10.4L14.2 12V5H21.5V21H2.5Z', box(2.5, 1.8, 7.3, 2), box(14.2, 1.8, 7.3, 2)],
    bomb: ['M3 15.5C2.4 11 6 8.4 9.8 9.2C11.8 9.6 13 8.6 15.2 9.2C19.4 10.4 20.8 15 18.4 18.4C16 21.8 11.6 20.6 8.4 21.6C5 22.6 3.4 19.4 3 15.5Z' + circ(8, 13.6, 1.3) + circ(14.4, 16.8, 1.3),
      'M13.4 8.4Q13.6 4.6 17.6 4.4L17.8 6.4Q15.6 6.6 15.4 8.8Z',
      'M19.8 1L20.8 3.6L23.4 4.6L20.8 5.6L19.8 8.2L18.8 5.6L16.6 4.6L18.8 3.6Z'],
    clock: ['M12 5A8.6 8.6 0 1 1 11.9 5ZM10.7 8.6V14.9L15.6 17.2L16.8 14.9L13.3 13.3V8.6Z',
      'M2 6.6Q1.6 2.4 6.4 1.8L8 3.4L3.6 7.8Z', 'M22 6.6Q22.4 2.4 17.6 1.8L16 3.4L20.4 7.8Z',
      'M5.4 19.4L7.6 21L6 23L3.8 21.4Z', 'M18.6 19.4L16.4 21L18 23L20.2 21.4Z'],
    rush: ['M2.5 3L11.5 12L2.5 21V15L5.5 12L2.5 9Z', 'M12 3L21.5 12L12 21V15L15 12L12 9Z'],
    fog: ['M6 12Q1.8 12 2.2 8.4Q2.6 5.6 6 5.8Q7 2 11.4 2.2Q15 2.4 16 5.4Q21.6 4.6 21.8 8.8Q21.8 12 18 12Z',
      'M3 15Q6 13 9 15T15 15T21 15V18Q18 20 15 18T9 18T3 18Z', box(6, 20.4, 12, 2.4)],
    flip: ['M9 1.5L2 7.2L9 13V9.4H21V5H9Z', 'M15 11L22 16.8L15 22.5V19H3V14.6H15Z'],
    clunkers: ['M8 2H16V8H22V16H16V22H8V16H2V8H8Z' + box(10.2, 10.2, 3.6, 3.6)],
    target: ['M12 1.8A10.2 10.2 0 1 1 11.9 1.8ZM12 5.6A6.4 6.4 0 1 0 12.1 5.6Z', circ(12, 12, 3.4)],
    gear: ['M10 1.5H14L14.7 4.6L16.4 5.3L19.2 3.6L21.9 6.4L20.3 9.1L21 10.8L23 11V14L20.6 14.7L19.9 16.4L21.4 19.2L18.6 21.9L15.9 20.3L14.2 21L13.8 22.8H10L9.3 20.6L7.6 19.9L4.8 21.4L2.1 18.6L3.7 15.9L3 14.2L1 13.8V10L3.4 9.3L4.1 7.6L2.6 4.8L5.4 2.1L8.1 3.7L9.8 3ZM12 8a4 4 0 1 0 .1 0Z'],
    swapkeys: [box(1.5, 9, 9, 9), box(13.5, 9, 9, 9), 'M5 6.5Q12 -1 17 4.5L19 2.8L19.5 9L13.6 8L15.2 6.4Q11.5 2.8 7.5 8Z',
      'M19 20.5Q12 26 7 21L5 22.5L4.6 18.8L10.6 19L9 20.2Q12.5 23 16.5 19Z'],
    // little board arrangements
    layoutRow: [box(1, 5, 6, 14), box(9, 5, 6, 14), box(17, 5, 6, 14)],
    layoutFacing: ['M6.5 1H17.5V11H6.5ZM9 3V6L12 9L15 6V3Z', 'M6.5 13H17.5V23H6.5ZM9 21V18L12 15L15 18V21Z'],
    layoutGrid: [box(2, 1.5, 9, 9.5), box(13, 1.5, 9, 9.5), box(2, 13, 9, 9.5), box(13, 13, 9, 9.5)]
  };

  /* Goodies, in kind order 1..5. Layers on a 24 grid: [path, fill, outline width] (fill null = stroke only, in ink). */
  var GOODIES = [null, 'cherry', 'tnt', 'umbrella', 'boomerang', 'heart'];
  var HEART = 'M12 21.5C2.5 15 1.5 9.5 3.5 6C6 2 10.5 2.5 12 6.5C13.5 2.5 18 2 20.5 6C22.5 9.5 21.5 15 12 21.5Z';
  var GOODIE = {
    cherry: [['M7.5 14Q8 6 17 2.5M16.5 13Q15 8 17 2.5', null, 2.4],
      [circ(7, 16.5, 5.6), '#E01F2D', 1.8], [circ(16.8, 15.6, 5.6), '#E01F2D', 1.8],
      [circ(5.3, 14.6, 1.5) + circ(15.1, 13.7, 1.5), '#FFFFFF', 0]],
    tnt: [['M13.5 8Q14 3.5 17.5 4.5', null, 2.4], ['M7.5 7.5H13.5L15 10.5H6Z', '#14171A', 1.4], [circ(10.5, 15, 7.8), '#1F2428', 1.6],
      [circ(8, 12.6, 1.7), '#FFFFFF', 0],
      ['M19 .5L20.6 4L24 3.6L21.6 6.4L23.4 10L19.6 8.6L17 11L17.2 7.2L14.5 5.4L18 4.6Z', '#FFC928', 1.2]],
    umbrella: [['M12 12V19.5Q12 22.5 9.2 22Q7.8 21.5 7.8 19.8', null, 2.6],
      ['M1.5 13Q2 2.5 12 2.5Q22 2.5 22.5 13Q19 10 15.5 13Q12 10 8.5 13Q5 10 1.5 13Z', '#2F6BEA', 1.8], ['M12 2.5V.8', null, 2.4]],
    boomerang: [['M2.5 6.5Q2 2.5 6 2.8Q17 4 21.5 14.5Q23 19.5 19.5 21.2Q16 22.5 14.5 18.5Q11.5 11 5 10Q3 9.6 2.5 6.5Z', '#F2882E', 2],
      ['M6.5 4.6L5.6 8.2M19.8 16L16 17.2', null, 2]],
    heart: [[HEART, '#F4558E', 1.8], ['M6.2 9.5Q6 6 9 6', 'none:#FFFFFF', 2.2]]
  };
  function goodieName(kind) { return GOODIE[kind] ? kind : GOODIES[kind] || 'cherry'; }
  function goodieSvg(name) {
    return GOODIE[name].map(function (l) {
      if (l[1] === null) return L(l[0], INK, l[2]);
      if (l[1].indexOf('none:') === 0) return L(l[0], l[1].slice(5), l[2]);
      return '<path d="' + l[0] + '" fill="' + l[1] + '"' + (l[2] ? ' stroke="' + INK + '" stroke-width="' + l[2] + '" stroke-linejoin="round"' : '') + '/>';
    }).join('');
  }
  // paint a goodie on canvas, size px square at x,y
  function paintGoodie(g, kind, x, y, size) {
    if (typeof Path2D !== 'function') return;
    var layers = GOODIE[goodieName(kind)];
    g.save();
    g.translate(x, y);
    g.scale(size / 24, size / 24);
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (var i = 0; i < layers.length; i++) {
      var l = layers[i], p = new Path2D(l[0]);
      var line = l[1] === null ? INK : l[1].indexOf('none:') === 0 ? l[1].slice(5) : null;
      if (line) { g.strokeStyle = line; g.lineWidth = l[2]; g.stroke(p); continue; }
      if (l[2]) { g.strokeStyle = INK; g.lineWidth = l[2]; g.stroke(p); }
      g.fillStyle = l[1];
      g.fill(p);
    }
    g.restore();
  }

  function pathsSvg(paths) {
    var s = '';
    for (var i = 0; i < paths.length; i++) s += '<path fill-rule="evenodd" d="' + paths[i] + '"/>';
    return s;
  }

  function svgOpen(vb, w, h, extra) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" width="' + w + '" height="' + h + '"' +
      (extra || '') + ' aria-hidden="true" focusable="false">';
  }

  function safeColor(c) {
    return typeof c === 'string' && /^[#a-zA-Z0-9(),.% -]+$/.test(c) ? c : 'currentColor';
  }

  function symbol(i, size, color) {
    var n = +size || 24;
    return svgOpen('0 0 24 24', n, n, ' fill="' + (color ? safeColor(color) : 'currentColor') + '"') +
      pathsSvg([symbolD(i)]) + '</svg>';
  }

  function potSvg(bloom) {
    var s = '';
    if (bloom) {
      s += '<path d="M12 13V8" stroke="' + INK + '" stroke-width="2.4" fill="none"/>' +
        '<path d="M12 12Q7 12.5 6.5 8.5Q11 8 12 12Z" fill="#2F8F74" stroke="' + INK + '" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<g fill="#F78FC4" stroke="' + INK + '" stroke-width="1.3">' +
        '<circle cx="12" cy="3.6" r="2.7"/><circle cx="15.2" cy="6" r="2.7"/><circle cx="14" cy="9.4" r="2.7"/>' +
        '<circle cx="10" cy="9.4" r="2.7"/><circle cx="8.8" cy="6" r="2.7"/></g>' +
        '<circle cx="12" cy="6.7" r="2.3" fill="#FFDD55" stroke="' + INK + '" stroke-width="1.2"/>';
    }
    s += '<g stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round">' +
      '<path d="M5.5 15.5H18.5L16.8 23H7.2Z" fill="#D9713F"/>' +
      '<path d="M4 12.2H20V15.8H4Z" fill="#EE9460"/></g>';
    return s;
  }

  function icon(name, size) {
    var n = +size || 24;
    if (name === 'pot' || name === 'bloom') {
      return svgOpen('0 0 24 24', n, n) + potSvg(name === 'bloom') + '</svg>';
    }
    // goodies and hearts have their own colours
    if (GOODIE[name]) return svgOpen('0 0 24 24', n, n) + goodieSvg(name) + '</svg>';
    if (name === 'heartEmpty') {
      return svgOpen('0 0 24 24', n, n) + P(HEART, '#FFFFFF', 0, ' fill-opacity=".55"') + L(HEART, INK, 2.4) + '</svg>';
    }
    return svgOpen('0 0 24 24', n, n, ' fill="currentColor"') + pathsSvg(ICONS[name] || ICONS.box) + '</svg>';
  }

  /* ------------------------------------------------------------------ SVG helpers for pictures */

  function P(d, fill, sw, extra) {
    return '<path d="' + d + '" fill="' + fill + '"' +
      (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round"' : '') +
      (extra || '') + '/>';
  }
  function L(d, color, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + sw +
      '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function R(x, y, w, h, fill, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' +
      (rx ? ' rx="' + rx + '"' : '') +
      (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round"' : '') + '/>';
  }
  function C(x, y, r, fill, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + '/>';
  }
  function E(x, y, rx, ry, fill, sw) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
      (sw ? ' stroke="' + INK + '" stroke-width="' + sw + '"' : '') + '/>';
  }
  function G(x, y, scale, inner, rot) {
    return '<g transform="translate(' + x + ' ' + y + ')' + (rot ? ' rotate(' + rot + ')' : '') +
      (scale !== 1 ? ' scale(' + scale + ')' : '') + '">' + inner + '</g>';
  }
  function n1(v) { return Math.round(v * 10) / 10; }

  /* ------------------------------------------------------------------ awnings */

  // Draws an awning with its top left corner at 0,0.
  // fallback awning, used when there are no scenes
  function awningInner(i, w, h) {
    var pl = PLAYERS[i] || PLAYERS[0];
    var ol = h >= 20 && w >= 60 ? 3 : 2;
    var m = ol / 2;
    var sd = Math.max(5, Math.min(Math.round(h * 0.3), 16));
    var n = Math.max(3, Math.round((w - ol) / (sd * 2.3)));
    var sw = (w - ol) / n;
    var bh = h - sd;
    var s = '', k, x, y;

    // pattern, cut at the awning's edges without any ids
    s += G(m, m, 1, Cast.paintPattern(pl.id, n1(w - ol), n1(bh - m)));
    // valance
    for (k = 0; k < n; k++) {
      var x0 = m + k * sw;
      var fill = (pl.pattern === 'stripes' && k % 2) ? pl.light : pl.color;
      s += P('M' + n1(x0) + ' ' + bh + 'h' + n1(sw) + 'a' + n1(sw / 2) + ' ' + n1(sd - m) + ' 0 0 1 ' + n1(-sw) + ' 0Z', fill, ol);
    }
    s += L('M' + m + ' ' + bh + 'H' + n1(w - m), INK, ol === 3 ? 2 : 1.4);
    s += L('M' + m + ' ' + bh + 'V' + m + 'H' + n1(w - m) + 'V' + bh, INK, ol);
    return s;
  }

  function awning(i, w, h) {
    w = Math.max(20, +w || 170);
    h = Math.max(12, +h || 28);
    var S0 = scenes('awning');
    if (S0) return S0.awning(themeId, (PLAYERS[i] || PLAYERS[0]).id, w, h);
    return svgOpen('0 0 ' + w + ' ' + h, w, h) + awningInner(i, w, h) + '</svg>';
  }

  /* ------------------------------------------------------------------ tenants (big characters for pictures) */

  // A joined-block body. cells are [col,row]; x,y is the top left of the box.
  function blockBody(cells, type, x, y, s, ol) {
    var k, c, out = '', has = {};
    for (k = 0; k < cells.length; k++) has[cells[k][0] + ',' + cells[k][1]] = 1;
    for (k = 0; k < cells.length; k++) {
      c = cells[k];
      out += '<rect x="' + (x + c[0] * s) + '" y="' + (y + c[1] * s) + '" width="' + s + '" height="' + s +
        '" fill="' + INK + '" stroke="' + INK + '" stroke-width="' + (ol * 2) + '" stroke-linejoin="round"/>';
    }
    for (k = 0; k < cells.length; k++) {
      c = cells[k];
      out += '<rect x="' + (x + c[0] * s - 0.4) + '" y="' + (y + c[1] * s - 0.4) + '" width="' + (s + 0.8) + '" height="' + (s + 0.8) + '" fill="' + PC[type] + '"/>';
    }
    var t = Math.max(2, s * 0.1);
    for (k = 0; k < cells.length; k++) {
      c = cells[k];
      var cx = x + c[0] * s, cy = y + c[1] * s;
      var up = has[c[0] + ',' + (c[1] - 1)], lf = has[(c[0] - 1) + ',' + c[1]],
          rt = has[(c[0] + 1) + ',' + c[1]], dn = has[c[0] + ',' + (c[1] + 1)];
      if (!up) out += R(n1(cx + (lf ? 0 : 1.5)), cy + 1.5, n1(s - (lf ? 0 : 1.5) - (rt ? 0 : 1.5)), t, PL[type]);
      if (!lf) out += R(cx + 1.5, n1(cy + (up ? 0 : 1.5)), t, n1(s - (up ? 0 : 1.5) - (dn ? 0 : 1.5)), PL[type]);
      if (!rt) out += R(n1(cx + s - t - 1), n1(cy + (up ? 0 : t + 1.5)), t, n1(s - (up ? 0 : t + 1.5)), PD[type]);
    }
    return out;
  }

  // Big face. kinds: grin, yawn, gasp, smug, sleep, worry
  function bigFace(cx, cy, k, kind, type, lx, ly) {
    var s = '', dx = 7.2 * k, ex = 6 * k, ey = 7.4 * k, pr = 3.2 * k, sw = 2 * k;
    var line = EYE[type];
    lx = (lx || 0) * k; ly = (ly === undefined ? 1.6 : ly) * k;
    var side;
    for (side = -1; side <= 1; side += 2) {
      var x = cx + side * dx;
      if (kind === 'joy') {
        s += L('M' + n1(x - 5 * k) + ' ' + n1(cy + 2 * k) + 'q' + n1(5 * k) + ' ' + n1(-8 * k) + ' ' + n1(10 * k) + ' 0', line, n1(2.8 * k));
      } else if (kind === 'sleep' || kind === 'yawn') {
        s += L('M' + n1(x - 5 * k) + ' ' + n1(cy - k) + 'q' + n1(5 * k) + ' ' + n1(5 * k) + ' ' + n1(10 * k) + ' 0', line, n1(2.6 * k));
      } else {
        s += E(n1(x), n1(cy), n1(ex), n1(ey), WHITE, n1(sw));
        s += C(n1(x + lx), n1(cy + ly), n1(pr), INK);
        s += C(n1(x + lx - k), n1(cy + ly - 1.2 * k), n1(k), WHITE);
        if (kind === 'smug') {
          s += P('M' + n1(x - ex) + ' ' + n1(cy - 0.5 * k) + 'A' + n1(ex) + ' ' + n1(ey) + ' 0 0 1 ' + n1(x + ex) + ' ' + n1(cy - 0.5 * k) + 'Z', PC[type], n1(sw));
        }
      }
    }
    var my = cy + 12.5 * k;
    if (kind === 'grin' || kind === 'joy') {
      s += P('M' + n1(cx - 8 * k) + ' ' + n1(my - 2 * k) + 'Q' + n1(cx) + ' ' + n1(my - 0.5 * k) + ' ' + n1(cx + 8 * k) + ' ' + n1(my - 3 * k) +
        'Q' + n1(cx + 5 * k) + ' ' + n1(my + 8 * k) + ' ' + n1(cx - k) + ' ' + n1(my + 6.5 * k) + 'Q' + n1(cx - 6 * k) + ' ' + n1(my + 5 * k) + ' ' + n1(cx - 8 * k) + ' ' + n1(my - 2 * k) + 'Z', INK, n1(sw));
      s += R(n1(cx - 3 * k), n1(my - 1.3 * k), n1(5 * k), n1(3.2 * k), WHITE, 0, 1);
    } else if (kind === 'yawn') {
      s += E(n1(cx + k), n1(my + 2 * k), n1(4.6 * k), n1(5.6 * k), INK);
      s += E(n1(cx + k), n1(my + 4.6 * k), n1(2.8 * k), n1(2 * k), '#F78FC4');
    } else if (kind === 'gasp') {
      s += E(n1(cx), n1(my + 1.5 * k), n1(3.4 * k), n1(4 * k), INK);
      s += L('M' + n1(cx - 13 * k) + ' ' + n1(cy - 11 * k) + 'q' + n1(5 * k) + ' ' + n1(-4 * k) + ' ' + n1(10 * k) + ' ' + n1(-1 * k), line, n1(2.2 * k));
      s += L('M' + n1(cx + 13 * k) + ' ' + n1(cy - 11 * k) + 'q' + n1(-5 * k) + ' ' + n1(-4 * k) + ' ' + n1(-10 * k) + ' ' + n1(-1 * k), line, n1(2.2 * k));
    } else if (kind === 'smug') {
      s += L('M' + n1(cx - 5 * k) + ' ' + n1(my + 2 * k) + 'q' + n1(6 * k) + ' ' + n1(4 * k) + ' ' + n1(11 * k) + ' ' + n1(-2 * k), line, n1(2.4 * k));
    } else if (kind === 'worry') {
      s += L('M' + n1(cx - 5 * k) + ' ' + n1(my + 3 * k) + 'q' + n1(2.5 * k) + ' ' + n1(-3 * k) + ' ' + n1(5 * k) + ' 0t' + n1(5 * k) + ' 0', line, n1(2 * k));
    } else {
      s += E(n1(cx), n1(my + k), n1(2.4 * k), n1(2.4 * k), line);
    }
    return s;
  }

  // thick outlined limb with a round mitten at the end
  function arm(d, hx, hy, type, k) {
    return L(d, INK, 13 * k) + L(d, PC[type], 7.5 * k) + C(hx, hy, n1(6.6 * k), PC[type], n1(3 * k));
  }

  /* ------------------------------------------------------------------ parcels, potato, clock */

  // small taped parcel centred on 0,0
  function parcel(s, tape) {
    var h = s / 2;
    return R(-h, -h, s, s, CARD, Math.max(1.5, s * 0.09), 2) +
      R(n1(-h + s * 0.08), n1(-h + s * 0.08), n1(s * 0.84), n1(s * 0.12), '#D9B182') +
      R(-h, n1(-s * 0.15), s, n1(s * 0.3), tape, Math.max(1, s * 0.06));
  }

  // potato with a fuse, about 40 units wide, centred on 0,0
  function potatoSvg(face) {
    var s = P('M-21 4C-23 -10 -11 -16 0 -13C8 -11 12 -16 20 -9C27 0 22 15 11 17C2 19 -3 15 -10 17C-18 18 -20 13 -21 4Z', '#C68A4A', 3.5);
    s += L('M-15 -5Q-10 -11 -2 -9', '#E2AE70', 3.4);
    s += C(-14, 8, 1.8, '#8A5A28') + C(16, 6, 2.2, '#8A5A28') + C(9, -8, 1.4, '#8A5A28') + C(-3, 12, 1.4, '#8A5A28');
    if (face) {
      s += E(-6, 0, 4.6, 5.6, WHITE, 2) + E(6, 0, 4.6, 5.6, WHITE, 2) + C(-5, 1.6, 2.2, INK) + C(5, 1.6, 2.2, INK);
      s += L('M-12 -8L-4 -10M12 -8L4 -10', INK, 2.2);
      s += L('M-5 11q2.5 -3 5 0t5 0', INK, 2.2);
    }
    s += L('M6 -13Q7 -22 16 -22', INK, 3.5);
    s += P('M19 -30L21.5 -24.5L28 -25L23.5 -20.5L26 -15L20 -18L15 -15.5L16.5 -21L13 -26L18.5 -25Z', '#FFDD55', 2);
    return s;
  }

  // twin bell alarm clock, about 36 units, centred on 0,0
  function clockSvg(body) {
    var s = L('M-9 12L-13 17M9 12L13 17', INK, 4);
    s += P('M-17 -7Q-19 -19 -7 -17Z', '#FFDD55', 2.6) + P('M17 -7Q19 -19 7 -17Z', '#FFDD55', 2.6);
    s += L('M0 -15V-19M-4 -19H4', INK, 2.6);
    s += C(0, 0, 15, body, 3) + C(0, 0, 10, WHITE, 2.2);
    s += L('M0 -6V0L5 3', INK, 2.8) + C(0, 0, 1.6, INK);
    return s;
  }

  /* ------------------------------------------------------------------ mode pictures */

  function cloudSvg(fill) {
    return P('M-30 10C-40 10 -41 -5 -29 -6C-30 -18 -13 -22 -7 -13C-2 -25 19 -23 18 -10C31 -14 39 9 24 10Z', fill, 3);
  }

  function modePicture(mode) {
    var s = svgOpen('0 0 160 96', '100%', '100%', ' preserveAspectRatio="xMidYMid meet"');
    var bg = R(1.5, 1.5, 157, 93, WALL, 0, 9);
    s += bg;
    var frame = R(1.5, 1.5, 157, 93, 'none', 3, 9);

    function win(x, y, w, h) {
      return R(x, y, w, h, DAY, 3, 2) + R(n1(x + w * 0.55), y + 1.5, n1(w * 0.2), h - 3, SHADE);
    }

    if (mode === 'junk') {
      s += win(10, 34, 40, 46) + win(110, 34, 40, 46);
      s += G(5, 24, 1, awningInner(0, 50, 20)) + G(105, 24, 1, awningInner(3, 50, 20));
      s += R(6, 78, 48, 6, WHITE, 2.5) + R(106, 78, 48, 6, WHITE, 2.5);
      // junk already piled next door
      s += G(120, 71, 1, parcel(14, PLAYERS[0].color)) + G(136, 71, 1, parcel(14, PLAYERS[0].color)) + G(129, 57, 1, parcel(14, PLAYERS[0].color), -9);
      // sender
      s += blockBody([[0, 0], [1, 0]], 3, 16, 60, 14, 2.5) + bigFace(30, 65, 0.62, 'grin', 3, 2, 0);
      // flight
      s += L('M38 40Q80 -8 122 40', INK, 3, ' stroke-dasharray="1 8"');
      s += G(80, 21, 1, parcel(26, PLAYERS[0].color), 18);
      s += L('M54 28L62 26M52 37L60 33', INK, 3);
    } else if (mode === 'pranks') {
      // swapped arrows sign hanging on two strings
      s += L('M56 2L62 24M104 2L98 24', INK, 2);
      s += R(52, 22, 56, 40, '#FFDD55', 3, 5);
      s += G(64, 26, 1.33, '<g fill="' + INK + '">' + pathsSvg(ICONS.flip) + '</g>');
      // fog
      s += G(36, 74, 0.86, cloudSvg(WHITE) + L('M-20 0q6 -6 12 -1q4 5 -2 7q-5 0 -3 -4M6 -5q7 -5 11 1q2 5 -3 5', '#8DB9AA', 2.4));
      s += L('M10 89H44M52 89H60', WHITE, 4);
      // the heavy lodger, falling
      s += blockBody([[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], 9, 108, 24, 15, 2.8);
      s += bigFace(130.5, 45.5, 0.62, 'smug', 9, -1, 2);
      s += L('M122 37l7 3M139 37l-7 3', INK, 2.4);
      s += L('M118 8V18M131 5V17M144 8V18', INK, 3);
    } else if (mode === 'thief') {
      s += win(82, 10, 66, 66);
      s += P('M148 10C130 20 138 46 148 52Z', PLAYERS[1].color, 2.5);
      s += R(76, 74, 78, 9, WHITE, 3, 2);
      s += G(120, 58, 1.1, clockSvg(PLAYERS[3].color), 8);
      // sleeping owner does not notice
      s += blockBody([[0, 0]], 6, 122, 14, 19, 2.5) + bigFace(131.5, 21, 0.6, 'sleep', 6);
      s += L('M144 19h4l-4 5h4', INK, 2.2);
      // the reaching hand
      s += P('M-2 42L42 46L44 72L-2 82Z', '#0F7F63', 3);
      s += R(40, 44, 11, 29, WHITE, 3, 3);
      s += P('M51 48C62 44 72 40 84 40C94 40 101 42 101 47C101 52 92 51 85 52C94 52 100 54 99 58C98 62 90 61 84 61C90 62 94 65 92 69C89 73 80 70 74 70C68 72 60 73 51 68Z', '#FFD2A8', 3);
      s += P('M62 52C66 62 74 66 82 66C86 66 86 72 80 73C70 75 58 68 55 58Z', '#FFD2A8', 3);
      s += L('M18 30H38M10 22H28', INK, 3);
    } else {
      // potato
      s += G(80, 58, 1.55, potatoSvg(true));
      s += L('M34 42q-10 -8 0 -16t0 -16', WHITE, 5);
      s += L('M20 54q-9 -7 0 -14t0 -12', WHITE, 4.5);
      s += L('M136 62q10 -8 0 -16t0 -16', WHITE, 5);
      // oven mitts waiting on both sides
      s += P('M4 93V76C4 66 24 66 24 76C32 70 38 78 30 84L24 90V93Z', PLAYERS[0].color, 3);
      s += P('M156 93V76C156 66 136 66 136 76C128 70 122 78 130 84L136 90V93Z', PLAYERS[3].color, 3);
    }
    return s + frame + '</svg>';
  }

  /* ------------------------------------------------------------------ the facade */

  function flowerPot(x, y, k, bloomColor) {
    var s = '';
    if (bloomColor) {
      s += L('M0 -14V-26M0 -14Q-6 -18 -9 -25M0 -14Q7 -16 10 -22', SHUTTER, 3);
      s += C(0, -28, 5.5, bloomColor, 2.5) + C(-10, -26, 4.5, bloomColor, 2.5) + C(11, -23, 4.5, bloomColor, 2.5);
      s += C(0, -28, 1.8, '#FFDD55');
    } else {
      s += P('M0 -13C-12 -14 -17 -26 -12 -30C-6 -28 -2 -22 0 -16C0 -28 4 -36 9 -35C14 -28 8 -18 1 -14C6 -20 14 -23 17 -19C15 -13 8 -11 0 -13Z', SHUTTER, 2.5);
    }
    s += P('M-10 -12H10L7 2H-7Z', '#D9713F', 3) + R(-12, -16, 24, 6, '#EE9460', 3, 2);
    return G(x, y, k, s);
  }

  function shutters(x, y, w, h) {
    var s = '', half = w / 2, side, k;
    for (side = 0; side < 2; side++) {
      var sx = x + side * half;
      s += R(sx, y, half, h, SHUTTER, 3);
      s += R(sx + 3, y + 3, 5, h - 6, '#48A78B');
      for (k = 0; k < 8; k++) {
        var ly = y + 30 + k * 13.5;
        s += R(sx + 11, n1(ly), half - 20, 5, '#1F6B57', 0, 2) + R(sx + 11, n1(ly + 5), half - 20, 2.5, '#6BC0A5');
      }
      var hx = side ? x + w - 6 : x - 3;
      s += R(hx, y + 26, 9, 7, INK) + R(hx, y + h - 26, 9, 7, INK);
    }
    s += C(x + half - 7, y + h * 0.6, 3.5, '#FFDD55', 2.5) + C(x + half + 7, y + h * 0.6, 3.5, '#FFDD55', 2.5);
    return s;
  }

  var TENANT_X = [28, 214, 386, 564];

  function facade(playerCount) {
    var n = Math.max(0, Math.min(4, playerCount | 0));
    var S0 = scenes('facade');
    if (S0) return S0.facade(themeId, PLAYERS.slice(0, n).map(function (p) { return p.id; }));
    var W = 124, WY = 88, H = 146, SY = WY + H;
    var s = svgOpen('0 0 720 300', '100%', '100%', ' preserveAspectRatio="xMidYMax slice"');
    var i, k, x, y;

    // wall
    s += R(-400, -400, 1520, 800, WALL);
    // a few bare bricks
    var bricks = [[10, 60], [32, 72], [172, 132], [184, 146], [170, 262], [300, 44], [322, 56], [528, 250], [694, 120], [682, 134], [700, 262], [372, 268]];
    for (i = 0; i < bricks.length; i++) s += R(bricks[i][0], bricks[i][1], 20, 8, '#E3899C', 0, 2);
    // cornice
    s += R(-400, -400, 1520, 414, SHUTTER);
    s += R(-400, 14, 1520, 14, WHITE, 3);
    for (x = -392; x < 1120; x += 24) s += R(x, 28, 12, 9, WHITE, 2.5);

    // drainpipe
    s += R(354, 36, 14, 236, SHUTTER, 3) + R(357, 40, 3.5, 228, '#6BC0A5');
    s += R(346, 28, 30, 14, SHUTTER, 3, 3);
    for (y = 92; y < 260; y += 76) s += R(350, y, 22, 7, INK, 0, 2);
    s += P('M354 270V282Q354 290 364 290H384V278H372Q368 278 368 272V270Z', SHUTTER, 3);

    // windows
    for (i = 0; i < 4; i++) {
      x = TENANT_X[i];
      s += R(x - 7, WY - 6, W + 14, H + 8, WHITE, 3, 3);
      if (i < n) {
        s += R(x, WY, W, H, DAY, 3);
        for (k = 1; k < 6; k += 2) s += R(n1(x + k * W / 6), WY + 1.5, n1(W / 6), H - 3, SHADE);
        // curtain in the owner's colour, on the outer side
        var cs = i < 2 ? x : x + W, dir = i < 2 ? 1 : -1;
        s += P('M' + cs + ' ' + WY + 'h' + (dir * 34) + 'q' + (-dir * 4) + ' 44 ' + (-dir * 23) + ' 68q' + (dir * 9) + ' 34 ' + (dir * 3) + ' 78h' + (-dir * 14) + 'Z', PLAYERS[i].color, 3);
        s += L('M' + (cs + dir * 13) + ' ' + (WY + 26) + 'q' + (dir * 2) + ' 24 ' + (-dir * 5) + ' 40', PLAYERS[i].light, 3);
        s += R(cs + (dir > 0 ? 1 : -16), WY + 66, 15, 7, '#FFDD55', 2.5, 2);
      } else {
        s += shutters(x, WY, W, H);
      }
    }

    // tenants: each one is a different piece
    if (n > 0) {
      // Moon window: yellow T lobbing a box
      x = TENANT_X[0];
      s += blockBody([[1, 0], [0, 1], [1, 1], [2, 1]], 3, x + 8, 172, 34, 3.5);
      s += bigFace(x + 59, 188, 1.08, 'grin', 3, 2, -0.5);
      s += arm('M' + (x + 98) + ' 222Q' + (x + 120) + ' 206 ' + (x + 112) + ' 154', x + 112, 150, 3, 1);
    }
    if (n > 1) {
      // Bolt window: purple L who sees it coming
      x = TENANT_X[1];
      s += blockBody([[0, 0], [0, 1], [0, 2], [1, 2]], 7, x + 50, 138, 34, 3.5);
      s += bigFace(x + 67, 154, 1.02, 'gasp', 7, -2, -2);
    }
    if (n > 2) {
      // Clover window: pink S, yawning in a nightcap, with a mug
      x = TENANT_X[2];
      s += blockBody([[1, 0], [2, 0], [0, 1], [1, 1]], 4, x + 12, 173, 34, 3.5);
      s += bigFace(x + 65, 188, 1.02, 'yawn', 4);
      s += P('M' + (x + 46) + ' 173C' + (x + 52) + ' 144 ' + (x + 84) + ' 137 ' + (x + 104) + ' 155C' + (x + 96) + ' 155 ' + (x + 90) + ' 161 ' + (x + 88) + ' 173Z', PLAYERS[2].color, 3);
      s += C(x + 105, 157, 7, WHITE, 3) + R(x + 43, 168, 49, 9, WHITE, 3, 4);
      s += L('M' + (x + 62) + ' 158h9M' + (x + 70) + ' 149h8', WHITE, 3.5);
      s += L('M' + (x + 101) + ' 207q-6 -7 0 -13t0 -12', WHITE, 4);
      s += R(x + 91, 213, 20, 20, WHITE, 3, 3) + L('M' + (x + 111) + ' 217q9 0 8 7q-1 6 -8 5', INK, 3.5) + R(x + 93, 220, 16, 6, PLAYERS[2].color);
      s += arm('M' + (x + 72) + ' 221Q' + (x + 80) + ' 234 ' + (x + 92) + ' 227', x + 92, 227, 4, 0.9);
    }
    if (n > 3) {
      // Fish window: orange corner piece, smug
      x = TENANT_X[3];
      s += blockBody([[0, 0], [0, 1], [1, 1]], 8, x + 14, 160, 40, 3.5);
      s += bigFace(x + 34, 177, 1.15, 'smug', 8, 2.4, 2.6);
      s += L('M' + (x + 78) + ' 164h11l-11 12h11M' + (x + 92) + ' 142h8l-8 9h8', INK, 3);
    }

    // sills, awnings
    for (i = 0; i < 4; i++) {
      x = TENANT_X[i];
      s += R(x - 14, SY, W + 28, 13, WHITE, 3, 3);
      s += R(x - 8, SY + 9, W + 16, 3, '#E3C3CB');
      s += G(x - 14, 56, 1, awningInner(i, W + 28, 50));
      s += '<g fill="' + PLAYERS[i].ink + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round" transform="translate(' + (x + W / 2 - 15) + ' 60) scale(1.25)">' + pathsSvg([symbolD(i)]) + '</g>';
    }
    // hands resting over the sills
    if (n > 0) s += C(TENANT_X[0] + 18, SY + 1, 7.5, PC[3], 3) + C(TENANT_X[0] + 34, SY + 1, 7.5, PC[3], 3);
    if (n > 1) s += arm('M' + (TENANT_X[1] + 54) + ' 214Q' + (TENANT_X[1] + 28) + ' 208 ' + (TENANT_X[1] + 28) + ' 234', TENANT_X[1] + 28, 235, 7, 1);
    if (n > 3) s += arm('M' + (TENANT_X[3] + 18) + ' 214Q' + (TENANT_X[3] - 2) + ' 214 ' + (TENANT_X[3] + 6) + ' 234', TENANT_X[3] + 6, 235, 8, 1);

    // flying box with its dashed arc, from the first window to the second
    if (n > 1) {
      s += L('M146 134C160 88 222 86 250 140', INK, 3.5, ' stroke-dasharray="2 10"');
      s += G(192, 104, 1, parcel(30, PLAYERS[0].color), 16);
    } else {
      s += G(154, 126, 1, parcel(26, PLAYERS[0].color), 14);
    }

    // sill life
    if (n > 1) s += flowerPot(TENANT_X[1] + 112, SY - 2, 0.9, PLAYERS[3].color);
    s += flowerPot(TENANT_X[2] + 8, SY - 2, 0.85);
    // sleeping cat on the last sill (it moves to the edge when somebody is home)
    var catX = n > 3 ? TENANT_X[3] + 108 : TENANT_X[3] + 76;
    var cat = '';
    cat += P('M18 -2C40 0 40 16 30 22C24 24 24 16 29 13C30 7 26 3 20 4Z', '#F2882E', 3);
    cat += P('M-22 0C-24 -20 -6 -30 8 -27C22 -25 28 -14 26 0Z', '#F2882E', 3);
    cat += P('M-28 -13L-28 -30L-18 -24Q-12 -26 -7 -24L2 -30L2 -13C2 1 -28 1 -28 -13Z', '#F2882E', 3);
    cat += L('M-22 -15q4 4 7 0M-10 -15q4 4 7 0', INK, 2.2) + P('M-15 -10H-11L-13 -7Z', INK);
    cat += L('M8 -26q0 6 -3 9M17 -23q0 6 -3 9', '#C56412', 3.5);
    s += G(catX, SY, n > 3 ? 0.85 : 1, cat);

    // laundry line under the right pair of windows
    s += L('M392 254Q520 274 690 252', INK, 2.5);
    s += P('M414 257L424 260L430 256L440 265L435 271L431 268L430 285L413 283L414 265L409 268L405 261Z', PLAYERS[2].color, 3);
    s += P('M462 263H474L473 276Q482 278 480 284Q476 288 462 283Z', WHITE, 3) + R(462, 266, 11, 4, PLAYERS[3].color);
    s += P('M486 264H498L497 277Q506 279 504 285Q500 289 486 284Z', WHITE, 3) + R(486, 267, 11, 4, PLAYERS[3].color);
    s += P('M528 264H566L570 290L553 291L547 274L541 291L524 290Z', PLAYERS[0].color, 3) + L('M530 269H564', PLAYERS[0].light, 2.5);
    s += R(596, 262, 28, 24, '#FFDD55', 3, 2) + L('M596 270H624M596 278H624', '#E3B62B', 3);
    var pegs = [[416, 256], [432, 257], [466, 262], [491, 263], [532, 263], [561, 263], [600, 261], [620, 260]];
    for (i = 0; i < pegs.length; i++) s += R(pegs[i][0], pegs[i][1] - 4, 5, 10, CARD, 1.8, 1);

    // ground ledge and big plants
    s += R(-400, 290, 1520, 200, SHUTTER, 3);
    s += flowerPot(44, 289, 1.1);
    s += flowerPot(88, 289, 0.85, '#FFFFFF');
    s += flowerPot(312, 288, 1.15, PLAYERS[0].color);
    return s + '</svg>';
  }

  /* ------------------------------------------------------------------ the winner at the window */

  function tenant(i) {
    i = i === 1 || i === 2 || i === 3 ? i : 0;
    var pl = PLAYERS[i];
    var S0 = scenes('winner');
    if (S0) return S0.winner(themeId, pl.id);
    var s = svgOpen('0 0 160 200', '100%', '100%', ' preserveAspectRatio="xMidYMid meet"');
    var k;
    s += R(1.5, 1.5, 157, 197, WALL, 3, 10);
    s += R(17, 44, 126, 128, WHITE, 3, 3) + R(23, 50, 114, 120, DAY, 3);
    for (k = 1; k < 6; k += 2) s += R(23 + k * 19, 51.5, 19, 117, SHADE);
    s += G(20, 61, 1, Cast.figure(pl.id, 'happy'));
    s += R(9, 169, 142, 13, WHITE, 3, 3) + R(14, 178, 132, 3, '#E3C3CB');
    s += G(8, 12, 1, awningInner(i, 144, 46));
    s += '<g fill="' + pl.ink + '" stroke="' + INK + '" stroke-width="1.6" stroke-linejoin="round" transform="translate(66 15) scale(1.2)">' + pathsSvg([symbolD(i)]) + '</g>';
    s += flowerPot(24, 190, 0.95, '#D93A2B') + flowerPot(136, 190, 0.95, WHITE);
    var bits = [[14, 68, 20, PC[2]], [146, 66, -30, PC[1]], [12, 118, -15, PC[5]], [148, 130, 35, PC[3]], [52, 191, -25, PC[3]], [96, 193, 30, PC[1]]];
    for (k = 0; k < bits.length; k++) s += G(bits[k][0], bits[k][1], 1, R(-5, -2.8, 10, 5.6, bits[k][3], 1.8, 1), bits[k][2]);
    return s + '</svg>';
  }

  /* ------------------------------------------------------------------ canvas sprites */

  function makeCanvas(w, h) {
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

  // face states: 0 none, 1 asleep, 2 awake looking down, 3 left, 4 right, 5 wide open (clearing)
  function drawFace(g, type, S, dpr, state) {
    var css = S / dpr;
    var cx = S / 2;
    var lx = state === 3 ? -1 : state === 4 ? 1 : 0;
    var ly = state === 3 || state === 4 ? 0.3 : state === 5 ? 0 : 1;
    var line = EYE[type];
    var side;
    var tnt = state === 6;
    if (tnt) { state = 2; ly = 0; }

    if (css < 17) {
      if (state === 1) return;
      var u = Math.max(1, Math.round(dpr));
      var ew = 2 * u, eh = 3 * u, ring = u;
      var y = Math.round(S * 0.46 - eh / 2);
      var mid = Math.round(cx);
      for (side = 0; side < 2; side++) {
        var x = side ? mid + u : mid - u - ew;
        g.fillStyle = INK;
        g.fillRect(x - ring, y - ring, ew + 2 * ring, eh + 2 * ring);
        g.fillStyle = WHITE;
        g.fillRect(x, y, ew, eh);
        g.fillStyle = INK;
        g.fillRect(x + (lx < 0 ? 0 : lx > 0 ? u : (side ? 0 : u)), y + (ly > 0.5 ? eh - u : u), u, u);
      }
      if (tnt) { g.fillStyle = WHITE; g.fillRect(mid - 3 * u, y + eh + 2 * u, 6 * u, u); }
      return;
    }

    var k = S / 32;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    if (state === 1) {
      g.strokeStyle = line;
      g.lineWidth = Math.max(dpr * 1.2, 2.3 * k);
      for (side = -1; side <= 1; side += 2) {
        var ex0 = cx + side * 6 * k;
        g.beginPath();
        g.moveTo(ex0 - 3.8 * k, 13.5 * k);
        g.quadraticCurveTo(ex0, 17.5 * k, ex0 + 3.8 * k, 13.5 * k);
        g.stroke();
      }
    } else {
      var big = state === 5 ? 1.15 : 1;
      for (side = -1; side <= 1; side += 2) {
        var ex = cx + side * 5.4 * k, ey = 14 * k;
        g.beginPath();
        g.ellipse(ex, ey, 4.7 * k * big, 5.8 * k * big, 0, 0, 6.2832);
        g.fillStyle = WHITE;
        g.fill();
        g.lineWidth = Math.max(dpr * 0.8, 1.4 * k);
        g.strokeStyle = INK;
        g.stroke();
        g.beginPath();
        g.arc(ex + lx * 1.9 * k, ey + ly * 2.1 * k, (state === 5 ? 1.9 : 2.5) * k, 0, 6.2832);
        g.fillStyle = INK;
        g.fill();
      }
      if ((type === 9 || tnt) && state !== 5) {
        g.strokeStyle = line;
        g.lineWidth = Math.max(dpr, 2.2 * k);
        g.beginPath();
        g.moveTo(6 * k, 5.6 * k); g.lineTo(13.5 * k, 8.4 * k);
        g.moveTo(26 * k, 5.6 * k); g.lineTo(18.5 * k, 8.4 * k);
        g.stroke();
      }
    }

    if (tnt) {
      // a wide grin with teeth
      g.beginPath();
      g.moveTo(7.5 * k, 22 * k);
      g.quadraticCurveTo(16 * k, 24 * k, 24.5 * k, 22 * k);
      g.quadraticCurveTo(22 * k, 30 * k, 16 * k, 30 * k);
      g.quadraticCurveTo(10 * k, 30 * k, 7.5 * k, 22 * k);
      g.fillStyle = WHITE;
      g.fill();
      g.strokeStyle = INK;
      g.lineWidth = Math.max(dpr, 1.4 * k);
      g.moveTo(8.8 * k, 25.6 * k); g.lineTo(23.2 * k, 25.6 * k);
      g.moveTo(13 * k, 23 * k); g.lineTo(13 * k, 29.3 * k);
      g.moveTo(19 * k, 23 * k); g.lineTo(19 * k, 29.3 * k);
      g.stroke();
      return;
    }
    if (css < 20) return;
    var my = 24 * k;
    g.strokeStyle = line;
    g.fillStyle = line;
    g.lineWidth = Math.max(dpr, 1.9 * k);
    g.beginPath();
    if (state === 5 || (state === 1 && (type === 1 || type === 4 || type === 7))) {
      g.ellipse(cx, my + 0.4 * k, (state === 5 ? 2.8 : 1.9) * k, (state === 5 ? 3.2 : 2.1) * k, 0, 0, 6.2832);
      g.fill();
    } else if (type === 9) {
      g.moveTo(cx - 4 * k, my + 1.5 * k); g.quadraticCurveTo(cx, my - 2 * k, cx + 4 * k, my + 1.5 * k);
      g.stroke();
    } else if (state === 1 && (type === 2 || type === 8)) {
      g.moveTo(cx - 2.6 * k, my); g.lineTo(cx + 2.6 * k, my);
      g.stroke();
    } else if (state === 1 && type === 5) {
      g.moveTo(cx - 4 * k, my); g.quadraticCurveTo(cx - 2 * k, my - 2 * k, cx, my); g.quadraticCurveTo(cx + 2 * k, my + 2 * k, cx + 4 * k, my);
      g.stroke();
    } else {
      g.moveTo(cx - 3.8 * k, my - 0.8 * k); g.quadraticCurveTo(cx, my + 3.2 * k, cx + 3.8 * k, my - 0.8 * k);
      g.stroke();
    }
  }

  // one cell of a joined body
  function pieceSprite(type, mask, face, S, dpr) {
    var c = makeCanvas(S, S), g = c.getContext('2d');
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

    // inner corners (the O has its diagonal filled, everything else turns a corner there)
    if (type !== 2) {
      g.fillStyle = INK;
      if (up && lf) g.fillRect(0, 0, o, o);
      if (up && rt) g.fillRect(S - o, 0, o, o);
      if (dn && lf) g.fillRect(0, S - o, o, o);
      if (dn && rt) g.fillRect(S - o, S - o, o, o);
    }
    if (type === 9 && css >= 14) {
      // clunkers have rivets
      var rv = Math.max(1, Math.round(S * 0.07));
      g.fillStyle = INK;
      if (!face) { g.beginPath(); g.arc(S / 2, S / 2, rv * 1.3, 0, 6.2832); g.fill(); }
    }
    if (face) drawFace(g, type, S, dpr, face);
    return c;
  }

  function fillSymbol(g, i, x, y, size, fill) {
    canvasPaths(g, [symbolD(i)], x, y, size, fill);
  }

  // junk cell, code 11..14 = sender 0..3, 15 = bomb
  function junkSprite(code, S, dpr) {
    var c = makeCanvas(S, S), g = c.getContext('2d');
    var css = S / dpr;
    var o = Math.max(Math.round(dpr), outlineWidth(S, dpr) - Math.round(dpr)); // thinner, so more cardboard shows
    var sender = code - 11;
    var tape = sender >= 0 && sender < 4 ? PLAYERS[sender].color : INK;
    var S0 = scenes('paintJunk');
    if (S0) {
      var path = sender >= 0 && sender < 4 && css >= 20 && typeof Path2D === 'function' ? new Path2D(symbolD(sender)) : null;
      g.save();
      S0.paintJunk(g, themeId, 0, 0, S, sender >= 0 && sender < 4 ? tape : T().ink, path);
      g.restore();
      return c;
    }
    var rad = Math.round(S * 0.1);
    g.fillStyle = INK;
    roundPath(g, 0, 0, S, S, rad, rad, rad, rad);
    g.fill();
    g.fillStyle = CARD;
    g.fillRect(o, o, S - 2 * o, S - 2 * o);
    var e = Math.max(1, Math.round(S * 0.08));
    g.fillStyle = '#D9B182';
    g.fillRect(o, o, S - 2 * o, e);
    g.fillRect(o, o, e, S - 2 * o);
    g.fillStyle = '#9D7044';
    g.fillRect(o, S - o - e, S - 2 * o, e);
    g.fillRect(S - o - e, o + e, e, S - 2 * o - e);

    var th = Math.max(2, Math.round(S * (sender < 0 || sender > 3 ? 0.2 : css >= 20 ? 0.44 : 0.34)));
    var ty = Math.round((S - th) / 2);
    var edge = css >= 17 ? Math.max(1, Math.round(dpr)) : 0;
    g.fillStyle = INK;
    g.fillRect(o, ty - edge, S - 2 * o, th + 2 * edge);
    g.fillStyle = tape;
    g.fillRect(o, ty, S - 2 * o, th);
    if (css >= 20) {
      if (sender >= 0 && sender < 4) {
        var sz = th * 1.02;
        fillSymbol(g, sender, (S - sz) / 2, ty + (th - sz) / 2, sz, PLAYERS[sender].ink);
      }
    } else if (css >= 14) {
      // flap seam above the tape
      g.fillStyle = '#9D7044';
      g.fillRect(Math.round(S / 2), o + e, Math.max(1, Math.round(dpr)), ty - o - e - edge);
    }
    return c;
  }

  // one cell of a mattress or a trunk: linked cells of junk run together. side bits: 2 right, 8 left
  function longSprite(code, sides, S, dpr) {
    var c = makeCanvas(S, S), g = c.getContext('2d');
    var o = outlineWidth(S, dpr), sender = code - 11;
    var color = sender >= 0 && sender < 4 ? PLAYERS[sender].color : '#5D6B73';
    var l = sides & 8 ? 0 : o, r = sides & 2 ? 0 : o, rad = Math.round(S * 0.24);
    g.fillStyle = INK;
    roundPath(g, 0, 0, S, S, l ? rad : 0, r ? rad : 0, r ? rad : 0, l ? rad : 0);
    g.fill();
    g.fillStyle = '#FFFFFF';
    var inner = Math.max(1, rad - o);
    roundPath(g, l, o, S - l - r, S - 2 * o, l ? inner : 0, r ? inner : 0, r ? inner : 0, l ? inner : 0);
    g.fill();
    // ticking in the sender's colour
    var w = Math.max(1, Math.round(S * 0.2));
    g.fillStyle = color;
    g.fillRect(Math.round(S * 0.18), o, w, S - 2 * o);
    g.fillRect(Math.round(S * 0.62), o, w, S - 2 * o);
    // the seam
    g.fillStyle = INK;
    g.fillRect(l, Math.round(S * 0.66), S - l - r, Math.max(1, Math.round(S * 0.07)));
    return c;
  }

  // solid squeeze row: a brick ledge, drawn one cell at a time so that neighbours run together
  function brickSprite(S, dpr) {
    var c = makeCanvas(S, S), g = c.getContext('2d');
    var o = outlineWidth(S, dpr);
    var m = Math.max(1, Math.round(S / 16));
    g.fillStyle = INK;
    g.fillRect(0, 0, S, S);
    g.fillStyle = BRICK;
    var top = o + m;
    var bh = Math.floor((S - top - 2 * m) / 2);
    g.fillRect(0, top, Math.round(S / 2) - m, bh);
    g.fillRect(Math.round(S / 2), top, S - Math.round(S / 2) - m, bh);
    var y2 = top + bh + m;
    var q = Math.round(S / 4);
    g.fillRect(0, y2, q - m, bh);
    g.fillRect(q, y2, Math.round(S / 2) - m, bh);
    g.fillRect(q + Math.round(S / 2), y2, S - q - Math.round(S / 2), bh);
    g.fillStyle = '#4C8173';
    g.fillRect(0, 0, S, m);
    return c;
  }

  // the goodie inside a cell: a white round-cornered patch with the goodie on it
  function goodieSprite(kind, S, dpr) {
    var c = makeCanvas(S, S), g = c.getContext('2d');
    var u = Math.max(1, Math.round(dpr));
    var small = S / dpr < 17;
    var m = small ? u : Math.round(S * 0.11);
    var r = Math.round(S * 0.2);
    g.fillStyle = INK;
    roundPath(g, m, m, S - 2 * m, S - 2 * m, r, r, r, r);
    g.fill();
    var o = small ? Math.max(1, Math.round(dpr * 0.75)) : Math.max(u, Math.round(S * 0.05));
    var ri = Math.max(1, r - o);
    g.fillStyle = WHITE;
    roundPath(g, m + o, m + o, S - 2 * (m + o), S - 2 * (m + o), ri, ri, ri, ri);
    g.fill();
    var size = S - 2 * (m + o) - (small ? 0 : Math.round(S * 0.04));
    paintGoodie(g, kind, (S - size) / 2, (S - size) / 2, size);
    return c;
  }

  function spriteCache() {
    var map = new Map();
    var S = 16, dpr = 1, gen = 0;
    function get(key, make) {
      var c = map.get(key);
      if (!c) { c = make(); map.set(key, c); }
      return c;
    }
    return {
      // forgets everything when the size, the theme or the cast changed, and never otherwise
      reset: function (s, d) {
        if (s !== S || d !== dpr || gen !== generation) { S = s; dpr = d; gen = generation; map.clear(); }
      },
      piece: function (type, mask, face) {
        return get(type * 1000 + (mask & 15) * 10 + face, function () { return pieceSprite(type, mask & 15, face, S, dpr); });
      },
      long: function (code, sides) { return get('l' + code + '.' + sides, function () { return longSprite(code, sides, S, dpr); }); },
      junk: function (code) { return get('j' + code, function () { return junkSprite(code, S, dpr); }); },
      good: function (kind) { return get('g' + kind, function () { return goodieSprite(kind, S, dpr); }); },
      // squeeze rows; a theme may draw each column a little differently
      brick: function (col) {
        var S0 = scenes('paintSolid');
        if (!S0) return get('b', function () { return brickSprite(S, dpr); });
        return get('b' + col, function () {
          var c = makeCanvas(S, S), g = c.getContext('2d');
          S0.paintSolid(g, themeId, 0, 0, S, col);
          return c;
        });
      }
    };
  }

  /* ------------------------------------------------------------------ piece geometry */

  // the board of the game, in cells; the top HID rows are never shown
  var Rules = typeof globalThis !== 'undefined' && globalThis.RowdyEngine || { W: 9, H: 21, HIDDEN: 4 };
  var COLS = Rules.W, FULL = Rules.H, HID = Rules.HIDDEN, ROWS = FULL - HID;

  // only used when the engine is not on the page
  var BOXES = [null,
    ['...', 'XXX', '...'], ['XX', 'XX'], ['X.X', 'XXX', '...'], ['XX.', 'XXX', '...'], ['X...', 'XXXX', '....', '....'],
    ['X..', 'XXX', '...'], ['..X', 'XXX', '...'], ['X.', 'XX'], ['.X.', 'XXX', '.X.']];

  function cellsOf(type, rot) {
    var E0 = typeof globalThis !== 'undefined' ? globalThis.RowdyEngine : null;
    if (E0 && E0.cellsOf) return E0.cellsOf(type, rot);
    var b = BOXES[type], n = b.length, out = [], x, y, r;
    for (y = 0; y < n; y++) {
      for (x = 0; x < n; x++) {
        if (b[y][x] !== 'X') continue;
        var cx = x, cy = y;
        for (r = 0; r < (rot & 3); r++) { var t = cx; cx = n - 1 - cy; cy = t; }
        out.push([cx, cy]);
      }
    }
    return out;
  }

  function fits(player, cells, x, y) {
    for (var i = 0; i < cells.length; i++) {
      var cx = x + cells[i][0], cy = y + cells[i][1];
      if (cx < 0 || cx >= COLS || cy >= FULL) return false;
      if (cy >= 0 && player.board[cy * COLS + cx]) return false;
    }
    return true;
  }

  function linkMasks(cells) {
    var has = {}, i;
    for (i = 0; i < cells.length; i++) has[cells[i][0] + ',' + cells[i][1]] = 1;
    return cells.map(function (c) {
      return (has[c[0] + ',' + (c[1] - 1)] ? 1 : 0) | (has[(c[0] + 1) + ',' + c[1]] ? 2 : 0) |
        (has[c[0] + ',' + (c[1] + 1)] ? 4 : 0) | (has[(c[0] - 1) + ',' + c[1]] ? 8 : 0);
    });
  }

  // Which cell wears the face. The same choice as the engine makes (the first best-connected cell
  // at rotation 0, followed through the turns), so the face does not jump when a piece locks.
  function faceIndex(type) {
    var cells = cellsOf(type, 0), best = 0, bestCount = -1;
    cells.forEach(function (a, i) {
      var n = 0;
      cells.forEach(function (b) { if (Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1) n++; });
      if (n > bestCount) { bestCount = n; best = i; }
    });
    return best;
  }

  // another cell for the face when the usual one holds a goodie (first joined neighbour: up, right, down, left)
  function otherFace(masks, cells, i) {
    var step = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    for (var d = 0; d < 4; d++) {
      if (!(masks[i] & (1 << d))) continue;
      for (var j = 0; j < cells.length; j++) {
        if (cells[j][0] === cells[i][0] + step[d][0] && cells[j][1] === cells[i][1] + step[d][1]) return j;
      }
    }
    return -1;
  }

  // which board cells wear a face, as { index: true }
  function faceCells(player) {
    var out = {}, links = player.links, goods = player.goods, i, d;
    if (!links) return out;
    var step = [-COLS, 1, COLS, -1];
    for (i = 0; i < player.board.length; i++) {
      if (!(links[i] & 16)) continue;
      if (!goods || !goods[i]) { out[i] = true; continue; }
      for (d = 0; d < 4; d++) {
        var j = i + step[d];
        if ((links[i] & (1 << d)) && player.board[j] && !goods[j]) { out[j] = true; break; }
      }
    }
    return out;
  }

  /* ------------------------------------------------------------------ board */

  function fogLayer(w, S, t) {
    var h = 8 * S;
    var lip = Math.round(S * 0.55);
    var c = makeCanvas(w, h + lip), g = c.getContext('2d');
    var k = S, i;
    g.globalAlpha = 0.965;
    g.fillStyle = t.fog;
    g.beginPath();
    g.moveTo(0, lip);
    var bumps = 5, bw = w / bumps;
    for (i = 0; i < bumps; i++) g.quadraticCurveTo(bw * i + bw / 2, -lip * 0.75, bw * (i + 1), lip);
    g.lineTo(w, h + lip);
    g.lineTo(0, h + lip);
    g.closePath();
    g.fill();
    g.globalAlpha = 1;
    g.strokeStyle = t.ghost;
    g.lineCap = 'round';
    g.lineWidth = Math.max(2, S * 0.2);
    g.globalAlpha = 0.4;
    function curl(x, y, r, dir) {
      g.beginPath();
      g.moveTo(x - dir * r * 2.6, y + r);
      g.lineTo(x, y + r);
      if (dir > 0) g.arc(x, y, r, Math.PI / 2, -Math.PI, true);
      else g.arc(x, y, r, Math.PI / 2, 2 * Math.PI, false);
      g.arc(x, y, r * 0.45, dir > 0 ? Math.PI : 0, dir > 0 ? 0 : Math.PI, false);
      g.stroke();
    }
    curl(3.4 * k, lip + 1.4 * k, 0.75 * k, 1);
    curl(6.8 * k, lip + 3.6 * k, 0.65 * k, -1);
    curl(2.9 * k, lip + 5.7 * k, 0.6 * k, 1);
    curl(7.6 * k, lip + 6.6 * k, 0.45 * k, 1);
    g.beginPath();
    g.moveTo(6.6 * k, lip + 1.1 * k); g.lineTo(8.8 * k, lip + 1.1 * k);
    g.moveTo(0.8 * k, lip + 3.9 * k); g.lineTo(2.6 * k, lip + 3.9 * k);
    g.moveTo(4.6 * k, lip + 7.2 * k); g.lineTo(5.9 * k, lip + 7.2 * k);
    g.stroke();
    return { canvas: c, lip: lip };
  }

  function createBoard(canvas) {
    var g = canvas.getContext('2d');
    var cache = spriteCache();
    var S = 0, dpr = 1;
    var stack = null, stackKey = '', stackBoard = null, fog = null;
    var clearStart = null, riseStart = null, riseRows = 0, lookDir = 0, lookUntil = 0, lastSig = '';
    var burst = null, falling = null, lostStart = null, dropPending = false, drop = null, drawnGen = 0;

    function resize(cell, ratio) {
      dpr = ratio || 1;
      S = Math.max(4, Math.round((cell || 20) * dpr));
      canvas.width = COLS * S;
      canvas.height = ROWS * S;
      if (canvas.style) {
        canvas.style.width = (COLS * S / dpr) + 'px';
        canvas.style.height = (ROWS * S / dpr) + 'px';
      }
      cache.reset(S, dpr);
      stack = makeCanvas(COLS * S, ROWS * S);
      stackKey = '';
      fog = null;
      lastSig = '';
      drop = null;
      dropPending = false;
    }

    function onEvents(events, p, now) {
      if (!events) return;
      for (var i = 0; i < events.length; i++) {
        var ev = events[i];
        if (ev.p !== p) continue;
        if (ev.type === 'clear') clearStart = now;
        else if (ev.type === 'blast') burst = { start: now, rows: (ev.rows || []).slice() };
        else if (ev.type === 'lifeLost') { lostStart = now; dropPending = true; burst = null; clearStart = null; riseStart = null; falling = null; }
        else if (ev.type === 'move') { lookDir = ev.dx < 0 ? -1 : 1; lookUntil = now + 220; }
        else if (ev.type === 'junkLand') {
          if (!reduced && ev.cells) {
            if (!falling || now - falling.start > 20) falling = { start: now, cells: [] };
            falling.cells = falling.cells.concat(ev.cells);
          }
        } else if (ev.type === 'squeezeRow') {
          if (riseStart !== null && now - riseStart < 20) riseRows++;
          else riseRows = 1;
          riseStart = now;
        } else if (ev.type === 'spawn') { lookUntil = 0; }
        else if (ev.type === 'wipe') { falling = null; riseStart = null; clearStart = null; }
      }
    }

    // is this board cell one of the rows being cleared
    function cellSprite(player, idx, mask, faceState, faces) {
      var v = player.board[idx];
      if (v === 10) return cache.brick(idx % COLS);
      if (v > 10) return player.links && player.links[idx] & 10 ? cache.long(v, player.links[idx] & 10) : cache.junk(v);
      return cache.piece(v, mask, faces[idx] ? faceState : 0);
    }

    function drawCell(to, player, idx, mask, faceState, faces, x, y) {
      to.drawImage(cellSprite(player, idx, mask, faceState, faces), x, y);
      if (player.goods && player.goods[idx]) to.drawImage(cache.good(player.goods[idx]), x, y);
    }

    function rebuildStack(player, clearing, skip) {
      var sg = stack.getContext('2d');
      sg.clearRect(0, 0, stack.width, stack.height);
      var faces = faceCells(player);
      for (var y = HID; y < FULL; y++) {
        if (clearing[y]) continue;
        for (var x = 0; x < COLS; x++) {
          var idx = y * COLS + x;
          if (!player.board[idx] || skip[idx]) continue;
          var mask = player.links ? player.links[idx] & 15 : 0;
          if (clearing[y - 1]) mask &= ~1;
          if (clearing[y + 1]) mask &= ~4;
          drawCell(sg, player, idx, mask, 1, faces, x * S, (y - HID) * S);
        }
      }
    }

    function drawBackground() {
      g.fillStyle = T().boardA;
      g.fillRect(0, 0, COLS * S, ROWS * S);
      g.fillStyle = T().boardB;
      for (var x = 1; x < COLS; x += 2) g.fillRect(x * S, 0, S, ROWS * S);
    }

    // a flat shadow on whatever the piece will come to rest on, one strip per column
    function drawShadow(cells, px, gy) {
      var low = {}, h = Math.max(3 * dpr, Math.round(S * 0.24));
      cells.forEach(function (c) { if (low[c[0]] === undefined || c[1] > low[c[0]]) low[c[0]] = c[1]; });
      g.fillStyle = T().ghost;
      Object.keys(low).forEach(function (k) {
        var col = +k, x = (px + col) * S, y = (gy + low[k] - HID + 1) * S - h;
        var l = low[col - 1] === low[k] ? 0 : Math.round(S * 0.12), r = low[col + 1] === low[k] ? 0 : Math.round(S * 0.12);
        g.fillRect(x + l, y, S - l - r, h);
      });
    }

    function drawRushLines(cells, px, py) {
      var top = {}, i;
      for (i = 0; i < cells.length; i++) {
        var c = cells[i];
        if (top[c[0]] === undefined || c[1] < top[c[0]]) top[c[0]] = c[1];
      }
      var w = Math.max(1, Math.round(S * 0.09));
      g.fillStyle = INK;
      Object.keys(top).forEach(function (k) {
        var x = (px + (+k)) * S, y = (py + top[k] - HID) * S;
        g.fillRect(Math.round(x + S * 0.24), Math.round(y - S * 1.05), w, Math.round(S * 0.8));
        g.fillRect(Math.round(x + S * 0.66), Math.round(y - S * 0.72), w, Math.round(S * 0.55));
      });
    }

    // flat puffs where blasted rows burst: they swell and shrink once, nothing flashes
    function drawPuffs(rows, t) {
      var size = reduced ? 0.45 : Math.sin(Math.min(1, t) * Math.PI) * 0.32 + 0.3 * (1 - t);
      g.lineWidth = Math.max(dpr, S * 0.09);
      g.strokeStyle = INK;
      for (var i = 0; i < rows.length; i++) {
        var y = (rows[i] - HID + 0.5) * S;
        for (var k = 0; k < 5; k++) {
          var x = (k + 0.5) * COLS / 5 * S, r = size * S * (k % 2 ? 1.15 : 0.9);
          if (r < 1) continue;
          var dy = (k % 2 ? -0.25 : 0.2) * S;
          g.fillStyle = k % 2 ? '#FFC928' : WHITE;
          g.beginPath();
          for (var a = 0; a < 6; a++) {
            var an = a * 1.0472 + k;
            g.moveTo(x + Math.cos(an) * r * 0.6 + r * 0.6, y + dy + Math.sin(an) * r * 0.6);
            g.arc(x + Math.cos(an) * r * 0.6, y + dy + Math.sin(an) * r * 0.6, r * 0.6, 0, 6.2832);
          }
          g.stroke();
          g.fill();
        }
      }
    }

    // a heart that breaks once
    function drawBrokenHeart(t) {
      if (typeof Path2D !== 'function') return;
      var size = 4.2 * S;
      var apart = reduced ? 0.6 : Math.min(1, Math.max(0, (t - 0.25) / 0.75));
      var halves = ['M12 6.5C10.500 2.5 6 2 3.500 6C1.500 9.500 2.500 15 12 21.500L9.800 17L13.500 13.500L10 10.500Z',
        'M12 6.500C13.500 2.500 18 2 20.500 6C22.500 9.500 21.500 15 12 21.500L9.800 17L13.500 13.500L10 10.500Z'];
      for (var k = 0; k < 2; k++) {
        var dir = k ? 1 : -1;
        g.save();
        g.translate(COLS / 2 * S + dir * apart * 1.3 * S, 7 * S + apart * apart * 2 * S);
        g.rotate(dir * apart * 0.45);
        g.scale(size / 24, size / 24);
        g.translate(-12, -12);
        var path = new Path2D(halves[k]);
        g.strokeStyle = INK;
        g.lineWidth = 2.6;
        g.lineJoin = 'round';
        g.stroke(path);
        g.fillStyle = '#F4558E';
        g.fill(path);
        g.restore();
      }
    }

    function drawShield() {
      var lw = Math.max(2, Math.round(3 * dpr * (S / dpr < 14 ? 0.67 : 1)));
      g.strokeStyle = '#1D4FB8';
      g.lineWidth = lw;
      g.strokeRect(lw / 2, lw / 2, COLS * S - lw, ROWS * S - lw);
      // in the corner, clear of the place where pieces appear
      var size = Math.round(1.8 * S);
      paintGoodie(g, 'umbrella', COLS * S - size - lw, lw, size);
    }

    // the lit fuse on top of a dynamite piece
    function drawFuse(cells, px, py) {
      var top = 0, i;
      for (i = 1; i < cells.length; i++) if (cells[i][1] < cells[top][1]) top = i;
      var x = (px + cells[top][0] + 0.5) * S, y = (py + cells[top][1] - HID) * S;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x, y - 0.6 * S, x + 0.45 * S, y - 0.5 * S);
      g.strokeStyle = INK;
      g.lineWidth = Math.max(2 * dpr, S * 0.16);
      g.stroke();
      var cx = x + 0.55 * S, cy = y - 0.52 * S, r = Math.max(2.5 * dpr, S * 0.36);
      g.beginPath();
      for (i = 0; i < 10; i++) {
        var a = i * 0.6283, rr = i % 2 ? r * 0.45 : r;
        if (i) g.lineTo(cx + Math.sin(a) * rr, cy - Math.cos(a) * rr); else g.moveTo(cx, cy - rr);
      }
      g.closePath();
      g.lineWidth = Math.max(dpr, S * 0.07);
      g.stroke();
      g.fillStyle = '#FFC928';
      g.fill();
    }

    function draw(match, p, now, opts) {
      if (!S || !match || !match.players || !match.players[p]) return false;
      var player = match.players[p];
      var ghostOn = !opts || opts.ghost !== false;
      cache.reset(S, dpr);
      if (drawnGen !== generation) { drawnGen = generation; stackKey = ''; fog = null; lastSig = ''; drop = null; }
      var clearing = {}, i, y, x;
      var isClearing = player.state === 'clearing' && player.clearRows && player.clearRows.length > 0;
      if (isClearing) for (i = 0; i < player.clearRows.length; i++) clearing[player.clearRows[i]] = 1;

      var prog = 0;
      if (isClearing) {
        var base = Math.max(0, Math.min(1, (18 - player.timer) / 18));
        prog = clearStart === null ? base : Math.max(base, Math.min(base + 1 / 18, (now - clearStart) / 300));
        prog = Math.max(0, Math.min(1, prog));
      }

      var rise = 0;
      if (riseStart !== null) {
        var t = (now - riseStart) / 120;
        if (reduced || t >= 1 || t < 0) riseStart = null;
        else rise = Math.round(riseRows * S * (1 - t) * (1 - t));
      }
      // junk that just landed is drawn on its way down
      var fallT = falling ? (now - falling.start) / 260 : 1;
      if (fallT >= 1 || fallT < 0 || isClearing) falling = null;
      var skip = {};
      if (falling) falling.cells.forEach(function (c) { skip[c[1] * COLS + c[0]] = 1; });
      // a life was lost: keep a picture of the rows that are gone, so that they can drop out
      if (dropPending) {
        dropPending = false;
        if (!reduced && stack) {
          drop = makeCanvas(COLS * S, ROWS * S);
          var dg = drop.getContext('2d');
          for (y = HID; y < FULL; y++) {
            var empty = true;
            for (x = 0; x < COLS; x++) if (player.board[y * COLS + x]) empty = false;
            if (empty) dg.drawImage(stack, 0, (y - HID) * S, COLS * S, S, 0, (y - HID) * S, COLS * S, S);
          }
        }
      }
      var burstT = burst ? Math.max(0, (now - burst.start) / 300) : 1;
      if (burstT >= 1) burst = null;
      var bursting = {};
      if (burst) for (i = 0; i < burst.rows.length; i++) bursting[burst.rows[i]] = 1;
      var lostT = lostStart !== null ? Math.max(0, (now - lostStart) / 800) : 1;
      if (lostT >= 1) { lostStart = null; drop = null; }
      var shielded = player.shieldUntil > match.tick && player.alive !== false;

      var look = lookUntil > now ? lookDir : 0;
      var piece = player.piece;
      var prankId = player.prank ? player.prank.id : '';

      var sig = [generation, ghostOn, shielded, piece && piece.tnt, piece && piece.good ? piece.good.kind + '.' + piece.good.cell : '', match.seed, p, player.boardRev, isClearing ? player.clearRows.join('.') : '',
        piece ? piece.type + ':' + piece.rot + ':' + piece.x + ':' + piece.y : '', prankId, look, S].join('|');
      var animating = isClearing || falling !== null || rise > 0 || riseStart !== null || burst !== null || lostStart !== null;
      if (!animating && sig === lastSig && stackBoard === player.board) return look !== 0;
      lastSig = animating ? '' : sig;

      var key = [match.seed, p, player.boardRev, isClearing ? player.clearRows.join('.') : '', falling ? falling.start : '', S].join('|');
      if (key !== stackKey || stackBoard !== player.board) {
        stackKey = key;
        stackBoard = player.board;
        rebuildStack(player, clearing, skip);
      }

      drawBackground();
      if (prankId === 'flip') {
        // two swapped arrows, six cells wide, centred on visible rows 4-9 and behind everything else
        g.globalAlpha = 0.3;
        canvasPaths(g, ICONS.flip, COLS / 2 * S - 12 * (6 * S / 20), 7 * S - 12 * (6 * S / 20), 24 * (6 * S / 20), T().ghost);
        g.globalAlpha = 1;
      }
      if (rise > 0) g.drawImage(stack, 0, rise);
      else g.drawImage(stack, 0, 0);
      if (falling) falling.cells.forEach(function (c) {
        var at = c[1] * COLS + c[0], deep = c[1] - HID + 1;
        if (player.board[at] > 10) g.drawImage(cellSprite(player, at, 0, 0, {}), c[0] * S, Math.round((deep * fallT * fallT - 1) * S));
      });

      if (isClearing) {
        var slide = reduced ? 0 : Math.max(0, (prog - 0.3) / 0.7);
        slide = slide * slide;
        var faces = faceCells(player);
        for (i = 0; i < player.clearRows.length; i++) {
          y = player.clearRows[i];
          if (y < HID || bursting[y]) continue;
          if (reduced && prog > 0.5) continue;
          var dir = i % 2 ? -1 : 1;
          var off = Math.round(dir * slide * (COLS + 0.5) * S);
          for (x = 0; x < COLS; x++) {
            var idx = y * COLS + x;
            if (!player.board[idx]) continue;
            var mask = player.links ? player.links[idx] & 15 : 0;
            if (!clearing[y - 1]) mask &= ~1;
            if (!clearing[y + 1]) mask &= ~4;
            drawCell(g, player, idx, mask, 5, faces, x * S + off, (y - HID) * S);
          }
        }
      }

      if (burst) {
        // the blasted cells fly apart while they shrink
        if (!reduced && burstT < 0.6 && isClearing) {
          var none = {}, shrink = 1 - burstT / 0.6;
          for (i = 0; i < burst.rows.length; i++) {
            y = burst.rows[i];
            if (y < HID || !clearing[y]) continue;
            for (x = 0; x < COLS; x++) {
              if (!player.board[y * COLS + x]) continue;
              var w = S * shrink;
              g.drawImage(cellSprite(player, y * COLS + x, 0, 5, none),
                (x + 0.5) * S + (x - COLS / 2) * S * burstT * 0.7 - w / 2,
                (y - HID + 0.5) * S + ((x % 3) - 1) * S * burstT * 1.6 - w / 2, w, w);
            }
          }
        }
        drawPuffs(burst.rows.filter(function (r) { return r >= HID; }), burstT);
      }

      if (drop) {
        var fall = Math.min(1, lostT * 800 / 450);
        g.drawImage(drop, 0, Math.round(fall * fall * ROWS * S));
      }

      // danger: stack within four rows of the top of the window
      var danger = false;
      for (i = 0; i < 8 * COLS && !danger; i++) if (player.board[i] && !clearing[(i / COLS) | 0]) danger = true;
      if (danger && player.alive !== false) {
        var dw = Math.max(2, Math.round(S * 0.12));
        var dy = Math.max(2, Math.round(S * 0.16));
        g.fillStyle = INK;
        for (x = 0; x < COLS * S; x += S) g.fillRect(Math.round(x + S * 0.2), dy, Math.round(S * 0.6), dw);
      }

      if (prankId === 'fog') {
        if (!fog) fog = fogLayer(COLS * S, S, T());
        g.drawImage(fog.canvas, 0, (ROWS - 8) * S - fog.lip);
      }

      if (piece) {
        var type = piece.tnt ? 10 : piece.type;
        var cells = cellsOf(piece.type, piece.rot);
        var masks = linkMasks(cells);
        var gy = piece.y;
        while (fits(player, cells, piece.x, gy + 1)) gy++;
        if (ghostOn && gy !== piece.y) drawShadow(cells, piece.x, gy);
        if (prankId === 'rush') drawRushLines(cells, piece.x, piece.y);
        var fi = faceIndex(piece.type);
        var fs = piece.tnt ? 6 : look < 0 ? 3 : look > 0 ? 4 : 2;
        var gc = piece.good ? piece.good.cell : -1;
        if (gc === fi) fi = otherFace(masks, cells, fi);
        for (i = 0; i < cells.length; i++) {
          var cx = (piece.x + cells[i][0]) * S, cy = (piece.y + cells[i][1] - HID) * S;
          g.drawImage(cache.piece(type, masks[i], i === fi ? fs : 0), cx, cy);
          if (i === gc) g.drawImage(cache.good(piece.good.kind), cx, cy);
        }
        if (piece.tnt) drawFuse(cells, piece.x, piece.y);
      }

      if (lostStart !== null) drawBrokenHeart(lostT);
      if (shielded) drawShield();
      return animating || look !== 0;
    }

    return { resize: resize, onEvents: onEvents, draw: draw };
  }

  /* ------------------------------------------------------------------ next previews */

  function createNext(canvas) {
    var g = canvas.getContext('2d');
    var W = 0, H = 0, dpr = 1;
    var caches = [spriteCache(), spriteCache()];
    var last = null, lastGoods = [];

    function resize(w, h, ratio) {
      dpr = ratio || 1;
      W = Math.max(1, Math.round(w * dpr));
      H = Math.max(1, Math.round(h * dpr));
      canvas.width = W;
      canvas.height = H;
      if (canvas.style) { canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; }
      if (last) draw(last, lastGoods);
    }

    function one(type, good, slot, bx, by, bw, bh, unit) {
      if (!BOXES[type]) return;
      var cells = cellsOf(type, 0), i;
      var minx = 9, miny = 9, maxx = 0, maxy = 0;
      for (i = 0; i < cells.length; i++) {
        minx = Math.min(minx, cells[i][0]); maxx = Math.max(maxx, cells[i][0]);
        miny = Math.min(miny, cells[i][1]); maxy = Math.max(maxy, cells[i][1]);
      }
      var cw = maxx - minx + 1, ch = maxy - miny + 1;
      var S = Math.max(3, Math.floor(Math.min(unit, bw / cw, bh / ch)));
      var cache = caches[slot];
      cache.reset(S, dpr);
      var masks = linkMasks(cells), fi = faceIndex(type);
      var ox = Math.round(bx + (bw - cw * S) / 2), oy = Math.round(by + (bh - ch * S) / 2);
      var gc = good ? good.cell : -1;
      if (gc === fi) fi = otherFace(masks, cells, fi);
      for (i = 0; i < cells.length; i++) {
        var x = ox + (cells[i][0] - minx) * S, y = oy + (cells[i][1] - miny) * S;
        g.drawImage(cache.piece(type, masks[i], i === fi ? 1 : 0), x, y);
        if (i === gc) g.drawImage(cache.good(good.kind), x, y);
      }
    }

    function draw(types, nextGoods) {
      last = types ? types.slice(0, 2) : [];
      lastGoods = nextGoods ? nextGoods.slice(0, 2) : [];
      if (!W) return;
      g.clearRect(0, 0, W, H);
      if (W >= H * 1.3) {
        var w1 = Math.round(W * 0.6);
        var u = Math.floor(Math.min(w1 / 4.1, H / 2.15));
        one(last[0], lastGoods[0], 0, 0, 0, w1 - Math.round(W * 0.03), H, u);
        one(last[1], lastGoods[1], 1, w1 + Math.round(W * 0.03), 0, W - w1 - Math.round(W * 0.03), H, Math.floor(u * 0.72));
      } else {
        var h1 = Math.round(H * 0.6);
        var u2 = Math.floor(Math.min(W / 4.1, h1 / 2.2));
        one(last[0], lastGoods[0], 0, 0, 0, W, h1, u2);
        one(last[1], lastGoods[1], 1, 0, h1, W, H - h1, Math.floor(u2 * 0.72));
      }
    }

    return { resize: resize, draw: draw };
  }

  /* ------------------------------------------------------------------ flights */

  function canvasPaths(g, paths, x, y, size, fill) {
    if (typeof Path2D !== 'function') return;
    g.save();
    g.translate(x, y);
    g.scale(size / 24, size / 24);
    g.fillStyle = fill;
    for (var i = 0; i < paths.length; i++) g.fill(new Path2D(paths[i]), 'evenodd');
    g.restore();
  }

  function inkShape(g, d, fill, lw) {
    var p = new Path2D(d);
    g.fillStyle = fill;
    g.fill(p);
    if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(p); }
  }

  // flying objects, drawn in a 40 unit box centred on 0,0
  function drawObject(g, f) {
    var who = PLAYERS[f.player] || PLAYERS[0];
    var k;
    if (typeof Path2D !== 'function') return;
    if (f.kind === 'good') {
      inkShape(g, circ(0, 0, 17), WHITE, 3);
      paintGoodie(g, f.id, -13, -13, 26);
    } else if (f.kind === 'junk' && scenes('paintJunk')) {
      g.save();
      scenes('paintJunk').paintJunk(g, themeId, -16, -16, 32, who.color, new Path2D(symbolD(f.player)));
      g.restore();
    } else if (f.kind === 'junk') {
      inkShape(g, box(-16, -16, 32, 32), CARD, 3.4);
      g.fillStyle = '#D9B182';
      g.fillRect(-13.5, -13.5, 27, 4);
      inkShape(g, box(-16, -7, 32, 14), who.color, 2);
      fillSymbol(g, f.player, -6.5, -6.5, 13, who.ink);
    } else if (f.kind === 'prank') {
      inkShape(g, 'M-19 -15H19V19H-19Z', who.color, 3.4);
      inkShape(g, 'M-14 -10H14V14H-14Z', WHITE, 2);
      canvasPaths(g, ICONS[f.id] || ICONS.flip, -12, -10, 24, INK);
      g.strokeStyle = INK;
      g.lineWidth = 2.6;
      g.stroke(new Path2D('M-9 -15L0 -23L9 -15'));
    } else if (f.kind === 'steal') {
      inkShape(g, 'M-17 -7Q-19 -20 -6 -17Z', '#FFDD55', 2.6);
      inkShape(g, 'M17 -7Q19 -20 6 -17Z', '#FFDD55', 2.6);
      g.strokeStyle = INK; g.lineWidth = 4; g.lineCap = 'round';
      g.stroke(new Path2D('M-9 13L-13 18M9 13L13 18'));
      inkShape(g, circ(0, 0, 16), who.color, 3);
      inkShape(g, circ(0, 0, 11), WHITE, 2.2);
      g.lineWidth = 2.8;
      g.stroke(new Path2D('M0 -7V0L6 3'));
    } else {
      inkShape(g, 'M-19 4C-21 -9 -10 -14 0 -12C7 -10 11 -15 18 -8C24 0 20 14 10 15C2 17 -3 13 -9 15C-16 16 -18 12 -19 4Z', '#C68A4A', 3.4);
      var eyes = [-6, 6];
      for (k = 0; k < 2; k++) {
        inkShape(g, circ(eyes[k], 0, 4.6), WHITE, 1.8);
        inkShape(g, circ(eyes[k], 1.4, 2), INK, 0);
      }
      g.strokeStyle = INK; g.lineWidth = 2.4; g.lineCap = 'round';
      g.stroke(new Path2D('M-4 9Q0 6 4 9M6 -12Q7 -20 14 -20'));
      inkShape(g, 'M18 -28L20 -23L26 -23.5L22 -19.5L24 -14L19 -17L14 -15L15.5 -20L12 -24L17 -23.5Z', '#FFDD55', 2);
    }
  }

  function createFx(canvas) {
    var g = canvas.getContext('2d');
    var W = 0, H = 0, dpr = 1;
    var flights = [];
    var DUR = 450;

    function resize(w, h, ratio) {
      dpr = ratio || 1;
      W = w; H = h;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      if (canvas.style) { canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; }
    }

    function fly(o) {
      if (!o) return;
      var count = o.kind === 'junk' ? Math.max(1, Math.min(4, o.n | 0)) : 1;
      var now = o.now || 0;
      // control point: bulge upwards, or sideways when the flight is nearly vertical
      var mx = (o.x0 + o.x1) / 2, my = (o.y0 + o.y1) / 2;
      var dx = o.x1 - o.x0, dy = o.y1 - o.y0;
      var dist = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / dist, ny = dx / dist;
      var lift = Math.min(dist * 0.42, 190);
      if (Math.abs(ny) < 0.35) {
        if ((mx + nx * lift > W / 2) !== (mx <= W / 2)) { nx = -nx; ny = -ny; }
        lift = Math.min(lift, 90);
      } else if (ny > 0) { nx = -nx; ny = -ny; }
      var cx = mx + nx * lift, cy = my + ny * lift;
      cx = Math.max(24, Math.min(W - 24, cx));
      cy = Math.max(24, Math.min(H - 24, cy));
      var gap = 45;
      for (var i = 0; i < count; i++) {
        flights.push({
          x0: o.x0, y0: o.y0, x1: o.x1, y1: o.y1, cx: cx, cy: cy, kind: o.kind, player: o.player | 0, id: o.id,
          index: i, count: count,
          start: now + (reduced ? 0 : i * gap),
          dur: o.kind === 'good' ? 350 : reduced ? 600 : DUR - (count - 1) * gap,
          still: reduced
        });
      }
      if (flights.length > 32) flights.splice(0, flights.length - 32);
    }

    function at(f, t) {
      var u = 1 - t;
      return [u * u * f.x0 + 2 * u * t * f.cx + t * t * f.x1, u * u * f.y0 + 2 * u * t * f.cy + t * t * f.y1];
    }

    function trail(f, t) {
      var who = PLAYERS[f.player] || PLAYERS[0];
      g.beginPath();
      if (f.still) {
        g.moveTo(f.x0, f.y0);
        g.lineTo(f.x1, f.y1);
      } else {
        var from = Math.max(0, t - 0.65);
        var p0 = at(f, from);
        g.moveTo(p0[0], p0[1]);
        for (var i = 1; i <= 16; i++) {
          var q = at(f, from + (t - from) * i / 16);
          g.lineTo(q[0], q[1]);
        }
      }
      g.lineCap = 'butt';
      g.lineJoin = 'round';
      g.setLineDash([14, 9]);
      g.strokeStyle = INK;
      g.lineWidth = 9;
      g.lineDashOffset = 1;
      g.setLineDash([14, 9]);
      g.stroke();
      g.setLineDash([12, 11]);
      g.lineDashOffset = 0;
      g.strokeStyle = who.color;
      g.lineWidth = 6;
      g.stroke();
      g.setLineDash([]);
    }

    function draw(now) {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, canvas.width, canvas.height);
      flights = flights.filter(function (f) { return now - f.start < f.dur; });
      if (!flights.length) return false;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var scale = Math.max(0.7, Math.min(1.15, Math.min(W, H) / 600));
      var i, f, t;
      for (i = 0; i < flights.length; i++) {
        f = flights[i];
        if (f.index === 0 && f.kind !== 'good') {
          t = Math.max(0, Math.min(1, (now - f.start) / f.dur));
          trail(f, t);
        }
      }
      for (i = 0; i < flights.length; i++) {
        f = flights[i];
        t = (now - f.start) / f.dur;
        if (t < 0) continue;
        var pos = f.still ? [f.x1, f.y1] : at(f, t);
        if (f.kind === 'good' && f.still) continue;
        var ox = f.still ? (f.index - (f.count - 1) / 2) * 16 : 0;
        g.save();
        g.translate(pos[0] + ox, pos[1]);
        if (f.kind === 'good') g.scale(1.1 - 0.4 * Math.max(0, t), 1.1 - 0.4 * Math.max(0, t));
        else if (!f.still) g.rotate((f.kind === 'prank' ? Math.sin(t * 7) * 0.22 : (t - 0.5) * (f.kind === 'junk' ? 3.2 : 1.4)) * (f.x1 >= f.x0 ? 1 : -1));
        g.scale(scale, scale);
        drawObject(g, f);
        g.restore();
      }
      g.setTransform(1, 0, 0, 1, 0, 0);
      return true;
    }

    function clear() {
      flights = [];
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, canvas.width, canvas.height);
    }

    return { resize: resize, fly: fly, draw: draw, clear: clear };
  }

  var RowdyArt = {
    PLAYERS: PLAYERS,
    PALETTE: PALETTE,
    setReducedMotion: setReducedMotion,
    setTheme: setTheme,
    setCast: setCast,
    symbol: symbol,
    icon: icon,
    modePicture: modePicture,
    facade: facade,
    tenant: tenant,
    awning: awning,
    createBoard: createBoard,
    createNext: createNext,
    createFx: createFx
  };

  if (typeof globalThis !== 'undefined') globalThis.RowdyArt = RowdyArt;
  if (typeof module !== 'undefined' && module.exports) module.exports = RowdyArt;
})();
