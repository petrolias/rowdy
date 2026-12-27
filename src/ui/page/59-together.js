/* Together: one wide window in the middle and two players' buttons around it. Numbers in, rectangles out. */

  // upright phones: face to face with the window between. Everything else: a column at each side.
  function solveTogether(o) {
    var safe = o.safe || { top: 0, right: 0, bottom: 0, left: 0 }, touch = o.kind === 'touch', pocket = o.item !== false;
    var cols = o.cols || 14, w = o.w, h = o.h;
    var l = Math.max(8, safe.left), r = Math.max(8, safe.right), t = Math.max(8, safe.top), b = Math.max(8, safe.bottom);
    var upright = touch && h > w;
    var modules, bar, vertical = false, cell, area, head, keys, row;

    function cellFor(width, height) { return Math.min(36, Math.floor((width - 2 * FRAME) / cols), Math.floor((height - 24 - 10 - 2 * FRAME) / ROWS)); }

    if (upright) {
      var iw = w - l - r;
      row = h >= 700 ? 62 : 50;
      var ch = 48 + 8 + 2 * row + 8;
      area = rect(l + 48, t + ch + 6, iw - 48, h - t - b - 2 * ch - 12);
      cell = cellFor(area.w, area.h);
      if (cell >= 17) area = rect(l + 48, area.y, iw - 48, area.h); // room for the pause strip beside the window
      bar = rect(l, area.y, 44, area.h);
      vertical = true;
      modules = [1, 0].map(function (i) { // player 1 sits on the other side, upside down
        var p = i === 1 ? 0 : 1, m = rect(l, p === 0 ? h - b - ch : t, iw, ch);
        var next = 52, pw = pocket ? 156 : 0;
        var parts = { head: rect(0, 0, iw - next - pw - 8, 48), next: rect(iw - next - pw - 4, 2, next, 44) };
        if (pocket) parts.pocket = rect(iw - pw, 0, pw, 48);
        var unit = Math.floor((iw - 2 * 8) / 3), y1 = 56, y2 = 56 + row + 8;
        parts.turnl = rect(0, y1, unit, row);
        parts.turn = rect(unit + 8, y1, unit, row);
        parts.slam = rect(2 * (unit + 8), y1, iw - 2 * (unit + 8), row);
        parts.pad = rect(0, y2, 2 * unit + 8, row);
        parts.down = rect(2 * (unit + 8), y2, iw - 2 * (unit + 8), row);
        m.p = p; m.flip = p === 1; m.arr = 'together'; m.cell = cell; m.parts = parts;
        return m;
      }).sort(function (a, c) { return a.p - c.p; });
    } else {
      bar = rect(0, 0, w, 44 + safe.top);
      if (touch) bar = rect(l, t, w - l - r, 44);
      var top = bar.y + bar.h + 4, availH = h - top - b, colMin = 190;
      cell = cellFor(w - l - r - 2 * colMin - 16, availH);
      area = rect(l + colMin + 8, top, w - l - r - 2 * colMin - 16, availH);
      var bw = cols * Math.max(1, cell) + 2 * FRAME;
      var cw = Math.min(320, Math.floor((w - l - r - bw - 16) / 2));
      modules = [0, 1].map(function (p) {
        var x = p === 0 ? Math.max(l, Math.floor((w - bw) / 2) - 8 - cw) : Math.min(w - r - cw, Math.ceil((w + bw) / 2) + 8);
        var m = rect(x, top, cw, availH);
        head = 52;
        var parts = { head: rect(0, 0, cw - 68, head), next: rect(cw - 64, 2, 64, head - 4) };
        var y = head + 4;
        if (pocket) { parts.pocket = rect(Math.max(0, Math.floor((cw - 172) / 2)), y, Math.min(172, cw), 48); y += 56; }
        if (touch) {
          keys = Math.min(86, Math.floor((availH - y - 2 * 8) / 3));
          var half = Math.floor((cw - 8) / 2), y3 = availH - keys, y2 = y3 - keys - 8, y1 = y2 - keys - 8;
          parts.turnl = rect(0, y1, half, keys); parts.turn = rect(half + 8, y1, cw - half - 8, keys);
          parts.slam = rect(0, y2, half, keys); parts.down = rect(half + 8, y2, cw - half - 8, keys);
          parts.pad = rect(0, y3, cw, keys);
        } else if (availH - y >= 96) parts.hints = rect(0, availH - 96, cw, 96);
        m.p = p; m.flip = false; m.arr = 'together'; m.cell = cell; m.parts = parts;
        return m;
      });
      keys = touch ? keys : 99;
    }
    var bwidth = cols * Math.max(1, cell) + 2 * FRAME, bheight = ROWS * Math.max(1, cell) + 2 * FRAME;
    var wx = Math.floor(upright ? area.x + (area.w - bwidth) / 2 : (w - bwidth) / 2), wy = area.y + Math.max(0, Math.floor((area.h - bheight - 34) / 2));
    var shared = rect(wx, wy, bwidth, bheight + 34);
    shared.parts = { awning: rect(0, 0, bwidth, 24), win: rect(0, 24, bwidth, bheight), sill: rect(0, 24 + bheight, bwidth, 10) };
    var ok = cell >= 10 && (!touch || (upright ? row >= 48 && w >= 300 : keys >= 48));
    return { ok: ok, kind: touch ? 'touch' : 'keys', arr: 'together', cell: cell, w: w, h: h, bar: bar, barVertical: vertical, modules: modules, shared: shared, wanted: 'together', fallback: false };
  }
