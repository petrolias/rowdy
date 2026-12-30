/* What flies from one window to another: the thing, its arc and its trail. */
(function () {
  'use strict';

  var K = globalThis.RowdyArtKit, INK = K.INK, WHITE = K.WHITE, CARD = K.CARD, PLAYERS = K.PLAYERS, scenes = K.scenes,
      symbolD = K.symbolD, looks = K.looks, paintSkill = K.paintSkill, circ = K.circ, box = K.box;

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

  function fillSymbol(g, i, x, y, size, fill) {
    canvasPaths(g, [symbolD(i)], x, y, size, fill);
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
    if (typeof Path2D !== 'function') return;
    if (f.kind === 'good' || f.kind === 'skill') {
      inkShape(g, circ(0, 0, 17), WHITE, 3);
      paintSkill(g, f.id, -13, -13, 26);
    } else if (f.kind === 'junk' && scenes('paintJunk')) {
      g.save();
      scenes('paintJunk').paintJunk(g, K.themeId(), -16, -16, 32, who.color, new Path2D(symbolD(f.player)));
      g.restore();
    } else if (f.kind === 'junk') {
      inkShape(g, box(-16, -16, 32, 32), CARD, 3.4);
      g.fillStyle = '#D9B182';
      g.fillRect(-13.5, -13.5, 27, 4);
      inkShape(g, box(-16, -7, 32, 14), who.color, 2);
      fillSymbol(g, f.player, -6.5, -6.5, 13, who.ink);
    } else {
      // a mechanic's own flying thing
      Object.keys(looks().mechanic).forEach(function (id) {
        var own = (looks().mechanic[id].flights || {})[f.kind];
        if (own) own(g, { inkShape: inkShape, who: who });
      });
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
      var reduced = K.reduced();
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
        else if (!f.still) g.rotate(((looks().skill[f.id] || {}).spin ? t * 14 : (t - 0.5) * (f.kind === 'junk' ? 3.2 : 1.4)) * (f.x1 >= f.x0 ? 1 : -1));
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

  K.createFx = createFx;
})();
