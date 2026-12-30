/* The next pieces, small, beside a window. */
(function () {
  'use strict';

  var K = globalThis.RowdyArtKit, spriteCache = K.spriteCache, cellsOf = K.cellsOf, eyeCell = K.eyeCell,
      linkMasks = K.linkMasks, otherFace = K.otherFace;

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
      if (!type) return;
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
      var masks = linkMasks(cells), fi = eyeCell(type);
      var ox = Math.round(bx + (bw - cw * S) / 2), oy = Math.round(by + (bh - ch * S) / 2);
      var gc = good ? good.cell : -1;
      if (gc === fi) fi = otherFace(masks, cells, fi);
      for (i = 0; i < cells.length; i++) {
        var x = ox + (cells[i][0] - minx) * S, y = oy + (cells[i][1] - miny) * S;
        g.drawImage(cache.piece(type, masks[i], i === fi ? 1 : 0), x, y);
        if (i === gc) g.drawImage(cache.good(good.id), x, y);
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

  K.createNext = createNext;
})();
