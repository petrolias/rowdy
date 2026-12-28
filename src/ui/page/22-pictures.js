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
  function potatoShape(cx, cy) {
    return moving('shake', '<ellipse cx="' + cx + '" cy="' + cy + '" rx="20" ry="15" fill="#C98F4E" stroke="' + INK + '" stroke-width="3"/>' +
      line_('M' + (cx + 8) + ' ' + (cy - 13) + 'q4 -10 14 -8') + '<circle cx="' + (cx + 24) + '" cy="' + (cy - 22) + '" r="5" fill="#FFDD55" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="' + (cx - 6) + '" cy="' + (cy - 2) + '" r="3" fill="' + INK + '"/><circle cx="' + (cx + 6) + '" cy="' + (cy - 2) + '" r="3" fill="' + INK + '"/>' + line_('M' + (cx - 5) + ' ' + (cy + 6) + 'q5 4 10 0', INK, 2));
  }

  function gamePicture(mode) {
    var s = '';
    if (mode === 'battle') {
      s = window_(8, 30, 44, 56) + window_(108, 30, 44, 56) + doll(0, 8, 2, 44, 'happy') + doll(1, 108, 2, 44, 'sad') +
        line_('M50 36Q80 6 110 40', INK, 3, ' stroke-dasharray="2 8"') + moving('fly', block_(2, 70, 14, 10)) + block_(3, 116, 66, 10) + block_(1, 110, 74, 10);
    } else if (mode === 'clock') {
      s = doll(0, 2, 40, 52, 'happy') + doll(1, 106, 40, 52, 'sad') + clockFace(80, 40, 28) + moving('fly', line_('M120 34q-10 -18 -26 -14m0 0l8 -6m-8 6l7 7'));
    } else if (mode === 'potato') {
      s = doll(0, 2, 40, 52, 'happy') + doll(1, 106, 40, 52, 'sad') + line_('M38 44Q80 2 122 44', INK, 3, ' stroke-dasharray="2 8"') + moving('toss', potatoShape(80, 28));
    } else if (mode === 'solo') {
      s = window_(58, 6, 64, 84) + doll(0, 2, 42, 52, 'happy') + moving('drop', block_(3, 66, 16, 11)) + block_(1, 66, 76, 11) + block_(2, 88, 67, 11);
    } else {
      s = window_(36, 6, 88, 84) + doll(0, -2, 48, 42, 'happy') + doll(1, 120, 48, 42, 'happy') + moving('drop', block_(3, 46, 16, 11)) +
        moving('drop late', block_(2, 92, 28, 11)) + block_(1, 46, 76, 11) + block_(2, 92, 67, 11);
    }
    return svg_('0 0 160 96', s);
  }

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
    if (id === 'bomb') {
      s += moving('gone', stack) + moving('shake', '<circle cx="80" cy="42" r="14" fill="' + INK + '"/>' + line_('M88 32q4 -10 12 -8') + '<circle cx="102" cy="23" r="5" fill="#FFDD55" stroke="' + INK + '" stroke-width="2"/>');
    } else if (id === 'rush') {
      s += stack + moving('drop', line_('M72 8v10M84 4v12M96 8v10') + block_(2, 74, 24, 11));
    } else if (id === 'cloud') {
      s += stack + moving('drift', '<path d="M58 60c-10 0-10-16 2-16c0-14 20-16 24-4c10-10 28-2 20 10c10 2 8 12-2 12z" fill="#fff" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<circle cx="74" cy="50" r="3" fill="' + INK + '"/><circle cx="88" cy="50" r="3" fill="' + INK + '"/>');
    } else if (id === 'press') {
      s += stack + moving('press', box_(52, 6, 56, 20, '#2F8F74', 3, 2) + line_('M66 13l8 4M94 13l-8 4M70 22h20'));
    } else if (id === 'boomerang') {
      s += stack + doll(1, 112, 44, 46, 'sad') + moving('back', '<path d="M66 38q20 -26 40 0l-9 5q-11 -13 -22 0z" fill="#F2882E" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>');
    } else {
      s += stack + clockFace(80, 40, 22) + moving('rise', line_('M118 34v20M108 44h20', INK, 6));
    }
    return svg_('0 0 160 96', s);
  }
