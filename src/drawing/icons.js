/* Icons and symbols, as SVG text and on a canvas. */
(function () {
  'use strict';

  var K = globalThis.RowdyArtKit, INK = K.INK, symbolD = K.symbolD;

  /* ------------------------------------------------------------------ icons and symbols */

  // Icons are lists of paths on a 24 grid, filled with the even-odd rule.

  function circ(x, y, r) {
    return 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0Z';
  }
  function box(x, y, w, h) { return 'M' + x + ' ' + y + 'H' + (x + w) + 'V' + (y + h) + 'H' + x + 'Z'; }

  var SPEAKER = 'M2 8H6.5L13 2.5V21.5L6.5 16H2Z';

  var ICONS = {
    pencil: ['M3 21L4.5 15L15.5 4L20 8.5L9 19.5Z', 'M17 2.5L18.5 1Q19.5 .2 20.5 1L23 3.5Q23.8 4.5 23 5.5L21.5 7Z'],
    check: ['M2.5 12.5L6.5 8.5L10 12L18 4L22 8L10 20Z'],
    trash: ['M9 2H15L16 4H21V7H3V4H8Z', 'M5 9H19L18 22H6Z'],
    globe: ['M12 1.5A10.5 10.5 0 1 0 12 22.5A10.5 10.5 0 1 0 12 1.5ZM12 4C13.6 4 15.4 7 15.6 10.8H8.4C8.6 7 10.4 4 12 4ZM7.6 5.2C6.8 6.8 6.2 8.7 6 10.8H4.1C4.4 8.4 5.700 6.400 7.600 5.200ZM16.400 5.200C18.300 6.400 19.600 8.400 19.900 10.800H18C17.800 8.700 17.200 6.800 16.400 5.200ZM4.100 13.200H6C6.200 15.300 6.800 17.200 7.600 18.800C5.700 17.600 4.400 15.600 4.100 13.200ZM8.400 13.200H15.600C15.400 17 13.600 20 12 20C10.400 20 8.600 17 8.400 13.200ZM18 13.200H19.900C19.600 15.600 18.300 17.600 16.400 18.800C17.200 17.200 17.800 15.300 18 13.200Z'],
    home: ['M12 2.5L22 11.5H19V21H14V14.5H10V21H5V11.5H2Z'],
    left: ['M11.5 3L2.5 12L11.5 21V15.5H21.5V8.5H11.5Z'],
    right: ['M12.5 3L21.5 12L12.5 21V15.5H2.5V8.5H12.5Z'],
    down: ['M8.5 2.5H15.5V12.5H21L12 21.5L3 12.5H8.5Z'],
    slam: ['M8.8 1.5H15.2V7.5H20.5L12 16L3.5 7.5H8.8Z', box(2.5, 18.2, 19, 4.3)],
    turnl: ['M2.5 13.2A9.5 9.5 0 1 0 12 3.7V.8L4.2 6.2L12 11.6V8.7A4.5 4.5 0 1 1 7.5 13.2Z'],
    turn: ['M21.5 13.2A9.5 9.5 0 1 1 12 3.7V.8L19.8 6.2L12 11.6V8.7A4.5 4.5 0 1 0 16.5 13.2Z'],
    close: ['M5.5 2L12 8.5L18.5 2L22 5.5L15.5 12L22 18.5L18.5 22L12 15.5L5.5 22L2 18.5L8.5 12L2 5.5Z'],
    pause: [box(5, 3.5, 5, 17), box(14, 3.5, 5, 17)],
    play: ['M6 2.8L21 12L6 21.2Z'],
    sound: [SPEAKER, 'M15.2 7.6Q19.6 12 15.2 16.4L17.2 18.4Q23.6 12 17.2 5.6Z'],
    mute: [SPEAKER, 'M14.6 9.6L16.6 7.6L18.8 9.8L21 7.6L23 9.6L20.8 11.8L23 14L21 16L18.8 13.8L16.6 16L14.6 14L16.8 11.8Z'],
    music: ['M9 3L21 1V16.5A3.6 3.2 0 1 1 18 13.4V6.2L12 7.2V19A3.6 3.2 0 1 1 9 15.9Z'],
    pad: ['M6 6H18Q22 6 23 13Q24 20 20 20Q18 20 16 17H8Q6 20 4 20Q0 20 1 13Q2 6 6 6Z' +
      'M6 9V11H4V13H6V15H8V13H10V11H8V9Z' + circ(16, 10.5, 1.5) + circ(18.5, 13.5, 1.5)],
    keyboard: ['M1.5 5.5H22.5V18.5H1.5Z' + box(4, 8, 3, 3) + box(8.5, 8, 3, 3) + box(13, 8, 3, 3) + box(17.5, 8, 2.5, 3) + box(6.5, 13.5, 11, 2.5)],
    touch: ['M8.5 10.5a2 2 0 0 1 4 0V14L18.5 15.2Q20.6 15.8 20.2 18L19.4 23H10.6L5 16.4Q4.8 14.4 6.8 14.4L8.5 15.8Z',
      'M4.2 10.6A6.4 6.4 0 1 1 16.8 10.6L14.4 10.6A4 4 0 0 0 6.6 10.6Z'],
    box: ['M2.5 5H9.8V12L12 10.4L14.2 12V5H21.5V21H2.5Z', box(2.5, 1.8, 7.3, 2), box(14.2, 1.8, 7.3, 2)],
    fuse: ['M3 15.5C2.4 11 6 8.4 9.8 9.2C11.8 9.6 13 8.6 15.2 9.2C19.4 10.4 20.8 15 18.4 18.4C16 21.8 11.6 20.6 8.4 21.6C5 22.6 3.4 19.4 3 15.5Z' + circ(8, 13.6, 1.3) + circ(14.4, 16.8, 1.3),
      'M13.4 8.4Q13.6 4.6 17.6 4.4L17.8 6.4Q15.6 6.6 15.4 8.8Z',
      'M19.8 1L20.8 3.6L23.4 4.6L20.8 5.6L19.8 8.2L18.8 5.6L16.6 4.6L18.8 3.6Z'],
    alarm: ['M12 5A8.6 8.6 0 1 1 11.9 5ZM10.7 8.6V14.9L15.6 17.2L16.8 14.9L13.3 13.3V8.6Z',
      'M2 6.6Q1.6 2.4 6.4 1.8L8 3.4L3.6 7.8Z', 'M22 6.6Q22.4 2.4 17.6 1.8L16 3.4L20.4 7.8Z',
      'M5.4 19.4L7.6 21L6 23L3.8 21.4Z', 'M18.6 19.4L16.4 21L18 23L20.2 21.4Z'],
    fog: ['M6 12Q1.8 12 2.2 8.4Q2.6 5.6 6 5.8Q7 2 11.4 2.2Q15 2.4 16 5.4Q21.6 4.6 21.8 8.8Q21.8 12 18 12Z',
      'M3 15Q6 13 9 15T15 15T21 15V18Q18 20 15 18T9 18T3 18Z', box(6, 20.4, 12, 2.4)],
    flip: ['M9 1.5L2 7.2L9 13V9.4H21V5H9Z', 'M15 11L22 16.8L15 22.5V19H3V14.6H15Z'],
    clunkers: ['M8 2H16V8H22V16H16V22H8V16H2V8H8Z' + box(10.2, 10.2, 3.6, 3.6)],
    target: ['M12 1.8A10.2 10.2 0 1 1 11.9 1.8ZM12 5.6A6.4 6.4 0 1 0 12.1 5.6Z', circ(12, 12, 3.4)],
    trophy: ['M7 3H17V9.5Q17 13.5 12 13.5Q7 13.5 7 9.5Z' +
      'M7 5H4.2Q4.2 10.2 7.9 11L7.3 8.7Q6.1 8.3 6.1 6.8H7Z' +
      'M17 5H19.8Q19.8 10.2 16.1 11L16.7 8.7Q17.9 8.3 17.9 6.8H17Z' +
      'M10.7 13.2H13.3V16.8H10.7Z' + box(7.2, 16.8, 9.6, 3.4) + box(5.4, 20.8, 13.2, 2) +
      'M12 5.2L12.9 7.1L15 7.3L13.4 8.7L13.9 10.7L12 9.6L10.1 10.7L10.6 8.7L9 7.3L11.1 7.1Z'],
    question: ['M6.2 8.4A5.9 5.9 0 1 1 17.9 8.4Q17.9 11.2 14.3 12.8Q12.9 13.4 12.9 15.2H9.5V13.5Q9.5 11.2 12.2 10.1Q14.7 9.1 14.7 7.8A2.7 2.7 0 1 0 9.3 8.4Z' + circ(11.2, 19, 2)],
    gear: ['M10 1.5H14L14.7 4.6L16.4 5.3L19.2 3.6L21.9 6.4L20.3 9.1L21 10.8L23 11V14L20.6 14.7L19.9 16.4L21.4 19.2L18.6 21.9L15.9 20.3L14.2 21L13.8 22.8H10L9.3 20.6L7.6 19.9L4.8 21.4L2.1 18.6L3.7 15.9L3 14.2L1 13.8V10L3.4 9.3L4.1 7.6L2.6 4.8L5.4 2.1L8.1 3.7L9.8 3ZM12 8a4 4 0 1 0 .1 0Z'],
    swapkeys: [box(1.5, 9, 9, 9), box(13.5, 9, 9, 9), 'M5 6.5Q12 -1 17 4.5L19 2.8L19.5 9L13.6 8L15.2 6.4Q11.5 2.8 7.5 8Z',
      'M19 20.5Q12 26 7 21L5 22.5L4.6 18.8L10.6 19L9 20.2Q12.5 23 16.5 19Z'],
    // little board arrangements
    layoutRow: [box(1, 5, 6, 14), box(9, 5, 6, 14), box(17, 5, 6, 14)],
    layoutFacing: ['M6.5 1H17.5V11H6.5ZM9 3V6L12 9L15 6V3Z', 'M6.5 13H17.5V23H6.5ZM9 21V18L12 15L15 18V21Z'],
    layoutGrid: [box(2, 1.5, 9, 9.5), box(13, 1.5, 9, 9.5), box(2, 13, 9, 9.5), box(13, 13, 9, 9.5)]
  };

  /* A skill's icon is in its look: layers on a 24 grid, [path, fill, outline width] (fill null = stroke only, in ink). */
  function looks() { return globalThis.RowdyLooks; }
  function skillLayers(id) { var all = looks().skill; return (all[id] || all[Object.keys(all)[0]]).icon; }
  function layersSvg(name) {
    return skillLayers(name).map(function (l) {
      if (l[1] === null) return L(l[0], INK, l[2]);
      if (l[1].indexOf('none:') === 0) return L(l[0], l[1].slice(5), l[2]);
      return '<path d="' + l[0] + '" fill="' + l[1] + '"' + (l[2] ? ' stroke="' + INK + '" stroke-width="' + l[2] + '" stroke-linejoin="round"' : '') + '/>';
    }).join('');
  }
  function skill(id, size) {
    var n = +size || 24;
    return svgOpen('0 0 24 24', n, n) + layersSvg(id) + '</svg>';
  }
  // paint a skill on canvas, size px square at x,y
  function paintSkill(g, id, x, y, size) {
    if (typeof Path2D !== 'function') return;
    var layers = skillLayers(id);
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

  // one stroke, no fill
  function L(d, color, sw) {
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + sw + '" stroke-linecap="round" stroke-linejoin="round"/>';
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

  // the one icon in colours: a piece, the dashed shape of where it will land, and the floor
  function shadowIcon(n) {
    function piece(y, paint) {
      return '<path d="' + box(5, y, 10, 10) + box(15, y, 10, 10) + box(25, y, 10, 10) + box(15, y + 10, 10, 10) + '" ' + paint + '/>';
    }
    return svgOpen('0 0 40 52', n, n, '') + piece(2, 'fill="#8E5BD0" stroke="' + INK + '" stroke-width="2"') +
      piece(28, 'fill="#CFE6DB" stroke="' + INK + '" stroke-width="1.6" stroke-dasharray="3 2"') +
      '<rect x="0" y="49" width="40" height="3" fill="currentColor"/></svg>';
  }

  function icon(name, size) {
    var n = +size || 24;
    if (name === 'shadow') return shadowIcon(n);
    // a skill may have a flat icon too: its own paths, or the name of one above
    var own = looks().skill[name], paths = own && own.flat ? (typeof own.flat === 'string' ? ICONS[own.flat] : own.flat) : ICONS[name];
    return svgOpen('0 0 24 24', n, n, ' fill="currentColor"') + pathsSvg(paths || ICONS.box) + '</svg>';
  }

  K.circ = circ; K.box = box; K.looks = looks; K.paintSkill = paintSkill;
  K.skill = skill; K.symbol = symbol; K.icon = icon;
})();
