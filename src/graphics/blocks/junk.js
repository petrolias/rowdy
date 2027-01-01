/* What rivals send: one grey cell, whoever sent it and whatever the place. */
(function () {
  'use strict';

  var Gfx = globalThis.RowdyGfx, kit = Gfx.kit, INK = kit.INK;
  var GREY = '#929BA1', LIGHT = '#B1B8BD';

  // sides: which neighbours the cell runs into, 2 right, 8 left
  function junkSprite(sides, S, dpr) {
    var c = kit.canvas(S, S), g = c.getContext('2d');
    var o = kit.outlineWidth(S, dpr), rad = Math.round(S * 0.24), inner = Math.max(1, rad - o);
    var l = sides & 8 ? 0 : o, r = sides & 2 ? 0 : o;
    g.fillStyle = INK;
    kit.roundPath(g, 0, 0, S, S, l ? rad : 0, r ? rad : 0, r ? rad : 0, l ? rad : 0);
    g.fill();
    g.fillStyle = GREY;
    kit.roundPath(g, l, o, S - l - r, S - 2 * o, l ? inner : 0, r ? inner : 0, r ? inner : 0, l ? inner : 0);
    g.fill();
    g.fillStyle = LIGHT;
    g.fillRect(l, o, S - l - r, Math.max(1, Math.round(S * 0.1)));
    return c;
  }

  Gfx.junk = junkSprite;
})();
