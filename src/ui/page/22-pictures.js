/* small pictures drawn from the drawings the game already has: games, blocks, computer levels, skills */

  /* ================= small pictures ================= */

  var INK = '#0E3B32';

  function box_(x, y, w, h, fill, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' +
      (sw === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (sw || 3) + '"') + '/>';
  }
  function line_(d, color, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (sw || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function svg_(vb, inner) { return '<svg viewBox="' + vb + '" aria-hidden="true" focusable="false">' + inner + '</svg>'; }
  function doll(p, x, y, size, mood) {
    return Cast ? '<svg x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" viewBox="-6 -6 132 132">' + Cast.figure(settings.cast[p], mood || 'idle') + '</svg>' : '';
  }
  function moving(how, inner) { return '<g class="m-' + how + '">' + inner + '</g>'; }

  // one joined body of cells, with two eyes: the ink goes down first so only the outer edge shows
  function piece_(type, x, y, s) {
    var cells = Engine.cellsOf(type, 0), minX = 9, minY = 9, back = '', front = '';
    cells.forEach(function (c) { minX = Math.min(minX, c[0]); minY = Math.min(minY, c[1]); });
    cells.forEach(function (c) {
      var cx = x + (c[0] - minX) * s, cy = y + (c[1] - minY) * s;
      back += box_(cx, cy, s, s, INK, 4, 2);
      front += box_(cx, cy, s, s, Art.PALETTE.pieces[type], 0);
    });
    var f = cells[0], fx_ = x + (f[0] - minX) * s + s / 2, fy = y + (f[1] - minY) * s + s / 2;
    function eye(dx) { return '<circle cx="' + (fx_ + dx) + '" cy="' + fy + '" r="' + s * 0.2 + '" fill="#fff"/><circle cx="' + (fx_ + dx) + '" cy="' + (fy + s * 0.07) + '" r="' + s * 0.11 + '" fill="' + INK + '"/>'; }
    return back + front + eye(-s * 0.2) + eye(s * 0.2);
  }

  // the n-th block of blocks.json: the little scenes show any three of them
  function block_(n, x, y, s) { return piece_(Engine.PIECES[(n - 1) % Engine.PIECES.length].id, x, y, s); }

  // all the shapes of a choice, laid out in rows
  function blockSet(id) { return Engine.BLOCK_SETS.filter(function (set) { return set.id === id; })[0]; }
  function blocksPicture(id) {
    var list = blockSet(id).blocks.map(function (code) { return Engine.PIECES[code - 1]; }), s = 13;
    var out = '', x = 6, y = 6, row = 0;
    list.forEach(function (p) {
      var cells = Engine.cellsOf(p.id, 0), xs = cells.map(function (c) { return c[0]; }), ys = cells.map(function (c) { return c[1]; });
      var w = (Math.max.apply(null, xs) - Math.min.apply(null, xs) + 1) * s, h = (Math.max.apply(null, ys) - Math.min.apply(null, ys) + 1) * s;
      if (x + w > 214) { x = 6; y += row + 9; row = 0; }
      out += piece_(p.id, x, y, s);
      x += w + 10;
      row = Math.max(row, h);
    });
    return svg_('0 0 220 ' + (list.length > 7 ? 112 : 70), out);
  }

  function window_(x, y, w, h) { return box_(x, y, w, h, '#E4F3EC', 3, 3); }
  function clockFace(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      moving('turn', line_('M' + cx + ' ' + cy + 'v' + (-r * 0.7))) + line_('M' + cx + ' ' + cy + 'h' + r * 0.45);
  }
  // what the looks of the skills and modes draw their little scenes with
  var DRAW = { window_: window_, box_: box_, line_: line_, moving: moving, doll: doll, block_: block_, clockFace: clockFace };

  function gamePicture(mode) { return svg_('0 0 160 96', gameOf(mode).picture(DRAW)); }

  // the computer's four faces: sleepy, friendly, keen, cool
  function levelFace(level) {
    var eyes = '<circle cx="17" cy="20" r="3.5" fill="' + INK + '"/><circle cx="31" cy="20" r="3.5" fill="' + INK + '"/>';
    var mouth = 'M16 31q8 7 16 0', more = '', fill = '#FFDD55';
    if (level === 'easy') { eyes = line_('M13 20q4 4 8 0M27 20q4 4 8 0'); fill = '#BFE8B0'; }
    if (level === 'hard') { more = line_('M11 12l11 4M37 12l-11 4'); mouth = 'M17 33q8 2 15 -4'; fill = '#FFB26B'; }
    if (level === 'expert') { eyes = box_(10, 15, 12, 9, INK, 0, 3) + box_(26, 15, 12, 9, INK, 0, 3) + line_('M20 18h8'); mouth = 'M17 32q10 4 15 -3'; fill = '#FF8E7A'; }
    return svg_('0 0 48 48', '<circle cx="24" cy="24" r="21" fill="' + fill + '" stroke="' + INK + '" stroke-width="3"/>' + eyes + more + line_(mouth));
  }

  // what a skill does, in one little moving scene
  function skillPicture(id) {
    var s = window_(52, 6, 56, 84) + doll(0, 2, 44, 46, 'happy'), stack = block_(3, 56, 74, 10) + block_(2, 88, 68, 10) + block_(1, 60, 80, 10);
    var scene = Looks.skill[id].picture(Object.assign({ stack: stack }, DRAW));
    return svg_('0 0 160 96', s + scene);
  }
