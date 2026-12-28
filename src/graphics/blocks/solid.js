/* What else fills a cell: one column of a solid squeeze row, and the patch of a skill that sits inside a block. */
(function () {
  'use strict';

  var Gfx = globalThis.RowdyGfx, kit = Gfx.kit, INK = kit.INK, WHITE = kit.WHITE;

  // the theme paints the row, and may draw each column a little differently
  function solidSprite(col, S, dpr, o) {
    var c = kit.canvas(S, S), g = c.getContext('2d');
    o.scenes.paintSolid(g, o.theme, 0, 0, S, col);
    return c;
  }

  // the skill inside a cell: a white round-cornered patch with the skill on it
  function goodieSprite(S, dpr, paint) {
    var c = kit.canvas(S, S), g = c.getContext('2d');
    var u = Math.max(1, Math.round(dpr));
    var small = S / dpr < 17;
    var m = small ? u : Math.round(S * 0.11);
    var r = Math.round(S * 0.2);
    g.fillStyle = INK;
    kit.roundPath(g, m, m, S - 2 * m, S - 2 * m, r, r, r, r);
    g.fill();
    var o = small ? Math.max(1, Math.round(dpr * 0.75)) : Math.max(u, Math.round(S * 0.05));
    var ri = Math.max(1, r - o);
    g.fillStyle = WHITE;
    kit.roundPath(g, m + o, m + o, S - 2 * (m + o), S - 2 * (m + o), ri, ri, ri, ri);
    g.fill();
    var size = S - 2 * (m + o) - (small ? 0 : Math.round(S * 0.04));
    paint(g, (S - size) / 2, (S - size) / 2, size);
    return c;
  }

  Gfx.solid = solidSprite;
  Gfx.goodie = goodieSprite;
})();
