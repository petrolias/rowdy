/* What rivals send: one junk cell, and one cell of the long pieces that run together. */
(function () {
  'use strict';

  var Gfx = globalThis.RowdyGfx, kit = Gfx.kit, INK = kit.INK;

  // junk cell, code 21..24 = sender 0..3, 25 = the potato. The theme paints it.
  // o: { scenes, theme, players, ink, symbol(sender) -> path }
  function junkSprite(code, S, dpr, o) {
    var c = kit.canvas(S, S), g = c.getContext('2d');
    var sender = code - 21, own = sender >= 0 && sender < 4;
    var path = own && S / dpr >= 20 && typeof Path2D === 'function' ? new Path2D(o.symbol(sender)) : null;
    g.save();
    o.scenes.paintJunk(g, o.theme, 0, 0, S, own ? o.players[sender].color : o.ink, path);
    g.restore();
    return c;
  }

  // one cell of a mattress or a trunk: linked cells of junk run together. side bits: 2 right, 8 left
  function longSprite(code, sides, S, dpr, players) {
    var c = kit.canvas(S, S), g = c.getContext('2d');
    var o = kit.outlineWidth(S, dpr), sender = code - 21;
    var color = sender >= 0 && sender < 4 ? players[sender].color : '#5D6B73';
    var l = sides & 8 ? 0 : o, r = sides & 2 ? 0 : o, rad = Math.round(S * 0.24);
    g.fillStyle = INK;
    kit.roundPath(g, 0, 0, S, S, l ? rad : 0, r ? rad : 0, r ? rad : 0, l ? rad : 0);
    g.fill();
    g.fillStyle = '#FFFFFF';
    var inner = Math.max(1, rad - o);
    kit.roundPath(g, l, o, S - l - r, S - 2 * o, l ? inner : 0, r ? inner : 0, r ? inner : 0, l ? inner : 0);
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

  Gfx.junk = junkSprite;
  Gfx.long = longSprite;
})();
