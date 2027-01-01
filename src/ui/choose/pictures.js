/* small pictures drawn from the drawings the game already has: games, blocks, computer levels, skills */

  /* ================= small pictures ================= */

  var INK = globalThis.RowdyInk;

  function box_(x, y, w, h, fill, sw, rx) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '"' +
      (sw === 0 ? '' : ' stroke="' + INK + '" stroke-width="' + (sw || 3) + '"') + '/>';
  }
  function line_(d, color, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (sw || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function svg_(vb, inner) { return '<svg viewBox="' + vb + '" aria-hidden="true" focusable="false">' + inner + '</svg>'; }
  function doll(p, x, y, size, mood) {
    return Cast ? Cast.whole(settings.cast[p], mood || 'idle', 'x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '"') : '';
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

  function blockSet(id) { return Engine.BLOCK_SETS.filter(function (set) { return set.id === id; })[0]; }

  // a few blocks of a set, painted by the painter of the game. A set shows the shapes only it has
  function blocksPicture(id) {
    var plain = Engine.BLOCK_SETS[0].blocks, codes = blockSet(id).blocks;
    var own = codes.filter(function (code) { return plain.indexOf(code) < 0; });
    var dpr = window.devicePixelRatio || 1, S = Math.round(13 * dpr), gap = Math.round(S / 2);
    var shapes = (own.length ? own : codes).slice(0, 3).map(function (code) {
      var type = Engine.PIECES[code - 1].id, cells = Engine.cellsOf(type, 0);
      var x = Math.min.apply(null, cells.map(function (c) { return c[0]; })), y = Math.min.apply(null, cells.map(function (c) { return c[1]; }));
      cells = cells.map(function (c) { return [c[0] - x, c[1] - y]; });
      return { code: code, cells: cells, eye: Engine.eyeCell(type),
        w: 1 + Math.max.apply(null, cells.map(function (c) { return c[0]; })), h: 1 + Math.max.apply(null, cells.map(function (c) { return c[1]; })) };
    });
    var out = document.createElement('canvas');
    out.width = shapes.reduce(function (sum, p) { return sum + p.w * S + gap; }, -gap);
    out.height = S * Math.max.apply(null, shapes.map(function (p) { return p.h; }));
    var g = out.getContext('2d'), left = 0;
    shapes.forEach(function (p) {
      var has = function (cx, cy) { return p.cells.some(function (c) { return c[0] === cx && c[1] === cy; }); };
      p.cells.forEach(function (c, i) {
        var mask = (has(c[0], c[1] - 1) ? 1 : 0) | (has(c[0] + 1, c[1]) ? 2 : 0) | (has(c[0], c[1] + 1) ? 4 : 0) | (has(c[0] - 1, c[1]) ? 8 : 0);
        g.drawImage(globalThis.RowdyGfx.piece(p.code, mask, i === p.eye ? 1 : 0, S, dpr), left + c[0] * S, Math.round((out.height - p.h * S) / 2) + c[1] * S);
      });
      left += p.w * S + gap;
    });
    return '<img alt="" width="' + Math.round(out.width / dpr) + '" src="' + out.toDataURL() + '">';
  }

  function window_(x, y, w, h) { return box_(x, y, w, h, '#E4F3EC', 3, 3); }
  function clockFace(cx, cy, r) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      moving('turn', line_('M' + cx + ' ' + cy + 'v' + (-r * 0.7))) + line_('M' + cx + ' ' + cy + 'h' + r * 0.45);
  }

  /* the parts of a full scene: a street, a window of a home, a brick lit from the top left */
  // a scene that starts with a street is a whole picture: nothing is drawn around it
  var STREET = '<g class="street">';
  function street(wall, mark) {
    return STREET + box_(0, 0, 160, 96, wall, 0, 8) + line_('M12 14h12M62 9h10M132 13h14M46 52h9M146 44h6M8 60h7', mark, 3) +
      '<path d="M0 81H160V88Q160 96 152 96H8Q0 96 0 88Z" fill="#E8D9BE"/>' + line_('M0 81h160') + line_('M30 83l-4 12M80 83v12M130 83l4 12', '#C9B48F', 2) + '</g>';
  }
  // awning is its colour; the pane is pale in every place, so bricks read the same
  function house(x, y, w, h, awning) {
    var n = 4, step = (w + 8) / n, edge = '', stripes = '', i;
    for (i = 0; i < n; i++) edge += 'q' + (-step / 2) + ' 7 ' + (-step) + ' 0';
    for (i = 1; i < n; i += 2) stripes += 'M' + (x - 4 + i * step + step / 2) + ' ' + (y - 4) + 'v9';
    return box_(x, y, w, h, '#E4F3EC', 3, 2) + line_('M' + (x + 5) + ' ' + (y + 16) + 'l9 -6', '#fff', 3) +
      '<path d="M' + x + ' ' + (y - 8) + 'H' + (x + w) + 'L' + (x + w + 4) + ' ' + (y + 5) + edge + 'Z" fill="' + awning + '" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      line_(stripes, '#fff', step * 0.45, ' opacity=".75"') + box_(x - 3, y + h, w + 6, 5, '#fff', 2.5, 2);
  }
  // one joined brick with one outline, a light edge at the top left and a darker band at the bottom right
  function brick(type, x, floor, s, asleep) { // floor: the line it stands on
    var cells = Engine.cellsOf(type, 0), minX = Math.min.apply(null, cells.map(function (c) { return c[0]; })), minY = Math.min.apply(null, cells.map(function (c) { return c[1]; }));
    cells = cells.map(function (c) { return [c[0] - minX, c[1] - minY]; });
    var y = floor - s * (1 + Math.max.apply(null, cells.map(function (c) { return c[1]; })));
    var has = function (cx, cy) { return cells.some(function (c) { return c[0] === cx && c[1] === cy; }); };
    var back = '', front = '', light = '', shade = '', t = s * 0.18;
    function flat(px, py, w, h, fill, o) { return '<rect x="' + px + '" y="' + py + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
    cells.forEach(function (c) {
      var px = x + c[0] * s, py = y + c[1] * s;
      back += box_(px, py, s, s, INK, 4, 2);
      front += flat(px, py, s + 0.4, s + 0.4, Art.PALETTE.pieces[type]);
      if (!has(c[0], c[1] - 1)) light += flat(px, py, s, t, '#fff', 0.55);
      if (!has(c[0] - 1, c[1])) light += flat(px, py, t, s, '#fff', 0.55);
      if (!has(c[0], c[1] + 1)) shade += flat(px, py + s - t, s, t, INK, 0.22);
      if (!has(c[0] + 1, c[1])) shade += flat(px + s - t, py, t, s, INK, 0.22);
    });
    var f = cells[0], ex = x + f[0] * s + s / 2, ey = y + f[1] * s + s / 2;
    function eye(dx) {
      if (asleep) return line_('M' + (ex + dx - s * 0.16) + ' ' + ey + 'q' + s * 0.16 + ' ' + s * 0.2 + ' ' + s * 0.32 + ' 0', INK, s * 0.1);
      return '<circle cx="' + (ex + dx) + '" cy="' + ey + '" r="' + s * 0.21 + '" fill="#fff"/><circle cx="' + (ex + dx) + '" cy="' + (ey + s * 0.05) + '" r="' + s * 0.11 + '" fill="' + INK + '"/>';
    }
    return back + front + light + shade + eye(-s * 0.2) + eye(s * 0.2);
  }
  // what the looks of the skills and modes draw their little scenes with
  var DRAW = { window_: window_, box_: box_, line_: line_, moving: moving, doll: doll, block_: block_, clockFace: clockFace,
    street: street, house: house, brick: brick, brickIds: Engine.PIECES.map(function (p) { return p.id; }) };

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
    return svg_('0 0 160 96', scene.indexOf(STREET) === 0 ? scene : s + scene);
  }
